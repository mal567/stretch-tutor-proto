// App — view routing, kid UI, mission flow, parent dashboard.
import { STRANDS, GRAPH } from './graph.js';
import { makeItem } from './gen.js';
import {
  defaultState, startPlacement, placementDayItems, probeOutcome, finishPlacement,
  updateAttempt, finishSession, parentSummary, addCoins, unblockLegacyPlacement,
} from './engine.js';
import { loadState, saveState, clearAll, loadRoster, saveRoster, migrateLegacy } from './db.js';
import { PACKS } from './packs.js';
import { buildSpellingSession, recordSpellingResult, finalizeSpellingPlacement } from './spelling.js';
import {
  normalizeDailyState, availableSubjects, packsForYear, mixDoneToday, extrasRemaining,
  recordExtra, buildMagicMix, buildExtraMaths, recordMix,
} from './daily.js';

const $app = document.getElementById('app');
let state = null;
let wsDemos = 0; // workspace ghost-demo counter (first 2 opens per app launch)

// ---- The voice of Stretch McGroo: whimsy in the framing, never in the maths.
// Garnish fires sporadically (~1 in 5 items); praise often; jokes on a miss
// are rare and always self-deprecating (never at the child). Probes stay plain.
const GARNISH = [
  'The Sovereign of the Slightly Suspected Realms demands to know:',
  'Sir Stretch McGroo, Master of All Beasts of the Earth, requests:',
  'The Supreme Architect of Grandiosity wonders:',
  'By royal decree of McGroo, answer this:',
  "Stretch's fish cabinet has debated and agreed to ask:",
];
const PRAISE = [
  'Royal approval! 👑', 'McGroo is impressed. Very.', 'The Beasts of the Earth salute you! 🦁',
  'Grandiose. Utterly grandiose.', 'The fish cabinet applauds (bubbles). 🫧', 'The Realms are nourished. 🏰',
];
const MISS = [
  "Even the Supreme Architect gets that wrong sometimes.",
  "McGroo once said 4007. We don't talk about it.",
  "The realms forgive. Look at the how. 🧭",
];
const DONE = [
  'Magnificent. McGroo bows. Actually bows. 🎩',
  'The Known and Slightly Suspected Realms are in your debt. 🏰',
  'McGroo has written this down in the Grand Book of Grandiosity. 📜',
  'The fish cabinet has declared today a holiday. 🐟',
];
const maybe = (arr, p) => (Math.random() < p ? arr[Math.floor(Math.random() * arr.length)] : null);

// Never fail silently while a child is testing this.
window.addEventListener('error', (e) => {
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#b91c1c;color:#fff;padding:10px 14px;font-size:.9rem;z-index:99';
  bar.textContent = `⚠️ Something broke: ${e.message} — tell the grown-up.`;
  document.body.appendChild(bar);
  setTimeout(() => bar.remove(), 6000);
});

// ---------- tiny view helper ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
// kids read fractions stacked (numerator over bar over denominator), not as "3/10" text
const fmt = (s) => esc(s).replace(/(\d+)\s*\/\s*(\d+)/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
function render(html) { $app.innerHTML = html; }
function el(id) { return document.getElementById(id); }
// ---- speech: prefer an English-accent voice; McGroo gets a touch of gravitas.
// Android-hardened: cancel-then-speak in the same tick can leave the engine
// silent, so the speak is deferred ~60ms; property handler over addEventListener.
let gbVoices = [];
function loadVoices() {
  try {
    gbVoices = speechSynthesis.getVoices().filter((v) =>
      /^en(-|_)?GB/i.test(v.lang) || /Google UK English|Daniel|Serena|Kate|United Kingdom/i.test(v.name));
  } catch {}
}
try {
  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof speechSynthesis.onvoiceschanged !== 'undefined') speechSynthesis.onvoiceschanged = loadVoices;
  }
} catch {}
const makeU = (text, opts = {}) => {
  const u = new SpeechSynthesisUtterance(text);
  const pick = gbVoices.find((v) => /Female|Serena|Kate/i.test(v.name))
    || gbVoices.find((v) => /Male|Daniel/i.test(v.name))
    || gbVoices[0];
  if (pick) { u.voice = pick; u.lang = pick.lang || 'en-GB'; } else { u.lang = 'en-GB'; }
  u.rate = opts.mcGroo ? 1.05 : 1.08;
  u.pitch = opts.mcGroo ? 0.95 : 1.1;
  return u;
};
const speak = (text, opts = {}) => {
  try {
    if (!('speechSynthesis' in window)) return;
    if (!gbVoices.length) loadVoices();
    speechSynthesis.cancel();
    setTimeout(() => { try { speechSynthesis.speak(makeU(text, opts)); } catch {} }, 60);
  } catch {}
};
// speak lines in sequence with a pause between them (the engine queues, so no
// stall if onend never fires — a generous fallback timer advances anyway).
// A line is a string or { t, o, gap }: o = utterance overrides (pitch/rate), gap = ms pause after.
const speakSeq = (lines, opts = {}, gapMs = 450) => {
  try {
    if (!('speechSynthesis' in window)) return;
    if (!gbVoices.length) loadVoices();
    speechSynthesis.cancel();
    const play = (k) => {
      if (k >= lines.length) return;
      const l = lines[k];
      const text = typeof l === 'string' ? l : l.t;
      const u = makeU(text, { ...opts, ...(typeof l === 'object' && l.o ? l.o : {}) });
      let done = false;
      const next = () => {
        if (done) return; done = true;
        setTimeout(() => play(k + 1), (typeof l === 'object' && l.gap) || gapMs);
      };
      u.onend = next;
      setTimeout(next, 380 * text.split(' ').length + 2500);
      try { speechSynthesis.speak(u); } catch {}
    };
    setTimeout(() => play(0), 60);
  } catch {}
};
// Speech engines mangle maths symbols — say the question in words.
const speakable = (s) => s
  .replace(/×/g, ' times ')
  .replace(/÷/g, ' divided by ')
  .replace(/−/g, ' minus ')
  .replace(/\+/g, ' plus ')
  .replace(/(\d+)\/(\d+)/g, '$1 over $2')
  .replace(/£/g, ' ')
  .replace(/=/g, ' ')
  .replace(/\?/g, ' ')
  .replace(/−|^-(\d)/g, (_, d) => (d ? `negative ${d}` : 'negative '))
  .replace(/-(\d)/g, ' negative $1')
  .replace(/\s+/g, ' ')
  .trim();

