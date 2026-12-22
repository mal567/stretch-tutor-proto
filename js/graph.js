// Concept graph — maths, Years 2–6 band centred on Year 4 (England NC).
// Concepts are data: { id, grade, title, strand, prereqs:[], gen:{kind, params, byRung?} }
// Difficulty rungs are 1..5 inside each concept (rung 5 = mastered).
// Sources: DfE NC programmes of study; sequence cross-checked with Oak's
// maths spine. Hand-authored for the prototype; the Oak ontology converter
// replaces this file in the real pipeline (docs/PACK-PIPELINE.md stage 1).

export const STRANDS = [
  { id: 'place', title: 'Numbers & place value', emoji: '🔢' },
  { id: 'addsub', title: 'Adding & subtracting', emoji: '➕' },
  { id: 'multdiv', title: 'Times tables & multiplying', emoji: '✖️' },
  { id: 'frac', title: 'Fractions, decimals & percentages', emoji: '🥧' },
  { id: 'measure', title: 'Measures, money & time', emoji: '📏' },
  { id: 'shape', title: 'Shape & space', emoji: '📐' },
];

export const CONCEPTS = [
  // ---- Numbers & place value -------------------------------------------
  { id: 'count1', grade: 1, strand: 'place', title: 'Counting: one more, one less', prereqs: [],
    gen: { kind: 'onemore', params: {} } },
  { id: 'nb10', grade: 1, strand: 'place', title: 'Number bonds to 10', prereqs: ['count1'],
    gen: { kind: 'bonds', params: { max: 10 } } },
  { id: 'pv2', grade: 2, strand: 'place', title: '2-digit place value', prereqs: ['nb10'],
    gen: { kind: 'placevalue', params: { digits: 2 } } },
  { id: 'nb20', grade: 2, strand: 'place', title: 'Number bonds to 20', prereqs: ['pv2'],
    gen: { kind: 'bonds', params: {} } },
  { id: 'pv3', grade: 3, strand: 'place', title: '3-digit place value', prereqs: ['nb20'],
    gen: { kind: 'placevalue', params: { digits: 3 } } },
  { id: 'pv4', grade: 4, strand: 'place', title: '4-digit place value', prereqs: ['pv3'],
    gen: { kind: 'placevalue', params: { digits: 4 } } },
  { id: 'round4', grade: 4, strand: 'place', title: 'Rounding to 10, 100, 1000', prereqs: ['pv4'],
    gen: { kind: 'round', params: {} } },
  { id: 'neg4', grade: 4, strand: 'place', title: 'Negative numbers', prereqs: ['pv3'],
    gen: { kind: 'negative', params: {} } },
  { id: 'roman4', grade: 4, strand: 'place', title: 'Roman numerals', prereqs: ['pv3'],
    gen: { kind: 'roman', params: {} } },
  { id: 'pv6', grade: 6, strand: 'place', title: 'Place value to 1,000,000', prereqs: ['round4'],
    gen: { kind: 'placevalue', params: { digits: 6 } } },

  // ---- Adding & subtracting --------------------------------------------
  { id: 'as1', grade: 1, strand: 'addsub', title: 'Add & subtract within 20', prereqs: ['nb10'],
    gen: { kind: 'addsubSmall', params: {} } },
  { id: 'as2', grade: 2, strand: 'addsub', title: 'Mental add & subtract (2-digit)', prereqs: ['as1', 'nb20'],
    gen: { kind: 'mental', params: { digits: 2 } } },
  { id: 'coladd3', grade: 3, strand: 'addsub', title: 'Column addition (3-digit)', prereqs: ['as2', 'pv3'],
    gen: { kind: 'coladd', params: { digits: 3 } } },
  { id: 'colsub3', grade: 3, strand: 'addsub', title: 'Column subtraction (3-digit)', prereqs: ['coladd3'],
    gen: { kind: 'colsub', params: { digits: 3 } } },
  { id: 'coladd4', grade: 4, strand: 'addsub', title: 'Column addition (4-digit)', prereqs: ['coladd3'],
    gen: { kind: 'coladd', params: { digits: 4, carries: true } } },
  { id: 'colsub4', grade: 4, strand: 'addsub', title: 'Column subtraction (4-digit)', prereqs: ['colsub3', 'pv4'],
    gen: { kind: 'colsub', params: { digits: 4, zeroCross: true } } },
  { id: 'word5', grade: 5, strand: 'addsub', title: 'Multi-step word problems', prereqs: ['coladd4', 'colsub4'],
    gen: { kind: 'word', params: { digits: 4, steps: 2 } } },
  { id: 'coladd6', grade: 6, strand: 'addsub', title: 'Column addition (6-digit)', prereqs: ['coladd4'],
    gen: { kind: 'coladd', params: { digits: 6, carries: true } } },
  { id: 'colsub6', grade: 6, strand: 'addsub', title: 'Column subtraction (5-digit)', prereqs: ['colsub4'],
    gen: { kind: 'colsub', params: { digits: 5, zeroCross: true } } },
  { id: 'word6', grade: 6, strand: 'addsub', title: 'Multi-step problems (big numbers)', prereqs: ['word5'],
    gen: { kind: 'word', params: { digits: 5, steps: 2 } } },

  // ---- Times tables & multiplying ---------------------------------------
  { id: 'dbl1', grade: 1, strand: 'multdiv', title: 'Doubles & halves', prereqs: ['count1'],
    gen: { kind: 'double', params: {} } },
  { id: 'steps1', grade: 1, strand: 'multdiv', title: 'Counting in 2s, 5s & 10s', prereqs: ['count1'],
    gen: { kind: 'steps', params: {} } },
  { id: 'tt2', grade: 2, strand: 'multdiv', title: '2, 5 and 10 times tables', prereqs: ['steps1', 'nb20'],
    gen: { kind: 'tt', params: { tables: [2, 5, 10] }, maxRung: 4 } },
  { id: 'tt348', grade: 3, strand: 'multdiv', title: '3, 4 and 8 times tables', prereqs: ['tt2'],
    gen: { kind: 'tt', params: { tables: [3, 4, 8] } } },
  { id: 'tt12', grade: 4, strand: 'multdiv', title: 'All tables to 12', prereqs: ['tt348'],
    gen: { kind: 'tt', params: { tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] } } },
  { id: 'lm1', grade: 4, strand: 'multdiv', title: 'Multiplying bigger numbers', prereqs: ['tt12'],
    gen: { kind: 'lm', params: { aDigits: 3, bDigits: 1 } } },
  { id: 'lm2', grade: 5, strand: 'multdiv', title: 'Long multiplication (2-digit ×)', prereqs: ['lm1'],
    gen: { kind: 'lm', params: { aDigits: 3, bDigits: 2 } } },
  { id: 'sd5', grade: 5, strand: 'multdiv', title: 'Short division', prereqs: ['tt12'],
    gen: { kind: 'div', params: {} } },
  { id: 'pfa5', grade: 5, strand: 'multdiv', title: 'Factors, multiples & primes', prereqs: ['tt12'],
    gen: { kind: 'pfa', params: {} } },
  { id: 'lm6', grade: 6, strand: 'multdiv', title: 'Long multiplication (4-digit × 2-digit)', prereqs: ['lm2'],
    gen: { kind: 'lm', params: { aDigits: 4, bDigits: 2 } } },
  { id: 'div6', grade: 6, strand: 'multdiv', title: 'Division with bigger numbers', prereqs: ['sd5'],
    gen: { kind: 'div', params: { digits: 4 } } },

  // ---- Fractions, decimals & percentages -------------------------------
  { id: 'frac12', grade: 1, strand: 'frac', title: 'Halves & quarters', prereqs: ['dbl1'],
    gen: { kind: 'fracof', params: { unit: true, denoms: [2, 4] } } },
  { id: 'frac3', grade: 3, strand: 'frac', title: 'Fractions of amounts', prereqs: ['frac12', 'tt2'],
    gen: { kind: 'fracof', params: { unit: true } } },
  { id: 'frac4', grade: 4, strand: 'frac', title: 'Non-unit fractions', prereqs: ['frac3', 'tt348'],
    gen: { kind: 'fracof', params: { unit: false } } },
  { id: 'fracCmp5', grade: 5, strand: 'frac', title: 'Comparing fractions', prereqs: ['frac4'],
    gen: { kind: 'fracCmp', params: {} } },
  { id: 'dec4', grade: 4, strand: 'frac', title: 'Tenths & hundredths', prereqs: ['frac3'],
    gen: { kind: 'decimals', params: {} } },
  { id: 'decAS5', grade: 5, strand: 'frac', title: 'Adding with decimals', prereqs: ['dec4', 'coladd4'],
    gen: { kind: 'decAS', params: {} } },
  { id: 'pct5', grade: 5, strand: 'frac', title: 'Percentages of amounts', prereqs: ['frac4', 'dec4'],
    gen: { kind: 'pct', params: {} } },
  { id: 'fdp6', grade: 6, strand: 'frac', title: 'Fractions ↔ decimals ↔ percentages', prereqs: ['pct5', 'fracCmp5'],
    gen: { kind: 'fdp', params: {} } },

  // ---- Measures, money & time ------------------------------------------
  { id: 'coins1', grade: 1, strand: 'measure', title: 'Coins & simple totals', prereqs: ['count1'],
    gen: { kind: 'coins', params: {} } },
  { id: 'time1', grade: 1, strand: 'measure', title: 'Telling the time', prereqs: ['count1'],
    gen: { kind: 'oclock', params: {} } },
  { id: 'money4', grade: 4, strand: 'measure', title: 'Money: totals & change', prereqs: ['colsub3', 'frac3'],
    gen: { kind: 'money', params: {} } },
  { id: 'time3', grade: 3, strand: 'measure', title: 'Time & durations', prereqs: ['nb20'],
    gen: { kind: 'duration', params: {} } },
  { id: 'perim4', grade: 4, strand: 'measure', title: 'Perimeter', prereqs: ['as2', 'pv3'],
    gen: { kind: 'perim', params: {} } },
  { id: 'area5', grade: 5, strand: 'measure', title: 'Area of rectangles', prereqs: ['perim4', 'lm1'],
    gen: { kind: 'area', params: {} } },

  // ---- Shape & space -----------------------------------------------------
  { id: 'shape1', grade: 2, strand: 'shape', title: '2D & 3D shapes', prereqs: [],
    gen: { kind: 'shapes', params: {} } },
  { id: 'tri6', grade: 6, strand: 'shape', title: 'Area of triangles', prereqs: ['shape1', 'area5'],
    gen: { kind: 'areaTri', params: {} } },
  { id: 'vol6', grade: 6, strand: 'shape', title: 'Volume of cuboids', prereqs: ['tri6', 'lm2'],
    gen: { kind: 'volume', params: {} } },
];

