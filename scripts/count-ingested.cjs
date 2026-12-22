// Count what we have ingested so far from Oak drafts.
const fs = require('fs');
const path = require('path');
const dir = './scripts/out';
let totalQ = 0, totalLessons = 0, totalUnits = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.draft.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  let q = 0, l = 0;
  for (const u of d.units) { totalUnits++; l += u.lessons.length; for (const les of u.lessons) q += les.items.length; }
  totalQ += q; totalLessons += l;
  const bytes = fs.statSync(path.join(dir, f)).size;
  console.log(`${f}: ${d.units.length} units, ${l} lessons, ${q} questions, ${(bytes / 1024).toFixed(0)} KB`);
}
console.log(`\nTOTAL ingested: ${totalUnits} units, ${totalLessons} lessons, ${totalQ} questions (converted MCQ only)`);
