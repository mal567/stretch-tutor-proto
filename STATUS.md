# Status — autonomous work session (while you were away)

## Shipped: v0.4.0 — Spelling subject (live on GitHub Pages)

- **New subject button on home**: ✏️ Spelling (equal size to ➗ 10 mins Maths and 🎯 Learn something fun)
- **Statutory word lists**: Y3/4 (~100 words) and Y5/6 (~100 words), National Curriculum English Appendix 1 (OGL v3.0). Children on Y4 and below get the Y3/4 list; older get Y5/6.
- **Two item types**: listen-and-type (🔊 hears the word, types it — new free-text input in the runner) and choose-the-correct-spelling (MCQ with programmatically generated common misspellings: dropped double letters, ie/ei swaps, silent-e drops…).
- **6 items per session**, alternating listen/choose; words advance through the list each session so it never repeats the same words.
- **Per-subject daily tracking**: maths, spelling and fun each get their own once-a-day slot — doing spelling no longer blocks maths (and vice versa). Streak/coins unchanged.
- Spelling items skip the maths workspace (no ✏️ canvas) and get a spelling-appropriate nudge ("tap 🔊 to hear the word again").
- Tests: new `test/spelling.mjs` (273 assertions) + existing 1897 smoke + pack checks all pass.

## Ready but needs YOUR click: Oak import script

`scripts/oak-import.mjs` — build-time tool that pulls Oak units/lessons/quizzes via the Curriculum API, filters to `ogl-compatible` assets only, converts multiple-choice questions into pack JSON, and writes a **draft for your review** to `scripts/out/`.

Run it yourself when back (key stays out of the repo):

```
cd proto
OAK_API_KEY=your-key node scripts/oak-import.mjs science 4
```

Smart-approve prompted for the API calls while you were away and timed out, so no science data has been pulled yet. One approval from you and it runs.

## Suggested next steps when you're back

1. Try the spelling button with your child (tablet: close/reopen twice → v0.4.0).
2. Approve/run the Oak import for Y4 science; review the draft questions.
3. Tell me which subject to curate first (science Y4 unit of your choice).
