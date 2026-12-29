#!/usr/bin/env node
// Oak Curriculum API → pack JSON importer (BUILD-TIME ONLY).
//
// Usage:  OAK_API_KEY=... node scripts/oak-import.mjs <subject> <year> [unitSlugContains]
// Example: OAK_API_KEY=... node scripts/oak-import.mjs science 4 living
// Years 1–2 automatically use KS1; other years use KS2. Set OAK_KEY_STAGE=ks1
// or ks2 to override the inference.
//
// Pulls a key-stage unit's lessons + quizzes from the Oak Curriculum API, keeps only
// OGL-compatible assets (the API flags these per lesson), converts multiple-choice
// questions into our pack item format, and writes a DRAFT pack JSON for human
// review. Nothing here ships to the app until reviewed and moved into js/packs/.
//
// Licence: converted content remains under Open Government Licence v3.0
// (credit Oak National Academy). The API key must NEVER be committed or shipped
// in the app — this script is a developer tool only.

const API = 'https://open-api.thenational.academy/api/v1';
const KEY = process.env.OAK_API_KEY;
if (!KEY) { console.error('Set OAK_API_KEY (build-time only, never commit it).'); process.exit(1); }

const [subject, yearArg, filter] = process.argv.slice(2);
if (!subject || !yearArg) { console.error('Usage: node scripts/oak-import.mjs <subject> <year> [unitFilter]'); process.exit(1); }
const year = `year-${yearArg}`;
const keyStage = process.env.OAK_KEY_STAGE || (Number(yearArg) <= 2 ? 'ks1' : 'ks2');
if (!['ks1', 'ks2'].includes(keyStage)) {
  console.error('OAK_KEY_STAGE must be ks1 or ks2.');
  process.exit(1);
}

const get = async (path) => {
  const res = await fetch(API + path, { headers: { Authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
  return res.json();
};

const clean = (s) => String(s)
  .replace(/\{\{[^}]*\}\}/g, '_____')       // fill-in blanks → visible blank
  .replace(/\*\*/g, '')                     // bold markers
  .replace(/\s+/g, ' ')
  .trim();

const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// 1. units for the subject, grouped by year
const units = await get(`/key-stages/${keyStage}/subject/${subject}/units`);
const yearGroup = units.find((y) => y.yearSlug === year);
if (!yearGroup) { console.error(`No ${year} group. Available: ${units.map((y) => y.yearSlug).join(', ')}`); process.exit(1); }
let wanted = yearGroup.units;
if (filter) wanted = wanted.filter((u) => u.unitSlug.includes(filter));
console.log(`Units in ${keyStage.toUpperCase()} ${year}: ${wanted.length}${filter ? ` (filtered by "${filter}")` : ''}`);
wanted.forEach((u) => console.log('  -', u.unitSlug));

// 2. lessons grouped by unit — paginate by ACTUAL page size (server caps limit)
let lessonsByUnit = [];
for (let offset = 0, guard = 0; guard++ < 30; ) {
  const page = await get(`/key-stages/${keyStage}/subject/${subject}/lessons?limit=100&offset=${offset}`);
  if (!Array.isArray(page) || page.length === 0) break;
  lessonsByUnit = lessonsByUnit.concat(page);
  offset += page.length;
}
// 3. restriction flags (per lesson, per asset)
const restricted = await get(`/key-stages/${keyStage}/subject/${subject}/check-restricted?detailed=true`);

const out = { subject, year, keyStage, importedAt: new Date().toISOString(), licence: 'OGL-3.0 (Oak National Academy)', units: [] };
let totalQ = 0, skippedQ = 0, restrictedLessons = 0;

for (const u of wanted) {
  const group = (lessonsByUnit || []).find((g) => g.unitSlug === u.unitSlug);
  if (!group) { console.log(`  ! no lessons listed for ${u.unitSlug}`); continue; }
  const pack = { unitSlug: u.unitSlug, unitTitle: u.unitTitle, lessons: [] };
  for (const l of group.lessons || []) {
    const flags = restricted[l.lessonSlug];
    if (flags) {
      const bad = Object.entries(flags).filter(([, v]) => v !== 'ogl-compatible');
      if (bad.length) { restrictedLessons++; console.log(`  ! SKIP restricted: ${l.lessonSlug} (${bad.map(([k]) => k).join(',')})`); continue; }
    }
    let quiz;
    try { quiz = await get(`/lessons/${l.lessonSlug}/quiz`); } catch { console.log(`  ! no quiz: ${l.lessonSlug}`); continue; }
    const items = [];
    for (const q of [...(quiz.starterQuiz || []), ...(quiz.exitQuiz || [])]) {
      if (q.questionType !== 'multiple-choice') { skippedQ++; continue; }
      const correct = (q.answers || []).filter((a) => !a.distractor).map((a) => clean(a.content));
      const wrong = (q.answers || []).filter((a) => a.distractor).map((a) => clean(a.content));
      if (correct.length !== 1 || wrong.length < 2) { skippedQ++; continue; } // multi-answer or thin → review later
      // image-based questions convert as "[object Object]" — skip them
      if ([...correct, ...wrong].some((c) => !c || c.includes('[object'))) { skippedQ++; continue; }
      items.push({
        q: clean(q.question),
        options: shuffle([correct[0], ...wrong.slice(0, 3)]),
        a: 0, // corrected below after shuffle
        _correct: correct[0],
        lesson: l.lessonSlug,
      });
    }
    // fix answer index after shuffle
    for (const it of items) { it.a = it.options.indexOf(it._correct); delete it._correct; }
    if (items.length) { pack.lessons.push({ lessonSlug: l.lessonSlug, lessonTitle: l.lessonTitle, items }); totalQ += items.length; }
  }
  if (pack.lessons.length) out.units.push(pack);
}

const fs = await import('fs');
const dir = 'scripts/out'; // relative to cwd (run from proto/)
fs.mkdirSync(dir, { recursive: true });
const name = `${subject}-${keyStage === 'ks1' ? 'ks1-' : ''}${year}${filter ? '-' + filter : ''}.draft.json`;
fs.writeFileSync(`${dir}/${name}`, JSON.stringify(out, null, 2));
console.log(`\nDRAFT written: scripts/out/${name}`);
console.log(`Questions converted: ${totalQ} | skipped (non-MCQ/thin): ${skippedQ} | restricted lessons skipped: ${restrictedLessons}`);
console.log('NEXT: review the draft, then curate into a pack (facts + paired questions).');
