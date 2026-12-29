// Daily flow + KS1 regression tests (Node, no browser required).
import { defaultState, startPlacement, placementDayItems, probeOutcome, finishPlacement, unblockLegacyPlacement } from '../js/engine.js';
import { Y1, Y2, KS1_PHONICS, makeSpellingItem, makePhonicsItem, buildSpellingSession, spellingListForYear } from '../js/spelling.js';
import {
  normalizeDailyState, packsForYear, availableSubjects, buildMagicMix, mixDoneToday,
  extrasRemaining, recordExtra, recordMix,
} from '../js/daily.js';

let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error('FAIL:', msg); } };

// First-run calibration is three questions, then opens the daily flow.
const placed = defaultState('New', 2);
startPlacement(placed);
const probes = placementDayItems(placed);
ok(probes.length === 3, 'first calibration has exactly 3 probes');
for (const p of probes) probeOutcome(placed, p.strand, true);
finishPlacement(placed);
ok(placed.placement.done && placed.placement.queue.length === 0, 'calibration clears the old gate');
ok(placementDayItems(placed).length === 0, 'no second mandatory placement batch');
const legacy = defaultState('Legacy', 2);
legacy.placement.queue = ['place', 'addsub', 'multdiv'];
unblockLegacyPlacement(legacy);
ok(legacy.placement.done, 'partially placed legacy profile is unblocked');
const ancient = defaultState('Ancient', 2);
delete ancient.placement;
unblockLegacyPlacement(ancient);
ok(ancient.placement.done, 'pre-placement exports do not gain a new gate');

// Every year gets a full, valid base mix; pack content is exact-year only.
for (let year = 1; year <= 6; year++) {
  const state = defaultState(`Y${year}`, year);
  state.placement.done = true;
  normalizeDailyState(state);
  const plan = buildMagicMix(state);
  ok(plan.length === 10, `Y${year} mix has 10 items (got ${plan.length})`);
  ok(plan.every((p) => p.item && p.item.stem && p.item.answer !== undefined), `Y${year} items are answerable`);
  ok(plan.every((p) => !p.packId || packsForYear(year, p.subject).some((x) => x.p.id === p.packId)), `Y${year} uses only exact-year packs`);
  ok(plan.filter((p) => p.subject === 'science').every((p) => p.item.context === p.fact.text), `Y${year} science questions include their paired fact`);
  ok(!plan.some((p) => p.packId === 'romans' && year !== 4), `Y${year} does not receive Romans`);
}
const y2 = defaultState('Year2', 2);
y2.placement.done = true;
ok(!availableSubjects(y2).some((s) => s.id === 'history'), 'Y2 has no unreviewed history fallback');
ok(packsForYear(2, 'science').every(({ p }) => p.years.includes(2)), 'Y2 science is exact-year');

// Parent allowance is independent of the base mix and cannot be exceeded.
const allowance = defaultState('Allowance', 2);
allowance.placement.done = true;
normalizeDailyState(allowance);
ok(allowance.settings.extrasPerDay === 0, 'new profiles default to zero extras');
ok(!mixDoneToday(allowance), 'mix starts incomplete');
recordMix(allowance, buildMagicMix(allowance));
ok(mixDoneToday(allowance), 'completed mix is recorded');
allowance.settings.extrasPerDay = 2;
recordExtra(allowance, 'maths');
ok(extrasRemaining(allowance) === 1, 'one extra remains');
recordExtra(allowance, 'spelling');
recordExtra(allowance, 'science');
ok(extrasRemaining(allowance) === 0, 'extra allowance is capped');
const legacyBonus = defaultState('Bonus', 4);
legacyBonus.settings = { bonus: true };
normalizeDailyState(legacyBonus);
ok(legacyBonus.settings.extrasPerDay === 1, 'legacy bonus setting migrates to one extra');

// KS1 lists and phonics items are real, checkable content.
ok(spellingListForYear(1) === Y1 && spellingListForYear(2) === Y2, 'KS1 year lists route correctly');
ok(Y1.length >= 40 && Y2.length >= 60, 'KS1 lists have useful coverage');
for (const [name, list] of [['Y1', Y1], ['Y2', Y2]]) {
  ok(new Set(list).size === list.length, `${name} has no duplicate words`);
  ok(list.every((w) => /^[a-z]+$/.test(w)), `${name} words are lowercase alpha`);
  for (const word of list) {
    const item = makeSpellingItem(word, 'choose');
    if (word.length <= 3) ok(item.kind === 'text' && item.answer === word, `${word} uses fair dictation`);
    else ok(item.kind === 'mcq' && item.options.length === 4 && item.options.filter((o) => o === word).length === 1, `${word} has a fair spelling MCQ`);
  }
}
for (const group of KS1_PHONICS) {
  ok(group.words.every((w) => w.includes(group.grapheme)), `${group.id} source words contain their grapheme`);
  for (let n = 0; n < 20; n++) {
    const item = makePhonicsItem(group);
    ok(item.kind === 'mcq' && item.options.length === 4, `${group.id} phonics has four options`);
    ok(item.options.filter((o) => o === item.answer).length === 1, `${group.id} answer appears once`);
    ok(item.options.filter((o) => o.includes(group.grapheme)).length === 1, `${group.id} has one grapheme match`);
  }
}
const ks1Session = defaultState('Phonics', 1);
ks1Session.spelling = { idx: 0, results: {}, placed: true };
const session = buildSpellingSession(ks1Session);
ok(session.length === 6 && session.some((p) => p.item.conceptId.startsWith('phonics:')), 'KS1 standalone session includes phonics');
const mixSpelling = buildSpellingSession(defaultState('Mix', 2), { probe: false, count: 2 });
ok(mixSpelling.length === 2 && mixSpelling.every((p) => !p.probe), 'mix spelling is short practice, not a blocking probe');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
