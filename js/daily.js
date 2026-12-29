// Daily product rules — pure, testable, and independent of the DOM.
// The base offering is one short Magic Mix. Subject packs are optional extras
// after that mix, with a parent-set daily allowance. Content is never borrowed
// from another year as a silent fallback.

import { PACKS } from './packs.js';
import { STRANDS, GRAPH } from './graph.js';
import { makeItem } from './gen.js';
import { buildDailySession } from './engine.js';
import { buildSpellingSession, hasSpellingForYear } from './spelling.js';

export const dayStamp = (d) => new Date(d).toISOString().slice(0, 10);
const today = () => dayStamp(Date.now());

// Add new settings without destroying an existing child's progress. Legacy
// bonus=ON meant one optional mission, so preserve that choice as one extra.
export function normalizeDailyState(state) {
  state.settings = state.settings || {};
  if (!Number.isFinite(state.settings.extrasPerDay)) {
    state.settings.extrasPerDay = state.settings.bonus ? 1 : 0;
  }
  state.settings.extrasPerDay = Math.max(0, Math.min(3, Math.floor(state.settings.extrasPerDay)));
  state.daily = state.daily || {};
  if (!Array.isArray(state.daily.extraLog)) state.daily.extraLog = [];
  return state;
}

// Exact year matching is deliberate. A pack with no year tag is not shown to
// children until a curator has assigned it; this prevents Romans (or a Y6
// science pack) becoming the fallback for a Y1/Y2 child.
export function packsForYear(year, subject) {
  const y = Number(year) || 4;
  return PACKS.map((p, i) => ({ p, i })).filter(({ p }) =>
    p.subject === subject && Array.isArray(p.years) && p.years.includes(y));
}

export function availableSubjects(state) {
  const year = (state.child && state.child.year) || 4;
  const out = [{ id: 'maths', emoji: '➗', title: 'Maths' }];
  if (hasSpellingForYear(year)) out.push({ id: 'spelling', emoji: '✏️', title: 'Spelling' });
  if (packsForYear(year, 'science').length) out.push({ id: 'science', emoji: '🔬', title: 'Science' });
  if (packsForYear(year, 'history').length) out.push({ id: 'history', emoji: '🏛️', title: 'History' });
  return out;
}

export function mixDoneToday(state) {
  if (state.daily && state.daily.mixDay === today()) return true;
  // Recognise sessions made by the previous prototype after an upgrade.
  return (state.sessions || []).some((s) => s.subject === 'mixed' && dayStamp(s.t) === today());
}

export function extrasUsedToday(state) {
  normalizeDailyState(state);
  return state.daily.extraLog.filter((x) => dayStamp(x.t) === today()).length;
}

export function extrasRemaining(state) {
  normalizeDailyState(state);
  return Math.max(0, state.settings.extrasPerDay - extrasUsedToday(state));
}

export function recordExtra(state, subject) {
  normalizeDailyState(state);
  state.daily.extraLog.push({ t: Date.now(), subject });
  if (state.daily.extraLog.length > 200) state.daily.extraLog.splice(0, state.daily.extraLog.length - 200);
}

function rotate(arr, seen, n) {
  const start = ((seen % arr.length) + arr.length) % arr.length;
  return Array.from({ length: Math.min(n, arr.length) }, (_, k) => arr[(start + k) % arr.length]);
}

function packItem(p, fact) {
  return {
    subject: p.subject,
    packId: p.id,
    fact,
    item: {
      kind: 'mcq', conceptId: `${p.subject}:${p.id}`, rung: 1,
      stem: fact.quiz.q, options: fact.quiz.options,
      answer: fact.quiz.options[fact.quiz.a],
      context: fact.text, // read the paired fact immediately before answering
      hint: 'Read the fact above, then choose the answer.',
      explain: `Remember: ${fact.text}`,
    },
  };
}

function addMathsFallback(state, pool, target, seen) {
  let n = 0;
  while (pool.length < target && n < target * 4) {
    const sid = STRANDS[n % STRANDS.length].id;
    const fid = state.strands[sid] && state.strands[sid].frontier;
    const concept = GRAPH.byId.get(fid);
    n++;
    if (!concept) continue;
    try {
      const item = makeItem(concept, (n % 5) + 1);
      if (!seen.has(item.stem)) {
        pool.push({ mode: 'frontier', strand: sid, subject: 'maths', item });
        seen.add(item.stem);
      }
    } catch {}
  }
}