// ---------- boot ----------
async function boot() {
  // ?reset-sw → unregister workers + delete caches (fixes stale-cache dev hell).
  // ?reset-all → also wipes local data. Tablet users never need these.
  if (location.search.includes('reset-sw') || location.search.includes('reset-all')) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      if (location.search.includes('reset-all')) localStorage.clear();
    } catch {}
    location.replace(location.pathname);
    return;
  }
  const roster = await migrateLegacy();
  const currentId = localStorage.getItem('stretchCurrentChild');
  state = currentId ? await loadState(currentId) : null;
  if (!state && roster.length) {
    state = await loadState(roster[0].id);
    if (state) localStorage.setItem('stretchCurrentChild', roster[0].id);
  }
  if (state) {
    normalizeDailyState(state);
    unblockLegacyPlacement(state);
    await saveState(state);
  }
  // no service worker on localhost — local dev must always serve fresh files
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if ('serviceWorker' in navigator && !isLocal) navigator.serviceWorker.register('./sw.js').catch(() => {});
  if (location.search.includes('intro') || !localStorage.getItem('stretchIntroSeen')) { viewIntro(); return; }
  if (!state) { roster.length ? viewProfiles() : viewWelcome(); return; }
  viewHome();
}

// First-launch McGroo intro: pompous title → forced "Hmmmm" → deflation.
const MCGROO_SVG = `
<svg class="mascot" viewBox="0 0 220 220" aria-label="Stretch McGroo peeking round a door">
  <rect x="62" y="12" width="102" height="196" rx="6" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="74" y="24" width="70" height="172" rx="3" fill="#312e81"/>
  <g>
    <path d="M84,64 L92,40 L103,54 L114,36 L125,52 L136,42 L141,64 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1.5" transform="rotate(10 110 55)"/>
    <circle cx="112" cy="100" r="34" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
    <ellipse cx="101" cy="94" rx="6" ry="7.5" fill="#fff"/>
    <ellipse cx="124" cy="94" rx="6" ry="6" fill="#fff"/>
    <circle cx="102" cy="95" r="2.6" fill="#1e293b"/>
    <circle cx="125" cy="95" r="2.6" fill="#1e293b"/>
    <path d="M94,82 Q101,76 108,81" stroke="#92400e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M118,78 L132,74" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
    <path d="M100,114 Q113,124 126,112" stroke="#92400e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="119" cy="108" r="5.5" fill="none" stroke="#475569" stroke-width="1.6"/>
    <path d="M119,113.5 L121,122" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/>
  </g>
  <rect x="130" y="18" width="16" height="184" rx="4" fill="#4f46e5"/>
  <circle cx="134" cy="116" r="3" fill="#fbbf24"/>
  <rect x="146" y="12" width="18" height="196" rx="4" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
</svg>`;

function viewIntro() {
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:18px">
      <div style="display:flex;justify-content:center">${MCGROO_SVG}</div>
      <h1 id="it1" style="opacity:1;transition:opacity .9s">Hi, I'm Stretch McGroo.<br>
        <button class="ghost" id="say1" style="font-size:.9rem;padding:6px 12px">🔊 hear McGroo</button></h1>
      <div id="it2" style="display:none;transition:opacity .9s">
        <h2 style="font-size:.95rem;font-weight:600;color:#64748b;margin:0">But you can call me</h2>
        <p style="font-size:1.3rem;line-height:1.5;margin:8px 0 14px"><b>His Royal Highness, the
        Eminent and Magnanimous Excellency, Sir Stretch McGroo</b></p>
        <button class="big" id="hmm" style="width:100%;max-width:300px;margin:0 auto">Hmmmm</button>
      </div>
      <div id="it3" style="display:none;transition:opacity .9s">
        <h2>…okay, since it's you — you can just call me Stretch.</h2>
        <button class="big" id="go" style="width:100%;max-width:300px;margin:0 auto">Let's go ➡️</button>
      </div>
    </div>`);
  const fadeOut = (id) => { const e = el(id); e.style.opacity = 0; return new Promise((r) => setTimeout(r, 900)); };
  speak("Hi, I'm Stretch McGroo.", { mcGroo: true });
  if (el('say1')) el('say1').onclick = () => speak("Hi, I'm Stretch McGroo.", { mcGroo: true });
  setTimeout(async () => {
    await fadeOut('it1');
    el('it1').style.display = 'none';
    el('it2').style.display = 'block';
    speakSeq([
      'But you can call me: His Royal Highness, the Eminent and Magnanimous Excellency…',
      { t: 'Sir!', o: { pitch: 1.2, rate: 0.9 }, gap: 800 },
      'Stretch McGroo.',
    ], { mcGroo: true });
    el('hmm').onclick = async () => {
      speechSynthesis?.cancel?.();
      await fadeOut('it2');
      el('it2').style.display = 'none';
      el('it3').style.display = 'block';
      speak("Okay, since it's you, you can just call me Stretch.", { mcGroo: true });
      el('go').onclick = () => { localStorage.setItem('stretchIntroSeen', '1'); if (!state) viewWelcome(); else if (!state.placement.done) viewPlacementIntro(); else viewHome(); };
    };
  }, 2400);
}

// ---------- welcome ----------
function viewWelcome() {
  render(`
    <div class="view" style="justify-content:center; text-align:center; gap:14px;">
      <div style="font-size:4rem">🚀</div>
      <h1>Stretch McGroo</h1>
      <p class="muted">A 10-minute Magic Mix each day. It finds your level, then gently pushes.</p>
      <div class="card" style="text-align:left">
        <label style="font-weight:700">What's your name?</label>
        <input id="nm" style="width:100%;font-size:1.4rem;padding:12px;border-radius:12px;border:2px solid #c7d2fe;margin-top:6px" maxlength="14" placeholder="first name">
        <label style="font-weight:700;margin-top:12px;display:block">Your year at school</label>
        <div class="opts" id="yr" style="grid-template-columns:1fr 1fr 1fr">
          ${[1, 2, 3, 4, 5, 6].map((y) => `<button data-y="${y}" style="${y === 4 ? '' : 'opacity:.85'}">Year&nbsp;${y}</button>`).join('')}
        </div>
      </div>
      <button class="big" id="go" disabled style="width:100%">Let's go ➡️</button>
      <p class="muted" style="font-size:.8rem">Everything stays on this device. No accounts, no cloud.</p>
    </div>`);
  let chosenYear = 4;
  const nm = el('nm');
  nm.oninput = () => el('go').disabled = nm.value.trim().length < 1;
  el('yr').onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    chosenYear = Number(b.dataset.y);
    [...el('yr').children].forEach((x) => x.style.background = '');
    b.style.background = '#16a34a';
  };
  el('go').onclick = async () => {
    state = defaultState(nm.value.trim(), chosenYear);
    await saveState(state);
    const roster = await loadRoster();
    roster.push({ id: state.child.id, name: state.child.name, year: state.child.year, created: state.child.created });
    await saveRoster(roster);
    localStorage.setItem('stretchCurrentChild', state.child.id);
    viewPlacementIntro();
  };
}

// profile picker: switch between children on this device
function viewProfiles() {
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">👧</div>
      <h1>Who's learning?</h1>
      <div id="list" style="display:grid;gap:10px;width:100%;max-width:420px;margin:0 auto"></div>
      <button class="ghost" id="add" style="max-width:260px;margin:0 auto">➕ Add a child</button>
    </div>`);
  loadRoster().then((roster) => {
    el('list').innerHTML = roster.length
      ? roster.map((c) => `<button class="big" data-id="${c.id}" style="width:100%">${esc(c.name)}<br><span style="font-size:.85rem;font-weight:400;opacity:.8">Year ${c.year}</span></button>`).join('')
      : '<p class="muted">No children yet — add one below.</p>';
    el('list').querySelectorAll('[data-id]').forEach((b) => {
      b.onclick = async () => {
        const s = await loadState(b.dataset.id);
        if (!s) { viewWelcome(); return; }
        state = s;
        normalizeDailyState(state);
        unblockLegacyPlacement(state);
        await saveState(state);
        localStorage.setItem('stretchCurrentChild', b.dataset.id);
        localStorage.setItem('stretchIntroSeen', '1');
        viewHome();
      };
    });
  });
  el('add').onclick = () => viewParentGate(() => viewWelcome());
}