// Build graph: validations mirror tutor-engine's buildGraph (dup ids,
// missing prereqs, acyclicity). Exported for tests.
export function buildGraph(concepts) {
  const byId = new Map();
  for (const c of concepts) {
    if (byId.has(c.id)) throw new Error(`duplicate concept: ${c.id}`);
    byId.set(c.id, c);
  }
  for (const c of concepts) {
    for (const p of c.prereqs) {
      if (!byId.has(p)) throw new Error(`${c.id} lists missing prereq ${p}`);
    }
  }
  // acyclicity via DFS
  const state = new Map(); // 0 unvisited, 1 in-stack, 2 done
  const visit = (id) => {
    const s = state.get(id) ?? 0;
    if (s === 1) throw new Error(`cycle detected at ${id}`);
    if (s === 2) return;
    state.set(id, 1);
    for (const p of byId.get(id).prereqs) visit(p);
    state.set(id, 2);
  };
  for (const c of concepts) visit(c.id);
  // dependents index
  const dependents = new Map(concepts.map((c) => [c.id, []]));
  for (const c of concepts) for (const p of c.prereqs) dependents.get(p).push(c.id);
  // strand order (teaching sequence within strand)
  const strandOrder = new Map(STRANDS.map((s) => [s.id, []]));
  for (const c of concepts) strandOrder.get(c.strand).push(c.id);
  return { byId, dependents, strandOrder, concepts };
}

