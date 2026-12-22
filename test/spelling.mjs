// Spelling pack tests — word lists, item generation, session building.
import { Y34, Y56, misspellings, makeSpellingItem, buildSpellingSession, recordSpellingResult } from '../js/spelling.js';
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

// session building: 6 items, alternates listen/choose, advances progress
const st = defaultState('Speller', 4);
const s1 = buildSpellingSession(st);
ok(s1.length === 6, `session size ${s1.length}`);
ok(s1[0].item.kind === 'text' && s1[1].item.kind === 'mcq', 'alternates listen/choose');
ok(st.spelling.idx === 6, `progress advanced to ${st.spelling.idx}`);
const s2 = buildSpellingSession(st);
ok(s2[0].word === Y34[6], 'next session continues through list');
// older child gets Y5/6 list
const stOlder = defaultState('Older', 6);
buildSpellingSession(stOlder);
ok(Y56.includes(stOlder.spelling && s2 && buildSpellingSession(stOlder)[0].word), 'Y5/6 list for older child');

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
