// Spelling subject pack — statutory word lists + programmatic item generation.
// Word lists: National Curriculum in England, English Appendix 1 (statutory
// spelling lists, years 3/4 and 5/6) — Crown copyright, Open Government
// Licence v3.0. Item generation is pure code (Tier A): no AI, no sourced text.
//
// Item shapes (compatible with the shared mission runner):
//   { kind:'text', stem, speak, answer, hint, explain }  — hear word, type it
//   { kind:'mcq',  stem, options, answer, hint, explain } — pick correct spelling

export const Y34 = ['accident','accidentally','actual','actually','address','answer','appear','arrive','believe','bicycle','breath','breathe','build','busy','business','calendar','caught','centre','century','certain','circle','complete','consider','continue','decide','describe','different','difficult','disappear','early','earth','eight','eighth','enough','exercise','experience','experiment','extreme','famous','favourite','february','forward','forwards','fruit','grammar','group','heard','heart','height','history','imagine','increase','important','interest','island','knowledge','learned','length','library','material','medicine','mention','minute','natural','naughty','notice','occasion','occasionally','often','opposite','ordinary','particular','peculiar','perhaps','popular','position','possess','possession','possible','potatoes','pressure','probably','promise','purpose','quarter','question','recent','regular','reign','remember','sentence','separate','special','straight','strange','strength','suppose','surprise','therefore','though','although','thought','through','various','weight','woman','women'];

export const Y56 = ['accommodate','accompany','according','achieve','aggressive','amateur','ancient','apparent','appreciate','attached','available','average','awkward','bargain','bruise','category','cemetery','committee','communicate','community','competition','conscience','conscious','controversy','convenience','correspond','criticise','curiosity','definite','desperate','determined','develop','dictionary','disastrous','embarrass','environment','equipment','especially','exaggerate','excellent','existence','explanation','familiar','foreign','forty','frequently','government','guarantee','harass','hindrance','identity','immediate','immediately','individual','interfere','interrupt','language','leisure','lightning','marvellous','mischievous','muscle','necessary','neighbour','nuisance','occupy','occur','opportunity','parliament','persuade','physical','prejudice','privilege','profession','programme','pronunciation','queue','recognise','recommend','relevant','restaurant','rhyme','rhythm','sacrifice','secretary','shoulder','signature','sincere','sincerely','soldier','stomach','sufficient','suggest','symbol','system','temperature','thorough','twelfth','variety','vegetable','vehicle','yacht'];

const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Common misspelling patterns — each returns a wrong spelling of the word.
const MUTATIONS = [
  (w) => w.replace(/([a-z])\1/, '$1'),                 // drop a double letter
  (w) => w.replace('ie', 'ei').replace('ei', 'ie'),     // ie/ei swap (first match)
  (w) => w.replace(/e$/, ''),                           // drop silent final e
  (w) => w.replace('ph', 'f'),                          // ph -> f
  (w) => w.replace('ck', 'k'),                          // ck -> k
  (w) => w.replace(/([bcdfgklmnprst])/, '$1$1'),        // double a consonant
  (w) => w.replace('ou', 'ow'),                         // ou -> ow
  (w) => w.replace(/([aeiou])/, ''),                    // drop first vowel
];

export function misspellings(word, n = 3) {
  const out = [];
  for (const m of shuffle(MUTATIONS)) {
    const cand = m(word);
    if (cand && cand !== word && cand.length > 2 && !out.includes(cand)) out.push(cand);
    if (out.length >= n) break;
  }
  // fallback: swap two adjacent letters
  let i = 0;
  while (out.length < n && i < word.length - 1) {
    const cand = word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2);
    if (cand !== word && !out.includes(cand)) out.push(cand);
    i++;
  }
  return out.slice(0, n);
}

export function makeSpellingItem(word, mode) {
  if (mode === 'listen') {
    return {
      kind: 'text', conceptId: `spell:${word}`, rung: 1,
      stem: 'Listen, then type the word',
      speak: word, answer: word,
      hint: `It starts with "${word[0].toUpperCase()}" and has ${word.length} letters.`,
      explain: `The word is "${word}".`,
    };
  }
  const opts = shuffle([word, ...misspellings(word, 3)]);
  return {
    kind: 'mcq', conceptId: `spell:${word}`, rung: 1,
    stem: 'Which spelling is correct?',
    options: opts, answer: word,
    hint: `Say it slowly: ${word.split('').join(' · ')}`,
    explain: `The correct spelling is "${word}".`,
  };
}

// 6 items per session: alternate listen/choose, words advance through the list.
// Year 4 and below work the Y3/4 list; older children the Y5/6 list.
// First-ever session is a PLACEMENT probe: 3 words sampled across the list
// (easy / middle / hardest); finalizeSpellingPlacement sets the start point.
export function buildSpellingSession(state) {
  state.spelling = state.spelling || { idx: 0, results: {} };
  const year = (state.child && state.child.year) || 4;
  const list = year <= 4 ? Y34 : Y56;
  if (!state.spelling.placed) {
    const at = (frac) => list[Math.min(list.length - 1, Math.floor(list.length * frac))];
    return [0.15, 0.5, 0.85].map((f) => ({ mode: 'new', probe: true, item: makeSpellingItem(at(f), 'choose'), word: at(f) }));
  }
  const start = state.spelling.idx % list.length;
  const words = Array.from({ length: 6 }, (_, k) => list[(start + k) % list.length]);
  state.spelling.idx = (start + words.length) % list.length;
  return words.map((w, k) => ({ mode: 'new', item: makeSpellingItem(w, k % 2 === 0 ? 'listen' : 'choose'), word: w }));
}

// Called at the end of the probe session: set the list start point from the score.
export function finalizeSpellingPlacement(state, results) {
  if (!state.spelling || state.spelling.placed) return;
  const year = (state.child && state.child.year) || 4;
  const list = year <= 4 ? Y34 : Y56;
  const score = results.filter(Boolean).length;
  const frac = score >= 3 ? 0.6 : score === 2 ? 0.3 : score === 1 ? 0.15 : 0;
  state.spelling.idx = Math.floor(list.length * frac);
  state.spelling.placed = true;
  state.spelling.placementScore = score;
}

export function recordSpellingResult(state, planItem, ok) {
  state.spelling = state.spelling || { idx: 0, results: {} };
  const w = planItem.word || (planItem.item && planItem.item.answer);
  if (!w) return;
  const r = state.spelling.results[w] || { seen: 0, correct: 0 };
  r.seen++; if (ok) r.correct++;
  state.spelling.results[w] = r;
}
