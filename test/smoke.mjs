// Smoke test — runs in Node (no browser needed).
// 1. graph builds & is sane
// 2. every generator: 5 rungs x 4 draws produce valid, checkable items
// 3. engine: placement applies, sessions build, mastery advances
import { CONCEPTS, GRAPH, STRANDS, ANCHORS, buildGraph } from '../js/graph.js';
import { makeItem } from '../js/gen.js';
import { defaultState, startPlacement, placementDayItems, probeOutcome, applyPlacementResult, finishPlacement, buildDailySession, updateAttempt, finishSession } from '../js/engine.js';

let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) { pass++; } else { fail++; console.error('FAIL:', msg); } };

// 1. graph
ok(CONCEPTS.length >= 25, `concept count ${CONCEPTS.length}`);
for (const s of STRANDS) {
  const a = ANCHORS[s.id];
  ok(GRAPH.byId.has(a.anchor) && GRAPH.byId.has(a.down) && GRAPH.byId.has(a.up), `anchor set complete for ${s.id}`);
  ok(GRAPH.byId.get(a.anchor).strand === s.id, `anchor in right strand ${s.id}`);
}
try { buildGraph(CONCEPTS); pass++; } catch (e) { fail++; console.error('FAIL: graph build', e.message); }

// 2. generators
let mcqCount = 0, numCount = 0;
for (const c of CONCEPTS) {
  for (let r = 1; r <= 5; r++) {
    for (let n = 0; n < 4; n++) {
      try {
        const it = makeItem(c, r);
        ok(it.stem && it.stem.length > 3, `stem exists ${c.id} r${r}`);
        if (it.kind === 'mcq') {
          mcqCount++;
          ok(it.options.length >= 2, `mcq >=2 options ${c.id} r${r}`);
          ok(it.options.filter((o) => o === String(it.answer)).length === 1, `exactly 1 correct ${c.id} r${r}`);
        } else {
          numCount++;
          ok(typeof it.answer === 'number' && Number.isFinite(it.answer), `numeric answer ${c.id} r${r}`);
        }
        ok(!!it.explain, `explain exists ${c.id} r${r}`);
      } catch (e) {
        fail++; console.error(`FAIL: gen ${c.id} r${r}: ${e.message}`);
      }
    }
  }
}
console.log(`generators: ${mcqCount} mcq + ${numCount} numeric items produced ok`);

// 3. engine — placement: daily level check, ONE probe per strand, max 3/day
const st = defaultState('TestKid', 4);
startPlacement(st);
ok(Array.isArray(st.placement.queue) && st.placement.queue.length === STRANDS.length, `queue initialised (${st.placement.queue && st.placement.queue.length})`);
const day1 = placementDayItems(st);
ok(day1.length === 3, `day 1 probes ${day1.length}`);
ok(day1.every((p) => p.mode === 'probe' && p.item), 'probes well-formed');
for (const p of day1) probeOutcome(st, p.strand, true);
ok(st.placement.queue.length === STRANDS.length - 3, `queue drained to ${st.placement.queue.length}`);
const day2 = placementDayItems(st);
ok(day2.length === STRANDS.length - 3, `day 2 probes ${day2.length}`);
for (const p of day2) probeOutcome(st, p.strand, true);
ok(placementDayItems(st).length === 0, 'queue fully drained after all strands');
finishPlacement(st);
ok(st.placement.done, 'placement done');
ok(STRANDS.every((s) => st.strands[s.id].frontier === ANCHORS[s.id].up && st.frontierRung[s.id] === 1), 'all-right path reaches up concepts at rung 1');
// wrong/skipped probes land at the anchor concept, gently (rung 1)
const st2 = defaultState('TestKid2', 4);
startPlacement(st2);
for (let d = 0; placementDayItems(st2).length; d++) {
  for (const p of placementDayItems(st2)) probeOutcome(st2, p.strand, false);
  ok(d < 4, 'level check spans only a few days');
}
ok(STRANDS.every((s) => st2.strands[s.id].frontier === ANCHORS[s.id].anchor && st2.frontierRung[s.id] === 1), 'wrong probes land at anchor, rung 1');

// year-aware anchors: a Y1 child probes early concepts, a Y6 child probes Y6 concepts
const stY1 = defaultState('Little', 1);
startPlacement(stY1);
const y1items = placementDayItems(stY1);
ok(y1items.every((p) => ['count1', 'as1', 'dbl1'].includes(p.item.conceptId)), `Y1 probes early concepts (${y1items.map((p) => p.item.conceptId)})`);
const stY6 = defaultState('Big', 6);
startPlacement(stY6);
const y6items = placementDayItems(stY6);
ok(y6items.every((p) => ['neg4', 'word5', 'lm2'].includes(p.item.conceptId)), `Y6 probes Y6 concepts (${y6items.map((p) => p.item.conceptId)})`);
// early-years concepts exist and generate at every rung
for (const id of ['count1', 'nb10', 'pv2', 'as1', 'dbl1', 'steps1', 'frac12', 'coins1', 'time1', 'shape1', 'pv6', 'coladd6', 'colsub6', 'word6', 'lm6', 'div6', 'fdp6', 'tri6', 'vol6']) {
  ok(GRAPH.byId.has(id), `concept ${id} exists`);
  for (let r = 1; r <= 5; r++) { const it = makeItem(GRAPH.byId.get(id), r); ok(it && it.stem && it.answer !== undefined, `${id} r${r} generates`); }
}

let sess = buildDailySession(st);
ok(sess.length >= 5 && sess.length <= 14, `session size ${sess.length}`);

// mastery: 3 correct in a row climbs a rung
const c0 = st.strands.place.frontier;
const it0 = makeItem(GRAPH.byId.get(c0), 1);
for (let i = 0; i < 3; i++) updateAttempt(st, it0, true);
ok(st.concepts[c0].rung === 2, `rung up after streak (was 1, now ${st.concepts[c0].rung})`);
// three misses drops a rung (gentle rule: 3, not 2)
const before = st.concepts[c0].rung;
updateAttempt(st, it0, false); updateAttempt(st, it0, false); updateAttempt(st, it0, false);
ok(st.concepts[c0].rung < before, `rung drops on three misses (${before} → ${st.concepts[c0].rung})`);

// simulate a week of sessions to reach mastery + review scheduling
for (let day = 0; day < 8; day++) {
  const daily = buildDailySession(st);
  for (const p of daily) updateAttempt(st, p.item, Math.random() < 0.8, Date.now());
  finishSession(st, daily.map(() => Math.random() < 0.8));
}
ok(st.coins > 0, `coins accrue (${st.coins})`);
ok(st.sessions.length === 8, 'sessions recorded');
const dueSoon = Object.values(st.concepts).some((c) => c.nextDue);
ok(dueSoon, 'review scheduling active');

// session plan mixes modes
const modes = new Set(buildDailySession(st).map((p) => p.mode));
console.log('modes seen:', [...modes].join(', '));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
