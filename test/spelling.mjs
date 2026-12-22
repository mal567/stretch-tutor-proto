// Spelling pack tests — word lists, item generation, session building.
import { Y34, Y56, misspellings, makeSpellingItem, buildSpellingSession, recordSpellingResult, finalizeSpellingPlacement } from '../js/spelling.js';
import { defaultState, finishSession, sessionsToday } from '../js/engine.js';

let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error('FAIL:', msg); } };

// word lists
ok(Y34.length >= 90, `Y3/4 list size ${Y34.length}`);
ok(Y56.length >= 90, `Y5/6 list size ${Y56.length}`);
ok(new Set(Y34).size === Y34.length, 'Y3/4 no duplicates');
ok(new Set(Y56).size === Y56.length, 'Y5/6 no duplicates');
ok([...Y34, ...Y56].every((w) => /^[a-z]+$/.test(w)), 'all words lowercase alpha');

// misspellings: wrong, distinct, plausible length
for (const w of [...Y34.slice(0, 30), ...Y56.slice(0, 30)]) {
  const ms = misspellings(w, 3);
  ok(ms.length === 3, `3 misspellings for ${w} (got ${ms.length})`);
  ok(ms.every((m) => m !== w), `misspellings differ from ${w}`);
  ok(new Set(ms).size === ms.length, `misspellings distinct for ${w}`);
}

// listen items
for (const w of Y34.slice(0, 20)) {
  const it = makeSpellingItem(w, 'listen');
  ok(it.kind === 'text' && it.answer === w && it.speak === w, `listen item ${w}`);
  ok(it.hint && it.explain, `listen hint+explain ${w}`);
}
// choose items: answer present exactly once in options
for (const w of Y56.slice(0, 20)) {
  const it = makeSpellingItem(w, 'choose');
  ok(it.kind === 'mcq' && it.options.length === 4, `choose 4 options ${w}`);
  ok(it.options.filter((o) => o === it.answer).length === 1, `answer once in options ${w}`);
}

// first session is a placement probe: 3 words sampled across the list
const st = defaultState('Speller', 4);
const probe = buildSpellingSession(st);
ok(probe.length === 3 && probe.every((p) => p.probe), 'first session is a 3-word placement probe');
ok(st.spelling.idx === 0, 'probe does not advance progress');
// score 3/3 → start at 60% of the list
finalizeSpellingPlacement(st, [true, true, true]);
ok(st.spelling.placed && st.spelling.idx === Math.floor(Y34.length * 0.6), `placement sets start idx ${st.spelling.idx}`);
// subsequent sessions: 6 items, alternating, advancing from the placed position
const s1 = buildSpellingSession(st);
ok(s1.length === 6, `session size ${s1.length}`);
ok(s1[0].item.kind === 'text' && s1[1].item.kind === 'mcq', 'alternates listen/choose');
const expectedStart = Math.floor(Y34.length * 0.6);
ok(s1[0].word === Y34[expectedStart], 'session starts at placed position');
ok(st.spelling.idx === (expectedStart + 6) % Y34.length, `progress advanced to ${st.spelling.idx}`);
// low score → start near the beginning
const stLow = defaultState('Low', 4);
buildSpellingSession(stLow);
finalizeSpellingPlacement(stLow, [false, false, true]);
ok(stLow.spelling.idx === Math.floor(Y34.length * 0.15), 'low score starts near beginning');
// older child gets Y5/6 list
const stOlder = defaultState('Older', 6);
const olderProbe = buildSpellingSession(stOlder);
ok(Y56.includes(olderProbe[0].word), 'Y5/6 list for older child');

// recording + per-subject daily sessions
recordSpellingResult(st, s1[0], true);
recordSpellingResult(st, s1[0], false);
ok(st.spelling.results[s1[0].word].seen === 2 && st.spelling.results[s1[0].word].correct === 1, 'word results recorded');
finishSession(st, [true, false, true], 'spelling');
finishSession(st, [true, true], 'maths');
ok(sessionsToday(st, 'spelling') === 1 && sessionsToday(st, 'maths') === 1, 'per-subject daily counts');
ok(sessionsToday(st) === 2, 'total daily count');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