// Build ten items where content allows it. Maths fills any unavailable subject
// slots, so a Y1/Y2 child still gets a full base mission while packs are grown.
// The caller records the mix only after it finishes; fact cursors therefore do
// not advance when a child abandons a session.
export function buildMagicMix(state, size = 10) {
  normalizeDailyState(state);
  const total = Math.max(1, Math.min(10, Number(size) || 10));
  const year = (state.child && state.child.year) || 4;
  const maths = buildDailySession(state).map((p) => ({ ...p, subject: 'maths' }));
  const seen = new Set(maths.map((p) => p.item.stem));
  addMathsFallback(state, maths, total, seen);

  const spelling = hasSpellingForYear(year)
    ? buildSpellingSession(state, { probe: false, count: 2 }).map((p) => ({ ...p, subject: 'spelling' }))
    : [];
  const science = [];
  const entries = packsForYear(year, 'science');
  if (entries.length) {
    const cursor = state.daily.scienceCursor || 0;
    const { p } = entries[cursor % entries.length];
    const seenFacts = (state.sciencePacks && state.sciencePacks[p.id]) || 0;
    for (const fact of rotate(p.facts, seenFacts, 2)) science.push(packItem(p, fact));
  }

  const pools = { maths, spelling, science };
  const quotas = {
    maths: Math.max(0, total - Math.min(2, spelling.length) - Math.min(2, science.length)),
    spelling: Math.min(2, spelling.length),
    science: Math.min(2, science.length),
  };
  const used = { maths: 0, spelling: 0, science: 0 };
  const chosen = [];
  const chosenKeys = new Set();
  const take = (subject) => {
    if (used[subject] >= quotas[subject] || !pools[subject].length) return false;
    const p = pools[subject].shift();
    used[subject]++;
    const key = `${subject}:${p.item.stem}`;
    if (!chosenKeys.has(key)) { chosen.push(p); chosenKeys.add(key); }
    return true;
  };

  const pattern = ['maths', 'spelling', 'maths', 'science', 'maths', 'spelling', 'maths', 'science', 'maths', 'maths'];
  for (const subject of pattern.slice(0, total)) take(subject);
  let guard = 0;
  while (chosen.length < total && guard++ < total * 5) {
    let added = false;
    for (const subject of ['maths', 'spelling', 'science']) {
      if (chosen.length < total && take(subject)) added = true;
    }
    if (!added) break;
  }
  // Random generators can occasionally repeat a stem. Top up with a fresh
  // maths draw rather than silently returning a short daily mission.
  let topGuard = 0;
  while (chosen.length < total && topGuard++ < total * 4) {
    const rawSeen = new Set(chosen.map((p) => p.item.stem));
    const extra = [];
    addMathsFallback(state, extra, 1, rawSeen);
    if (!extra.length) break;
    const p = extra[0];
    const key = `maths:${p.item.stem}`;
    if (chosenKeys.has(key)) break;
    chosen.push(p);
    chosenKeys.add(key);
  }
  return chosen.slice(0, total);
}

export function buildExtraMaths(state) {
  return buildDailySession(state).slice(0, 5).map((p) => ({ ...p, subject: 'maths' }));
}

// Called only after a completed mix. Rotate the selected science pack and its
// facts, and treat mixed spelling practice as the first spelling placement.
export function recordMix(state, plan) {
  normalizeDailyState(state);
  state.daily.mixDay = today();
  const science = plan.filter((p) => p.subject === 'science' && p.packId);
  const packs = [...new Set(science.map((p) => p.packId))];
  for (const id of packs) {
    state.sciencePacks = state.sciencePacks || {};
    const n = science.filter((p) => p.packId === id).length;
    state.sciencePacks[id] = (state.sciencePacks[id] || 0) + n;
  }
  if (packs.length) state.daily.scienceCursor = (state.daily.scienceCursor || 0) + 1;
  if (plan.some((p) => p.subject === 'spelling') && state.spelling && !state.spelling.placed) {
    state.spelling.placed = true;
    state.spelling.placementSource = 'magic-mix';
  }
}
