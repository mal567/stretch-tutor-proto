import { PACKS } from '../js/packs.js';
let fails = 0;
for (const p of PACKS) {
  if (!p.id || !p.title || !p.facts.length || !p.quiz.length) { console.error('FAIL meta', p.id); fails++; }
  p.facts.forEach((f, i) => { if (typeof f !== 'string' || f.length < 20) { console.error('FAIL fact', p.id, i); fails++; } });
  p.quiz.forEach((q, i) => {
    if (!q.q || q.options.length < 2) { console.error('FAIL quiz shape', p.id, i); fails++; }
    if (!(q.a >= 0 && q.a < q.options.length)) { console.error('FAIL answer idx', p.id, i); fails++; }
    if (!q.fact) { console.error('FAIL missing fact explain', p.id, i); fails++; }
    if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) { console.error('FAIL dup options', p.id, i); fails++; }
  });
}
console.log(fails === 0 ? `PACKS OK: ${PACKS.length} pack(s), ${PACKS[0].facts.length} facts, ${PACKS[0].quiz.length} quiz items` : `${fails} FAILURES`);
process.exit(fails === 0 ? 0 : 1);
