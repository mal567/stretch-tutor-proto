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

// KS1 has programme-of-study rules and example/common-exception words, not a
// single statutory word list like Y3/4 and Y5/6. These curated lists come from
// DfE English Appendix 1 (pages 40–48), OGL v3.0; see research/ks1/.
export const Y1 = ['the','a','do','to','today','of','said','says','are','were','was','is','his','has','i','you','your','they','be','he','me','she','we','no','go','so','by','my','here','there','where','love','come','some','one','once','ask','friend','school','put','push','pull','full','house','our','off','well','miss','buzz','back','bank','think','catch','fetch','rain','train','day','play','boat','coat','high','light','night','football','playground','unhappy','undo'];
export const Y2 = ['door','floor','poor','because','find','kind','mind','behind','child','children','wild','climb','most','only','both','old','cold','gold','hold','told','every','everybody','even','great','break','steak','pretty','beautiful','after','fast','last','past','father','class','grass','pass','plant','path','bath','hour','move','prove','improve','sure','sugar','eye','could','should','would','who','whole','any','many','clothes','busy','people','water','again','half','money','mr','mrs','parents','christmas','badge','edge','bridge','knock','know','knee','write','wrong','table','apple','bottle','little','pencil','cry','fly','dry','try','hiking','hiked','humming','dropped','runner','key','donkey','monkey','want','watch','word','work','worm','world','war','warm','towards','television','treasure','enjoyment','sadness','careful','playful','hopeless','plainness','badly','happily'];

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
  // A one/two/three-letter word cannot support a fair four-option
  // misspelling MCQ (especially "a" and "i"). Use dictation instead of
  // showing a trivial or ambiguous set of options.
  if (mode === 'listen' || word.length <= 3) {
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

// Small, explicit KS1 grapheme sets drawn from the DfE examples. Keeping the
// sets explicit lets the generator prove that only one option contains the
// target grapheme; no model is involved at runtime.
export const KS1_PHONICS = [
  { year: 1, id: 'ai', grapheme: 'ai', words: ['rain', 'train', 'wait'] },
  { year: 1, id: 'ee', grapheme: 'ee', words: ['see', 'tree', 'green'] },
  { year: 1, id: 'igh', grapheme: 'igh', words: ['high', 'night', 'light'] },
  { year: 1, id: 'tch', grapheme: 'tch', words: ['catch', 'fetch', 'kitchen'] },
  { year: 1, id: 'oa', grapheme: 'oa', words: ['boat', 'coat', 'road'] },
  { year: 1, id: 'oo', grapheme: 'oo', words: ['food', 'pool', 'moon'] },
  { year: 2, id: 'dge', grapheme: 'dge', words: ['badge', 'edge', 'bridge'] },
  { year: 2, id: 'kn', grapheme: 'kn', words: ['knock', 'know', 'knee'] },
  { year: 2, id: 'wr', grapheme: 'wr', words: ['write', 'wrong', 'wrap'] },
  { year: 2, id: 'le', grapheme: 'le', words: ['table', 'apple', 'bottle'] },
  { year: 2, id: 'y', grapheme: 'y', words: ['cry', 'fly', 'dry'] },
  { year: 2, id: 'ey', grapheme: 'ey', words: ['key', 'donkey', 'monkey'] },
];

export function makePhonicsItem(group, groups = KS1_PHONICS.filter((g) => g.year === group.year)) {
  const target = group.words[Math.floor(Math.random() * group.words.length)];
  const candidates = shuffle([...new Set(groups.filter((g) => g.id !== group.id).flatMap((g) => g.words))]
    .filter((w) => w !== target && !w.includes(group.grapheme)));
  const options = shuffle([target, ...candidates.slice(0, 3)]);
  if (options.length < 4) return makeSpellingItem(target, 'choose');
  return {
    kind: 'mcq', conceptId: `phonics:${group.id}`, rung: 1,
    stem: `Which word contains "${group.grapheme}"?`,
    options, answer: target,
    hint: `Look for the letters ${group.grapheme}.`,
    explain: `${target} contains ${group.grapheme}.`,
    speak: `Which word contains ${group.grapheme}?`,
  };
}

// Return the appropriate curated list. KS1 uses the DfE Y1/Y2 examples and
// common-exception words; KS2 uses the statutory Y3/4 and Y5/6 lists.
export function spellingListForYear(year) {
  const n = Number(year);
  const y = Number.isFinite(n) ? n : 4;
  if (y <= 1) return Y1;
  if (y === 2) return Y2;
  if (y <= 4) return Y34;
  return Y56;
}

export function hasSpellingForYear(year) {
  return spellingListForYear(year).length > 0;
}

// Default: 6 items per standalone session, alternating listen/choose. The
// daily mix requests two practice items without triggering a separate probe.
// First standalone session remains a 3-word placement probe for KS2 children.
export function buildSpellingSession(state, options = {}) {
  state.spelling = state.spelling || { idx: 0, results: {} };
  const year = (state.child && state.child.year) || 4;
  const list = spellingListForYear(year);
  if (!list.length) return [];
  if (!state.spelling.placed && options.probe !== false) {
    const at = (frac) => list[Math.min(list.length - 1, Math.floor(list.length * frac))];
    return [0.15, 0.5, 0.85].map((f) => ({ mode: 'new', probe: true, item: makeSpellingItem(at(f), 'choose'), word: at(f) }));
  }
  const count = Math.max(1, Math.min(20, Number(options.count) || 6));
  const start = (state.spelling.idx || 0) % list.length;
  const words = Array.from({ length: count }, (_, k) => list[(start + k) % list.length]);
  state.spelling.idx = (start + words.length) % list.length;
  const phonicsGroups = KS1_PHONICS.filter((g) => g.year === Number(year));
  return words.map((w, k) => {
    if (phonicsGroups.length && k % 3 === 2) {
      const at = state.spelling.phonicsIdx || 0;
      const group = phonicsGroups[at % phonicsGroups.length];
      state.spelling.phonicsIdx = at + 1;
      return { mode: 'new', item: makePhonicsItem(group, phonicsGroups) };
    }
    return { mode: 'new', item: makeSpellingItem(w, k % 2 === 0 ? 'listen' : 'choose'), word: w };
  });
}

// Called at the end of the probe session: set the list start point from the score.
export function finalizeSpellingPlacement(state, results) {
  if (!state.spelling || state.spelling.placed) return;
  const year = (state.child && state.child.year) || 4;
  const list = spellingListForYear(year);
  if (!list.length) return;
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
