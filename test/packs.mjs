import { PACKS } from '../js/packs.js';
let fails = 0;
for (const p of PACKS) {
  if (!p.id || !p.title || !p.blurb || !p.facts.length) { console.error('FAIL meta', p.id); fails++; }
  if (!p.grp) { console.error('FAIL missing grp', p.id); fails++; }
  if (!p.subject) { console.error('FAIL missing subject', p.id); fails++; }
  if (!Array.isArray(p.years) || !p.years.length || p.years.some((y) => !Number.isInteger(y) || y < 1 || y > 6)) {
    console.error('FAIL missing/invalid exact years', p.id); fails++;
  }
  p.facts.forEach((f, i) => {
    if (typeof f.text !== 'string' || f.text.length < 20) { console.error('FAIL fact text', p.id, i); fails++; }
    const q = f.quiz;
    if (!q || !q.q || !Array.isArray(q.options) || q.options.length < 2) { console.error('FAIL quiz shape', p.id, i); fails++; }
    if (!(q.a >= 0 && q.a < q.options.length)) { console.error('FAIL answer idx', p.id, i); fails++; }
    if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) { console.error('FAIL dup options', p.id, i); fails++; }
  });
}
console.log(fails === 0 ? `PACKS OK: ${PACKS.length} pack(s) [${PACKS.map((p) => `${p.id}:${p.facts.length}`).join(', ')}]` : `${fails} FAILURES`);
process.exit(fails === 0 ? 0 : 1);