// ---------- placement ----------
function viewPlacementIntro() {
  const name = state.child ? state.child.name : '';
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3.5rem">🧭</div>
      <h1>Hi ${esc(name)} — first, a quick explore!</h1>
      <p class="muted" style="max-width:480px;margin:0 auto">Just 3 quick questions, then your Magic Mix. We’ll keep finding what's easy, what's just right, and what's next as you play. Wrong answers help too!</p>
      <button class="big" id="pl" style="width:100%;max-width:420px;margin:0 auto">Start exploring</button>
    </div>`);
  el('pl').onclick = () => runMission(startPlacement(state), { placement: true });
}

// The base daily mission is deliberately built outside the DOM so its year
// gates and ten-item composition can be tested in Node.
function buildMixedSession(state) {
  return buildMagicMix(state);
}

// ---------- home ----------
function viewHome() {
  normalizeDailyState(state);
  const placing = !state.placement.done;
  const mixDone = mixDoneToday(state);
  const remaining = extrasRemaining(state);
  const subjects = availableSubjects(state);
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div class="chips">
        <div class="chip">🔥 ${state.streakDays} day streak</div>
        <div class="chip coins">🪙 ${state.coins} coins</div>
      </div>
      <h1>Hey ${esc(state.child.name)} 👋</h1>
      ${placing
        ? `<button class="big" id="chk" style="width:100%">🧭 Quick start — 3 questions</button>`
        : !mixDone
          ? `<button class="big" id="mix" style="width:100%">🎲 Magic Mix — 10 minutes</button><p class="muted">A short mix of questions, picked for you.</p>`
          : remaining > 0
            ? `<p class="muted">Magic Mix done! Choose ${remaining} extra${remaining === 1 ? '' : 's'} — or stop here.</p>
               ${subjects.map((s) => `<button class="big" data-extra="${s.id}" style="width:100%">${s.emoji} ${esc(s.title)}</button>`).join('')}`
            : `<div class="card"><div class="stars">⭐️⭐️⭐️</div><p>All done for today — brilliant!</p></div>`}
      <button class="ghost" id="prog" style="max-width:260px;margin:0 auto;font-size:1rem">🌟 My progress</button>
      <button class="ghost" id="switch" style="max-width:260px;margin:0 auto;font-size:.9rem">👧 Switch child</button>
      <button class="ghost" id="par" style="max-width:260px;margin:0 auto;font-size:1rem">Parent area</button>
    </div>`);
  if (el('chk')) el('chk').onclick = () => {
    if (!state.placement.queue || !state.placement.queue.length) startPlacement(state);
    runMission(placementDayItems(state), { placement: true });
  };
  if (el('mix')) el('mix').onclick = () => runMission(buildMixedSession(state), { subject: 'mixed' });
  document.querySelectorAll('[data-extra]').forEach((b) => { b.onclick = () => startExtra(b.dataset.extra); });
  el('prog').onclick = viewKidProgress;
  el('switch').onclick = viewProfiles;
  el('par').onclick = viewParentGate;
}

// Extras only open after the base mix and only while the parent allowance
// remains. The child chooses the subject; the parent chooses how many.
function startExtra(subject) {
  if (!mixDoneToday(state) || extrasRemaining(state) <= 0) { viewHome(); return; }
  if (subject === 'maths') return runMission(buildExtraMaths(state), { subject: 'maths', extra: true });
  if (subject === 'spelling') return runMission(buildSpellingSession(state), { subject: 'spelling', extra: true });
  if (subject === 'science') return viewSciencePicker();
  if (subject === 'history') return viewHistoryPicker();
  viewHome();
}

// ---------- 🎯 Learn something fun: read facts, then retrieval questions ----------
// Packs are offline, curated, human-reviewed (docs/PACK-PIPELINE.md).
// 4 facts per run + the question attached to EACH fact just read — never quizzed
// on anything that wasn't presented. Facts rotate so a repeat run is fresh.
function funRotate(arr, seen, n) {
  const start = seen % arr.length;
  return Array.from({ length: Math.min(n, arr.length) }, (_, k) => arr[(start + k) % arr.length]);
}
function packStore(pi) { return (PACKS[pi].grp || 'fun') + 'Packs'; }
function funSeen(pi) { const s = state[packStore(pi)]; return (s && s[PACKS[pi].id]) || 0; }
async function funBumpSeen(pi, k) {
  const store = packStore(pi);
  state[store] = state[store] || {};
  state[store][PACKS[pi].id] = (state[store][PACKS[pi].id] || 0) + k;
  await saveState(state);
}