// Placement anchors by school year — the level check probes at the child's
// own year boundary, so the same app places a Y1 child and a Y6 child
// correctly. Each strand: anchor (probe concept), down/up (branch targets).
export const ANCHORS_BY_YEAR = {
  1: {
    place: { anchor: 'count1', down: 'count1', up: 'nb10' },
    addsub: { anchor: 'as1', down: 'as1', up: 'as2' },
    multdiv: { anchor: 'dbl1', down: 'dbl1', up: 'steps1' },
    frac: { anchor: 'frac12', down: 'frac12', up: 'frac3' },
    measure: { anchor: 'coins1', down: 'coins1', up: 'time1' },
    shape: { anchor: 'shape1', down: 'shape1', up: 'shape1' },
  },
  2: {
    place: { anchor: 'pv2', down: 'nb10', up: 'nb20' },
    addsub: { anchor: 'as1', down: 'as1', up: 'as2' },
    multdiv: { anchor: 'steps1', down: 'dbl1', up: 'tt2' },
    frac: { anchor: 'frac12', down: 'frac12', up: 'frac3' },
    measure: { anchor: 'time1', down: 'coins1', up: 'time3' },
    shape: { anchor: 'shape1', down: 'shape1', up: 'shape1' },
  },
  3: {
    place: { anchor: 'pv3', down: 'pv2', up: 'pv4' },
    addsub: { anchor: 'coladd3', down: 'as2', up: 'colsub3' },
    multdiv: { anchor: 'tt348', down: 'tt2', up: 'tt12' },
    frac: { anchor: 'frac3', down: 'frac12', up: 'frac4' },
    measure: { anchor: 'time3', down: 'time1', up: 'money4' },
    shape: { anchor: 'shape1', down: 'shape1', up: 'tri6' },
  },
  4: {
    place: { anchor: 'pv4', down: 'pv3', up: 'round4' },
    addsub: { anchor: 'coladd3', down: 'as2', up: 'colsub3' },
    multdiv: { anchor: 'tt12', down: 'tt348', up: 'lm1' },
    frac: { anchor: 'frac4', down: 'frac3', up: 'dec4' },
    measure: { anchor: 'perim4', down: 'time3', up: 'money4' },
    shape: { anchor: 'shape1', down: 'shape1', up: 'tri6' },
  },
  5: {
    place: { anchor: 'round4', down: 'pv4', up: 'neg4' },
    addsub: { anchor: 'coladd4', down: 'coladd3', up: 'word5' },
    multdiv: { anchor: 'lm1', down: 'tt12', up: 'lm2' },
    frac: { anchor: 'decAS5', down: 'dec4', up: 'pct5' },
    measure: { anchor: 'area5', down: 'perim4', up: 'money4' },
    shape: { anchor: 'shape1', down: 'shape1', up: 'tri6' },
  },
  6: {
    place: { anchor: 'neg4', down: 'round4', up: 'pv6' },
    addsub: { anchor: 'word5', down: 'colsub4', up: 'word6' },
    multdiv: { anchor: 'lm2', down: 'lm1', up: 'lm6' },
    frac: { anchor: 'pct5', down: 'decAS5', up: 'fdp6' },
    measure: { anchor: 'area5', down: 'money4', up: 'area5' },
    shape: { anchor: 'tri6', down: 'shape1', up: 'vol6' },
  },
};

export function anchorsFor(year) {
  const y = Math.min(6, Math.max(1, Number(year) || 4));
  return ANCHORS_BY_YEAR[y];
}

// Backwards-compatible alias: the Year 4 anchors (used by older tests).
export const ANCHORS = ANCHORS_BY_YEAR[4];

export const GRAPH = buildGraph(CONCEPTS);
