# Stretch McGroo — local-first prototype PWA

A short daily **Magic Mix** for UK primary children, with adaptive maths,
spelling/phonics and exact-year curated topic packs. Everything stays on the
device: no account, server, cloud database or runtime AI.

**Live:** https://mal567.github.io/stretch-tutor-proto/

## Daily flow

`Choose profile → first time only: 3 gentle calibration questions → 10-minute Magic Mix → optional extras`

- The base mix contains ten items where content allows it. Maths fills slots
  when a subject has no suitable pack for that year.
- Calibration never blocks the mix for a second day. Normal answers continue
  to update the learner model.
- After the mix, a parent-set allowance of **0–3 extras per day** controls
  whether the child can choose maths, spelling, science or history. New
  profiles default to zero extras; the legacy bonus setting migrates to one.
- Packs use **exact year tags**. There is no silent +/-1-year or untagged
  fallback, so a Y2 child is not shown Romans or a Y6 science pack.
- Science questions in the mix show their paired fact immediately before the
  question. Standalone topic packs retain the read-facts-then-quiz flow.
- Numeric and text answers use one persistent **Check → Next/Finish** action;
  MCQ reveals the same action after an option is chosen. Mission spacing is
  compact and the action is sticky, with scrolling retained for small screens.
- Speech is deliberately minimal: automatic **“Hi”** and the post-Hmmmm
  **“Ok, you can call me Stretch McGroo.”** only. Manual read-aloud remains
  available at normal rate/pitch; there is no automatic workspace or praise
  narration. The grand intro title animates visually and respects reduced
  motion.

## Current content

- Adaptive maths concept graph and generators for Y1–Y6.
- DfE-backed Y1/Y2 spelling examples, common-exception words and programmatic
  grapheme questions; statutory Y3/4 and Y5/6 spelling lists for KS2.
- Existing curated science packs for Y3–Y6 and the Y4 Romans history pack.
- KS1 Oak science/history/English drafts have been pulled into `scripts/out/`
  but are **not shipped** until human review. See `KS1-CONTENT.md` for source
  counts and specific items to reject. This is not yet a complete Reception–Y6
  curriculum for every subject.

## Run locally

```bash
cd proto
python3 -m http.server 8799
# open http://localhost:8799
```

`?reset-sw` clears the service worker/cache; `?reset-all` also clears local
profiles. Use those carefully on a child's device.

## Tests

```bash
npm test          # smoke, spelling, packs, daily-flow, intro and answer-flow suites
npm run test:fuzz # 120,000 generator draws
npm run test:daily
npm run test:intro
npm run test:answers
```

The tests run in Node without a browser. A real tablet/browser click-through
is still required after each UI release.

## Install on a tablet

Service workers require a secure context. Push `proto/` to GitHub and enable
GitHub Pages (or use another static HTTPS host), open the HTTPS URL on the
tablet, then choose **Add to Home screen**. The service worker uses
network-first loading with an offline shell fallback; `sw.js` includes all
runtime modules, including `js/daily.js`.

## Scope and privacy

State lives in IndexedDB on the device. There are no accounts, analytics,
runtime LLM calls or cash-out integrations. Coins and streaks are prototype
reward ledgers, not money. The app is a companion to school, not a complete
school curriculum or a diagnostic/psychological assessment.