function viewFunPack(pi) {
  const p = PACKS[pi];
  const allowed = p && packsForYear((state.child && state.child.year) || 4, p.subject).some((x) => x.i === pi);
  if (!allowed || !mixDoneToday(state) || extrasRemaining(state) <= 0) { viewHome(); return; }
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">${p.emoji}</div>
      <p class="muted" style="margin-top:-4px;letter-spacing:.06em;text-transform:uppercase;font-size:.8rem;font-weight:700">${esc(p.title)}</p>
      <h1 style="font-size:1.5rem;line-height:1.35;max-width:480px;margin:0 auto">${esc(p.blurb)}</h1>
      <p style="max-width:420px;margin:0 auto" class="muted">A few cool facts to read, then some quick questions to see what stuck. Wrong answers are just exploring!</p>
      <button class="big" id="go" style="width:100%">Let's go ➡️</button>
      <button class="ghost" id="bk" style="max-width:200px;margin:0 auto">⬅️ Back</button>
    </div>`);
  el('go').onclick = () => viewFunFact(pi, 0, funRotate(p.facts, funSeen(pi), 4));
  el('bk').onclick = p.subject === 'science' ? viewSciencePicker : p.subject === 'history' ? viewHistoryPicker : viewHome;
}

// Exact-year topic picker. No +/-1 fallback and no untagged pack leakage.
function viewPackPicker(subject) {
  if (!mixDoneToday(state) || extrasRemaining(state) <= 0) { viewHome(); return; }
  const entries = packsForYear((state.child && state.child.year) || 4, subject);
  const meta = subject === 'science' ? { emoji: '🔬', title: 'Science' } : { emoji: '🏛️', title: 'History' };
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">${meta.emoji}</div>
      <h1>${meta.title}</h1>
      <p class="muted" style="margin-top:-6px">Pick a topic to explore</p>
      ${entries.length ? entries.map(({ p, i }) => `<button class="big" data-i="${i}" style="width:100%">${p.emoji} ${esc(p.title)}<br><span style="font-size:.85rem;font-weight:400;opacity:.85">${esc(p.blurb)}</span></button>`).join('') : '<p class="muted">No topics for this year yet.</p>'}
      <button class="ghost" id="bk" style="max-width:200px;margin:0 auto">⬅️ Back</button>
    </div>`);
  document.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => viewFunPack(Number(b.dataset.i)); });
  el('bk').onclick = viewHome;
}

function viewSciencePicker() { viewPackPicker('science'); }
function viewHistoryPicker() { viewPackPicker('history'); }

function viewFunFact(pi, fi, facts) {
  const p = PACKS[pi];
  const f = facts[fi];
  const isLast = fi === facts.length - 1;
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div class="row spread"><div class="muted">${p.emoji} ${esc(p.title)}</div><div class="muted">Fact ${fi + 1} of ${facts.length}</div></div>
      <div class="progress"><div style="width:${(fi / facts.length) * 100}%"></div></div>
      <div class="card" style="min-height:140px;display:flex;align-items:center;justify-content:center">
        <p id="ftext" style="font-size:1.15rem;line-height:1.6">${esc(f.text)}</p>
      </div>
      <div class="row" style="gap:8px;justify-content:center">
        <button class="ghost" id="spk" style="font-size:.95rem;padding:8px 14px">🔊 Hear it</button>
        <button class="big" id="nxt" style="min-width:170px">${isLast ? 'Quick quiz! 🧠' : 'Next fact ➡️'}</button>
      </div>
    </div>`);
  el('spk').onclick = () => speak(f.text, { mcGroo: true });
  el('nxt').onclick = async () => {
    if (!isLast) viewFunFact(pi, fi + 1, facts);
    else { await funBumpSeen(pi, facts.length); viewFunQuiz(pi, 0, 0, facts); }
  };
}

function viewFunQuiz(pi, qi, correct, facts) {
  const p = PACKS[pi];
  if (qi >= facts.length) return viewFunDone(pi, correct, facts.length);
  const it = facts[qi].quiz;
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div class="row spread"><div class="muted">${p.emoji} ${esc(p.title)}</div><div class="muted">Question ${qi + 1} of ${facts.length}</div></div>
      <div class="progress"><div style="width:${(qi / facts.length) * 100}%"></div></div>
      <div class="card">
        <div class="qnum">🧠 Quick quiz</div>
        <div class="qtext">${esc(it.q)}</div>
        <div id="fqq"></div>
        <div id="fqz" class="opts" style="margin-top:10px">${it.options.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join('')}</div>
      </div>
    </div>`);
  el('fqz').querySelectorAll('button').forEach((b) => {
    b.onclick = () => {
      el('fqz').querySelectorAll('button').forEach((x) => (x.disabled = true));
      const ok = Number(b.dataset.k) === it.a;
      b.style.background = ok ? '#16a34a' : '#dc2626';
      b.style.color = '#fff';
      el('fqq').innerHTML = ok
        ? `<p style="color:#16a34a;font-weight:700">✅ ${esc(maybe(PRAISE, 1))}</p>`
        : `<p style="color:#dc2626">Not quite — it was <b>${esc(it.options[it.a])}</b>.</p>
           <p class="muted" style="font-size:.9rem">Remember: ${esc(facts[qi].text)}</p>`;
      setTimeout(() => viewFunQuiz(pi, qi + 1, correct + (ok ? 1 : 0), facts), ok ? 900 : 3400);
    };
  });
}

