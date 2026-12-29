# Status — v0.9.2

## v0.9.2 — one answer action, less scrolling

- Numeric and text answers use one persistent **Check → Next/Finish** button;
  MCQ reveals the same action after an option is chosen. The old separate Next
  button and automatic scroll-to-Next are removed.
- Mission cards, keypads and feedback are more compact, with a sticky action
  and extra short-screen rules. Scrolling remains available on small devices.
- Added 18 answer-flow checks covering numeric, text and MCQ grading/advance
  behaviour. Real-device visual inspection is still required.

## v0.9.1 — simpler voice, bigger animated intro

- Automatic speech is limited to **“Hi”** at the start and **“Ok, you can call
  me Stretch McGroo.”** after Hmmmm. There are no automatic praise, challenge
  or workspace narration lines.
- The multi-utterance sequencer and character pitch/rate effects are removed.
  Manual read-aloud and the parent voice check use one normal-rate/pitch
  utterance.
- The grand title is larger, extra-bold and colour-coded, with a CSS word-pop
  animation and a reduced-motion fallback.
- Added 19 intro/speech checks, including a DOM-mock render/event smoke test.
  Real-device listening and visual checks remain necessary because speech
  engines vary.

## Shipped in v0.9.0

- **Magic Mix-first home:** one base daily mission instead of separate equal
  subject buttons. New profiles get three calibration questions and then go
  straight into the mix; the old multi-day placement gate is removed.
- **Parent-controlled extras:** after the mix, the child can choose available
  subjects only while the parent-set 0–3 daily extra allowance remains. New
  profiles default to zero; legacy `bonus: true` migrates to one extra.
- **Strict content gating:** packs require exact `years` tags. Romans is Y4;
  no untagged or +/-1-year fallback is used. Y1/Y2 currently receive maths +
  KS1 spelling in the base mix while other packs are reviewed.
- **KS1 spelling/phonics:** DfE Y1/Y2 example/common-exception words and
  programmatic grapheme MCQs, with answer-uniqueness tests.
- **Mixed-item routing:** spelling items no longer get maths workspace
  controls; science mix items show their paired fact before the quiz.
- **Offline shell:** `js/daily.js` is included in `sw.js`; the current release
  version is `stretch-v0.9.2`.

## KS1 source intake

`scripts/oak-import.mjs` now infers KS1 for Years 1–2 and KS2 thereafter.
Targeted Oak drafts and unit catalogs are in `scripts/out/`; the official DfE
English PDF/text extraction is in `../research/ks1/` (outside the git repo).
See `KS1-CONTENT.md` for counts, licence notes and review flags.

Oak drafts are **not child-facing yet**. Review found image-dependent items,
misaligned history lessons/questions, and a bad handwashing answer. Human
curation is required before those packs are added to `js/packs.js`.

## Verification

- `npm test`: 3,255 smoke + 277 spelling + pack validation + 958 daily/KS1 +
  19 intro/speech + 18 answer-flow assertions, all passing. Short KS1 words use dictation rather than unfair
  one-option MCQs; ancient profiles without placement data migrate safely.
- `npm run test:fuzz`: 120,000 draws, zero violations.
- 600 repeated Magic Mix generations across Y1–Y6: all ten items and valid.
- Static server returns HTTP 200 and serves the new module; service-worker
  module check passes.
- Browser panel/headless browser was unavailable in the build session, so a
  real tablet click-through remains a required release check.

## Next content step

Human-review the flagged KS1 Oak drafts, turn approved facts into paired
fact/quiz packs with exact year tags, then add Y1/Y2 science and history
extras. Do not import the drafts wholesale.
