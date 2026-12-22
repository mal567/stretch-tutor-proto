// Dev helper: print questions+answers from an Oak draft for curation.
// Usage: node scripts/extract-questions.cjs <draftFile> <substringFilter>
const fs = require('fs');
const [file, filter] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(file, 'utf8'));
for (const u of d.units) {
  if (filter && !u.unitSlug.includes(filter)) continue;
  console.log('=== ' + u.unitSlug);
  for (const l of u.lessons) {
    console.log('-- ' + l.lessonSlug);
    for (const it of l.items) console.log('Q: ' + it.q + '  A: ' + it.options[it.a]);
  }
}