async function viewFunDone(pi, correct, total) {
  const p = PACKS[pi];
  const coins = correct * 2 + 2; // reward effort + correct answers
  addCoins(state, coins, 'fun', `${p.title} (${correct}/${total})`);
  const store = packStore(pi);
  state[store] = state[store] || {};
  state[store].lastDay = new Date().toISOString().slice(0, 10); // legacy progress marker
  recordExtra(state, p.subject);
  await saveState(state);
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">🎉</div>
      <h1>Brilliant exploring!</h1>
      <p class="muted" style="margin-top:-6px">${p.emoji} ${esc(p.title)}</p>
      <p>${correct} of ${total} questions — <b>+🪙 ${coins} coins</b></p>
      <p class="muted" style="font-size:.9rem">McGroo is quietly impressed. And there are more facts waiting for next time…</p>
      <button class="big" id="h" style="width:100%">Home ➡️</button>
    </div>`);
  el('h').onclick = viewHome;
}

// kid-facing progress: coins, streak, and per-strand rungs as dots.
// No year labels, no curriculum language (Principle 4) — just climbing.
function viewKidProgress() {
  const sum = parentSummary(state);
  const mastered = Object.values(state.concepts).filter((c) => c.mastered).length;
  render(`
    <div class="view" style="gap:14px">
      <h2>🌟 ${esc(state.child.name)}'s progress</h2>
      <div class="kv" style="justify-content:center">
        <div class="stat"><b>🪙 ${state.coins}</b><span>coins</span></div>
        <div class="stat"><b>🔥 ${state.streakDays}</b><span>days in a row</span></div>
        <div class="stat"><b>🏅 ${mastered}</b><span>mastered skills</span></div>
      </div>
      ${sum.rows.map((r) => {
        const dots = [1, 2, 3, 4, 5].map((n) => n <= r.rung ? '●' : '○').join(' ');
        return `<div class="card" style="padding:12px 16px">
          <div class="row spread"><b>${r.emoji} ${esc(r.strand)}</b><span style="letter-spacing:.15em">${dots}</span></div>
        </div>`;
      }).join('')}
      <button id="bk" style="width:100%">⬅️ Back</button>
    </div>`);
  el('bk').onclick = viewHome;
}

// ---------- mission runner ----------
function runMission(plan, opts = {}) {
  if (!plan.length) { viewHome(); return; }
  const t0 = Date.now();
  const LIMIT = (opts.extra ? 5 : 10) * 60 * 1000;
  let i = 0, results = [], correctCount = 0;
  const mixResults = { maths: [], spelling: [], science: [], history: [] };
  // Item-level routing matters inside a mixed session: spelling must not get
  // maths workspace controls merely because the session is labelled "mixed".
  const currentSubject = () => opts.subject === 'mixed'
    ? ((plan[i] && plan[i].subject) || 'maths')
    : (opts.subject || 'maths');
  let pokeTimer = null;

  function over() {
    const spent = Date.now() - t0;
    if (opts.placement) {
      // Three questions are enough for the first pass. Never hold the daily
      // mix hostage while the remaining strands wait for another day.
      finishPlacement(state);
      saveState(state);
      viewPlacementDone();
    } else if (opts.subject === 'mixed') {
      const fin = finishSession(state, results, 'mixed');
      // Subject rows are for the parent dashboard; coins are awarded once above.
      for (const s of ['maths', 'spelling', 'science', 'history']) {
        if (mixResults[s].length) state.sessions.push({ t: Date.now(), correct: mixResults[s].filter(Boolean).length, total: mixResults[s].length, subject: s });
      }
      recordMix(state, plan);
      saveState(state);
      viewDone(fin, spent);
    } else {
      if (opts.subject === 'spelling') finalizeSpellingPlacement(state, results);
      const fin = finishSession(state, results, opts.subject || 'maths');
      if (opts.extra) recordExtra(state, opts.subject || 'maths');
      saveState(state);
      viewDone(fin, spent);
    }
  }

  // Staged scaffolding: question alone → nudge to workspace (✏️) → hint 1
  // → worked example on a SIBLING question (different numbers, so her item
  // still measures). Any activity resets the current stage timer; stages
  // advance only on stillness. Placement keeps the simple nudge.
  let stage = 0, hintShown = 0, hintLevels = [];
  function armNudge() {
    clearTimeout(pokeTimer);
    const simple = opts.placement || currentSubject() === 'spelling';
    const t = simple ? 30_000 : [20_000, 20_000, 25_000][Math.min(stage, 2)];
    pokeTimer = setTimeout(fireStage, t);
  }
  function fireStage() {
    if (opts.placement || currentSubject() === 'spelling') { const n = document.getElementById('nudge'); if (n) n.style.display = 'block'; return; }
    if (stage === 0) {
      stage = 1;
      const b = document.getElementById('padBtn');
      if (b) { b.classList.add('pulse'); setTimeout(() => b.classList.remove('pulse'), 4000); }
      const cap = document.getElementById('wscap');
      if (cap) cap.style.display = 'block';
    } else if (stage === 1) {
      stage = 2;
      showHint();
      armNudge();
    } else if (stage === 2) {
      stage = 3;
      showWorkedExample();
    }
  }
  function showHint() {
    const zone = document.getElementById('hintzone');
    if (!zone) return;
    hintShown++;
    zone.innerHTML = hintShown <= hintLevels.length
      ? `<div style="margin-top:12px;background:#eef2ff;border-radius:14px;padding:10px 14px;font-size:1rem">💡 ${esc(hintLevels[hintShown - 1])}</div>`
      : `<div style="margin-top:12px;background:#eef2ff;border-radius:14px;padding:10px 14px;font-size:1rem">💪 That's all the hints — you've got this!</div>`;
    requestAnimationFrame(() => zone.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }
  function showWorkedExample() {
    const cur = plan[i]; const it = cur.item || cur;
    const zone = document.getElementById('hintzone');
    let sib = null;
    try { sib = makeItem(GRAPH.byId.get(it.conceptId), it.rung); } catch {}
    if (!sib || !(sib.hints && sib.hints.length)) {
      zone.innerHTML = `<div style="margin-top:12px;background:#eef2ff;border-radius:14px;padding:10px 14px;font-size:1rem">💪 Take your best guess — wrong answers help too! (Or tap skip 🤔)</div>`;
      return;
    }
    const steps = [...sib.hints, sib.explain];
    zone.innerHTML = `<div style="margin-top:12px;background:#e0f2fe;border-radius:14px;padding:10px 14px;font-size:1rem">
      📝 One like yours, worked out:<br>
      <b>${esc(sib.stem)}</b><br>
      ${steps.map((s) => esc(s)).join('<br>')}<br>
      <i>Now try yours!</i></div>`;
    requestAnimationFrame(() => zone.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }

  function step() {
    clearTimeout(pokeTimer);
    if (i >= plan.length || Date.now() - t0 > LIMIT) return over();
    const p = plan[i];
    const it = p.item || p; // daily sessions wrap items; placement passes bare items
    const mode = p.mode || 'new';
    stage = 0; hintShown = 0;
    hintLevels = [...new Set([it.hint, ...(it.hints || [])].filter(Boolean))];
    const n = i + 1, total = plan.length;
    render(`
      <div class="view">
        <div class="row spread"><div class="muted">Question ${n} of ${total}</div><div class="muted">⏱ ${Math.max(0, Math.ceil((LIMIT - (Date.now() - t0)) / 60000))} min</div></div>
        <div class="progress"><div style="width:${(i / total) * 100}%"></div></div>
        <div class="card">
          <div class="qnum">${opts.placement
            ? '🧭 Explorer'
            : currentSubject() === 'spelling' ? '✏️ Spelling'
            : currentSubject() === 'science' ? '🔬 Science'
            : currentSubject() === 'history' ? '🏛️ History'
            : opts.subject === 'mixed' ? '➗ Maths'
            : mode === 'review' ? '🔁 Quick review'
            : mode === 'stretch' ? '🚀 Challenge'
            : `🆕 New stuff${maybe(GARNISH, 0.2) ? `<br><span style="color:#6d28d9">${esc(maybe(GARNISH, 1))}</span>` : ''}`}</div>
          ${it.context ? `<div style="background:#eef2ff;border-radius:14px;padding:12px 14px;margin-bottom:12px;text-align:left"><b>Read this first</b><p style="margin:6px 0 0;line-height:1.45">${esc(it.context)}</p></div>` : ''}
          <div class="qtext" id="qt">${fmt(it.stem)}</div>
          <div id="wscap" style="display:none;margin-top:10px;background:#fef3c7;border-radius:12px;padding:8px 12px;font-size:.95rem;color:#4338ca">
            ✏️ Try writing the first bit down — like the first part of the sum — so you don't have to hold it in your head
          </div>
          <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="ghost" id="spk" style="font-size:.95rem;padding:8px 14px">🔊 ${currentSubject() === 'spelling' ? 'Hear the word' : 'Read it'}</button>
            ${currentSubject() === 'spelling' ? '' : '<button class="ghost" id="padBtn" style="font-size:.95rem;padding:8px 14px">✏️ Working out</button>'}
            <button class="ghost" id="hintBtn" style="font-size:.95rem;padding:8px 14px">💡 Help</button>
            ${opts.placement ? '<button class="ghost" id="skip" style="font-size:.95rem;padding:8px 14px">🤔 Not sure yet</button>' : ''}
          </div>
          <div id="padhint" style="display:none;margin-top:8px;font-size:.9rem;color:#6d28d9">✏️ You can always tap <b>Working out</b> — this space appears on every question!</div>
          <div id="padzone" style="display:none;margin-top:12px">
            <div id="padcap" style="display:none;background:#fef3c7;border-radius:12px;padding:8px 12px;font-size:.95rem;color:#4338ca;margin-bottom:8px"></div>
            <canvas id="pad" style="width:100%;height:170px;border:2px dashed #c7d2fe;border-radius:12px;background:#f8fafc;touch-action:none"></canvas>
            <button class="ghost" id="padClr" style="font-size:.85rem;padding:5px 10px;margin-top:6px">Clear ✏️</button>
          </div>
          <div id="hintzone"></div>
          <div id="nudge" style="display:none;margin-top:12px;background:#fef3c7;border-radius:14px;padding:10px 14px;font-size:1rem">
            ${opts.placement
              ? 'Take your time 🙂 — try ✏️ <b>working out</b> or 💡 <b>help</b> — or tap <b>Not sure yet</b> to move on!'
              : currentSubject() === 'spelling'
                ? 'Take your time 🙂 — tap 🔊 to hear the word again, or 💡 for a hint!'
                : 'Stuck? Try ✏️ or 💡 — or take your best guess, wrong answers help too! 🙂'}
          </div>
          <div id="ansarea"></div>
        </div>
      </div>`);
    el('spk').onclick = () => {
      armNudge();
      const read = it.speak || `${it.context ? `${it.context} ` : ''}${it.stem}`;
      speak(speakable(read));
    };
    if (el('skip')) el('skip').onclick = () => { armNudge(); grade(false, null, true); };
    wireScratchpad(it);
    wireHints();
    if (it.kind === 'mcq') drawMCQ(it); else if (it.kind === 'text') drawText(it); else drawPad(it);
    // Very first explore question: open the working-out space so the kid
    // discovers it exists and what it's for (ghost demo shows how to use it).
    if (opts.placement && i === 0) {
      el('padBtn').click();
      const cap = el('padcap');
      cap.style.display = 'block';
      cap.innerHTML = '✏️ The space below is your <b>working-out space</b> — jot down part-sums or numbers here, just like paper. You don\'t have to use it, but it\'s always there when a question feels too big for your head!';
      speak('The space below is your working out space. Jot down part sums or numbers there, just like paper. You don\'t have to use it, but it\'s always there when a question feels too big for your head!', { mcGroo: true });
    }
    // Explore Q2: the space is closed by default — teach that it comes back on demand.
    if (opts.placement && i === 1) {
      const h = el('padhint');
      if (h) {
        h.style.display = 'block';
        const b = el('padBtn');
        if (b) { b.classList.add('pulse'); setTimeout(() => b.classList.remove('pulse'), 4000); }
        speak('And remember — tap Working out on any question, and this space appears!', { mcGroo: true });
      }
    }
    armNudge();
  }

  // finger-drawing scratchpad: externalise working memory, write like on paper.
  // First 2 opens (per app launch): a ghost hand demonstrates the method on a
  // SIBLING question — write first part down, then the next, then add.
  function wireScratchpad(it) {
    let drawing = false;
    const zone = document.getElementById('padzone');
    const btn = document.getElementById('padBtn');
    if (!btn) return; // no workspace on this item type (e.g. spelling)
    const cv = document.getElementById('pad');
    const clr = document.getElementById('padClr');
    btn.onclick = () => {
      armNudge();
      zone.style.display = zone.style.display === 'none' ? 'block' : 'none';
      sizeCanvas();
      if (zone.style.display === 'block') {
        if (wsDemos < 2) ghostDemo(it, cv);
        // keep the canvas centred so the answer box below stays reachable
        try { cv.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch {}
      }
    };
    clr.onclick = () => { armNudge(); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); };
    function sizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const w = cv.clientWidth, h = 170;
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#1e293b';
      ctx.fillStyle = '#475569';
      ctx.clearRect(0, 0, w, h);
    }
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    cv.onpointerdown = (e) => { drawing = true; armNudge(); const c = cv.getContext('2d'); const [x, y] = pos(e); c.beginPath(); c.moveTo(x, y); };
    cv.onpointermove = (e) => { if (!drawing) return; armNudge(); const c = cv.getContext('2d'); const [x, y] = pos(e); c.lineTo(x, y); c.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
  }

  function ghostDemo(it, cv) {
    wsDemos++;
    let sib = null;
    try { sib = makeItem(GRAPH.byId.get(it.conceptId), it.rung); } catch {}
    if (!sib || !(sib.hints && sib.hints.length)) return;
    const ctx = cv.getContext('2d');
    ctx.font = '22px "Comic Sans MS", "Segoe Print", "Brush Script MT", cursive';
    ctx.fillStyle = '#64748b';
    const lines = [`like this: ${sib.stem}`, ...sib.hints, sib.explain, 'now you try yours! ✏️'].filter(Boolean);
    let li = 0, ci = 0, y = 28;
    (function tick() {
      if (li >= lines.length) return;
      const line = lines[li];
      ci++;
      ctx.clearRect(0, y - 22, cv.width, 28);
      ctx.fillText(line.slice(0, ci), 14, y);
      if (ci >= line.length) { li++; ci = 0; y += 30; }
      setTimeout(tick, 55);
    })();
  }

  // 💡 button feeds the shared staged hint ladder (manual taps never hurt)
  function wireHints() {
    const btn = document.getElementById('hintBtn');
    btn.onclick = () => { armNudge(); showHint(); };
  }

  function drawMCQ(it) {
    const cols = it.options.some((o) => o.length > 14) ? 'cols1' : '';
    el('ansarea').innerHTML = `<div class="opts ${cols}">${it.options.map((o) => `<button data-o="${esc(o)}">${fmt(o)}</button>`).join('')}</div><div id="fb"></div>`;
    el('ansarea').querySelectorAll('.opts button').forEach((b) => {
      b.onclick = () => {
        armNudge(); // any tap resets the stillness clock
        const chosen = b.dataset.o;
        grade(chosen === String(it.answer), chosen);
      }
    });
  }

  function drawPad(it) {
    let buf = '';
    el('ansarea').innerHTML = `
      <div class="ansbox" id="ab"><span style="color:#6366f1">${it.unit || ''}</span>&nbsp;</div>
      <div class="pad">
        ${[1,2,3,4,5,6,7,8,9,'.',0,'⌫'].map((k) => `<button data-k="${k}">${k}</button>`).join('')}
        <button class="good" data-k="ok" style="grid-column: 2 / 4;">Check ✔️</button>
      </div><div id="fb"></div>`;
    const upd = () => el('ab').innerHTML = `<span style="color:#6366f1">${it.unit || ''}</span> ${buf || '\u00a0'}`;
    el('ansarea').querySelectorAll('.pad button').forEach((b) => {
      b.onclick = () => {
        armNudge(); // any tap resets the stillness clock
        const k = b.dataset.k;
        if (k === '⌫') buf = buf.slice(0, -1);
        else if (k === 'ok') { if (buf) grade(Number(buf) === it.answer, buf); return; }
        else if (buf.length < 10) buf += (k === '.' && buf.includes('.')) ? '' : k;
        upd();
      };
    });
    upd();
  }

  // spelling answer: tap letters on our own keyboard — no native keyboard,
  // so no spellcheck/autocorrect suggestions can give the answer away.
  function drawText(it) {
    let buf = '';
    const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
    el('ansarea').innerHTML = `
      <div class="ansbox" id="ab" style="min-height:2.4rem;font-size:1.6rem;letter-spacing:.15em"></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:10px">
        ${letters.map((k) => `<button data-k="${k}" style="font-size:1.25rem;padding:12px 0;text-transform:uppercase">${k}</button>`).join('')}
        <button data-k="⌫" style="font-size:1.25rem;padding:12px 0">⌫</button>
      </div>
      <button class="good" id="txtok" style="width:100%;margin-top:10px">Check ✔️</button>
      <div id="fb"></div>`;
    const upd = () => { el('ab').textContent = buf ? buf.toUpperCase() : ' '; };
    el('ansarea').querySelectorAll('button[data-k]').forEach((b) => {
      b.onclick = () => {
        armNudge();
        const k = b.dataset.k;
        if (k === '⌫') buf = buf.slice(0, -1);
        else if (buf.length < 20) buf += k;
        upd();
      };
    });
    el('txtok').onclick = () => {
      if (!buf) return;
      armNudge();
      grade(buf === String(it.answer).toLowerCase(), buf);
    };
    upd();
  }

  function grade(ok, shown, skipped = false) {
    clearTimeout(pokeTimer); // question is settled — no more nudges
    const p = plan[i];
    const it = p.item || plan[i];
    // lock buttons
    el('ansarea').querySelectorAll('button').forEach((b) => (b.disabled = true));
    if (el('spk')) el('spk').disabled = true;
    if (el('skip')) el('skip').disabled = true;

    const subj = opts.subject === 'mixed' ? (p.subject || 'maths') : opts.subject;
    if (opts.subject === 'mixed') { results.push(ok); mixResults[subj].push(ok); if (ok) correctCount++; }
    if (subj === 'spelling') {
      if (opts.subject !== 'mixed') { results.push(ok); if (ok) correctCount++; }
      recordSpellingResult(state, p, ok);
    } else if (subj === 'science' || subj === 'history') {
      // Pack items in the mix: nothing to record beyond the session result
    } else if (opts.placement) {
      // one probe per strand per day — level check spread over the first days
      if (p.mode === 'probe') probeOutcome(state, p.strand, ok);
    } else if (opts.subject === 'mixed') {
      updateAttempt(state, it, ok); // mixed maths: results already recorded above
    } else {
      results.push(ok); updateAttempt(state, it, ok); if (ok) correctCount++;
    }

    const fb = el('fb');
    const praise = ok ? maybe(PRAISE, 0.5) : null;
    const missLine = (!ok && !skipped) ? maybe(MISS, 0.3) : null;
    fb.innerHTML = `${skipped
        ? `<div class="feed no">Skipping is what good explorers do! 🧭</div>`
        : `<div class="feed ${ok ? 'ok' : 'no'}">${ok ? '✅ Yes! ' : '❌ Not quite. '}${fmt(it.explain)}
           ${praise ? `<br><b>${esc(praise)}</b>` : ''}${missLine ? `<br><i>${esc(missLine)}</i>` : ''}
           <button class="ghost" id="hear" style="font-size:.85rem;padding:5px 10px;margin-left:6px">🔊 hear it</button></div>`}
      <button class="big" id="nx" style="width:100%;margin-top:12px">${i + 1 >= plan.length ? 'Finish 🎉' : 'Next ➡️'}</button>`;
    // voice is ALWAYS opt-in: nothing is ever spoken automatically on a wrong
    // answer (child feedback: spoken corrections felt like public shaming)
    if (el('hear')) el('hear').onclick = () => speak(speakable(it.explain));
    if (ok) { try { navigator.vibrate?.(40); } catch {} }
    i = i + 1;
    el('nx').onclick = step;
    // the Next button must be visible without hunting for it (tablets, phones)
    requestAnimationFrame(() => el('nx').scrollIntoView({ behavior: 'smooth', block: 'center' }));
  }

  step();
}

function viewPlacementDone() {
  const sum = parentSummary(state);
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3.5rem">🎯</div>
      <h1>Nice exploring, ${esc(state.child.name)}!</h1>
      <p class="muted">Your Magic Mix is ready. We’ll keep finding your level as you play. You earned 🪙 ${state.coins} coins for the explore!</p>
      <div class="card">${sum.rows.map((r) => `<div class="row spread" style="padding:6px 0"><span>${r.emoji} ${esc(r.frontier)}</span></div>`).join('')}</div>
      <button class="big" id="home" style="width:100%">🎲 Start my Magic Mix</button>
    </div>`);
  el('home').onclick = () => runMission(buildMixedSession(state), { subject: 'mixed' });
}

function viewDone(fin, spent) {
  const mins = Math.max(1, Math.round(spent / 60000));
  const stars = fin.pct >= 0.9 ? '⭐️⭐️⭐️' : fin.pct >= 0.7 ? '⭐️⭐️' : '⭐️';
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3.5rem">🏆</div>
      <h1>Mission complete!</h1>
      <div class="stars">${stars}</div>
      <p>${Math.round(fin.pct * 100)}% correct in ${mins} min — <b>+🪙 ${fin.coins} coins</b></p>
      ${maybe(DONE, 1) ? `<p style="font-size:1.05rem"><b>${esc(maybe(DONE, 1))}</b></p>` : ''}
      <p class="muted">Streak: ${state.streakDays} day${state.streakDays === 1 ? '' : 's'} in a row</p>
      <div class="card">${parentSummary(state).rows.map((r) => `<div class="row spread" style="padding:6px 0"><span>${r.emoji} ${esc(r.frontier)}</span><span class="muted">rung ${r.rung}/5 ${r.mastered ? '✅' : ''}</span></div>`).join('')}</div>
      <button class="big" id="home" style="width:100%">Done</button>
    </div>`);
  el('home').onclick = viewHome;
}

// ---------- parent ----------
function viewParentGate(after) {
  const a = Math.floor(Math.random() * 21) + 10, b = Math.floor(Math.random() * 21) + 10;
  render(`
    <div class="view" style="justify-content:center;text-align:center;gap:12px">
      <h2>🔒 Grown-ups only</h2>
      <p class="muted">What is ${a} + ${b}?</p>
      <input id="pin" type="number" inputmode="numeric" style="font-size:1.6rem;padding:12px;width:200px;text-align:center;border-radius:12px;border:2px solid #c7d2fe">
      <div class="row" style="justify-content:center"><button id="pk" class="good">Enter</button><button id="bk" class="ghost">Back</button></div>
    </div>`);
  el('bk').onclick = viewHome;
  el('pk').onclick = () => { Number(el('pin').value) === a + b ? (after ? after() : viewParent()) : (el('pin').value = '', el('pin').placeholder = 'try again'); };
}

function viewParent() {
  normalizeDailyState(state);
  const s = parentSummary(state);
  render(`
    <div class="view">
      <h2>Parent area — ${esc(state.child.name)}, Year ${state.child.year}</h2>
      <div class="kv">
        <div class="stat"><b>🪙 ${state.coins}</b><span>coins earned</span></div>
        <div class="stat"><b>🔥 ${state.streakDays}</b><span>day streak</span></div>
        <div class="stat"><b>${s.masteredCount}</b><span>concepts mastered</span></div>
        <div class="stat"><b>+${s.weekCoins}</b><span>coins this week</span></div>
        <div class="stat"><b>▲ ${s.rungUps}</b><span>level-ups this week</span></div>
      </div>
      <table class="pw">
        <tr><th>Strand</th><th>Working on</th><th>vs curriculum</th><th>Rung</th><th>Status</th></tr>
        ${s.rows.map((r) => `<tr><td>${r.emoji} ${esc(r.strand)}</td><td>${esc(r.frontier)} <span class="muted">(Y${r.frontierYear})</span></td>
          <td><span class="pill ${r.position.cls}">${esc(r.position.label)}</span></td><td>${r.rung}/5</td>
          <td>${r.mastered ? '<span class="pill ok">mastered → moving on</span>' : r.due ? `<span class="pill due">${r.due} due for review</span>` : '<span class="pill new">in progress</span>'}</td></tr>`).join('')}
      </table>
      <h3 style="margin:8px 0 4px">Recent sessions</h3>
      <table class="pw">${s.sessions.slice(-7).reverse().map((x) => `<tr><td>${new Date(x.t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td><td>${x.correct}/${x.total}</td><td>${Math.round(100 * x.correct / x.total)}%</td></tr>`).join('') || '<tr><td class="muted">none yet</td></tr>'}</table>
      <p class="muted" style="font-size:.85rem">Prototype note: this summary, plus coins and streaks, is the stub of the milestone-ledger rewards layer. The maths engine (what's mastered, what's due, what's next) is deliberate and fully local — no AI runs during practice.</p>
      <p class="muted" style="font-size:.85rem">Daily base: <b>Magic Mix</b>. After it, your child can choose optional subjects. Extras allowed today: <b>${state.settings.extrasPerDay}</b> (tap to change; 0–3).</p>
      <p class="muted" style="font-size:.8rem;margin-top:-6px">Version: <b>v0.9.0</b> (if this doesn't say v0.9.0, fully close and reopen the app twice)</p>
      <div class="row"><button id="exp" class="ghost">Export data (JSON)</button><button id="voicetest" class="ghost">🔊 Voice check</button><button id="introbtn" class="ghost">🎩 Replay intro</button><button id="addkid" class="ghost">➕ Add a child</button><button id="extras" class="ghost">Extras/day: ${state.settings.extrasPerDay}</button><button id="rst" class="ghost" style="color:#b91c1c">Reset</button></div>
      <button id="bk2" style="margin-top:14px">⬅️ Back</button>
    </div>`);
  el('bk2').onclick = viewHome;
  el('exp').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `stretch-export-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  el('voicetest').onclick = () => {
    let supported = false, total = 0, sample = [];
    try { supported = 'speechSynthesis' in window; total = speechSynthesis.getVoices().length; sample = speechSynthesis.getVoices().slice(0, 4).map((v) => v.name); } catch {}
    speak('Hello. I am the Supreme Architect of Grandiosity.', { mcGroo: true });
    setTimeout(() => {
      alert(`Voice check\n\nSupported: ${supported ? 'yes' : 'NO'}\nVoices on device: ${total}\nen-GB voices found: ${gbVoices.length}\nSample: ${sample.join(', ') || 'none'}\n\nIf nothing was spoken, close the app fully and reopen.`);
    }, 400);
  };
  el('introbtn').onclick = () => viewIntro();
  el('extras').onclick = async () => {
    state.settings.extrasPerDay = (state.settings.extrasPerDay + 1) % 4;
    state.settings.bonus = state.settings.extrasPerDay > 0; // legacy export compatibility
    await saveState(state);
    viewParent();
  };
  el('addkid').onclick = () => viewWelcome();
  el('rst').onclick = async () => {
    if (confirm(`Delete all progress for ${state.child.name} on this device? This cannot be undone.`)) {
      await clearAll(state.child.id);
      localStorage.removeItem('stretchCurrentChild');
      state = null;
      viewProfiles();
    }
  };
}

boot();
