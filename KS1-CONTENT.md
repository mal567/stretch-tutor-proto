# KS1 content intake and review status

## Shipped in v0.9.0

- **Y1/Y2 spelling lists and grapheme practice** in `js/spelling.js`.
- Source: Department for Education, *English programmes of study: key stages 1 and 2*, English Appendix 1, pages 40–48 (Y1/Y2 spelling rules, example words and common-exception words).
- Official PDF: https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf
- Crown copyright / Open Government Licence v3.0. The KS1 examples are **not** represented as a single statutory word list; Y3/4 and Y5/6 remain the separate statutory lists.
- Phonics items are deterministic MCQs generated from small explicit grapheme sets. Tests check that the keyed answer occurs once and that only one option contains the target grapheme.

## Oak KS1 drafts pulled (build-time only)

The importer now infers `ks1` for Years 1–2 and `ks2` for later years. Drafts are in `scripts/out/`; raw unit catalogs are `ks1-english-units.json`, `ks1-science-units.json`, and `ks1-history-units.json`.

| Draft | Converted MCQs | Status |
|---|---:|---|
| `science-ks1-year-1-everyday-materials.draft.json` | 48 | Review required |
| `science-ks1-year-1-human-body-parts.draft.json` | 53 | Review required |
| `science-ks1-year-2-growing-plants.draft.json` | 57 | Review required |
| `science-ks1-year-2-healthy-me.draft.json` | 34 | Review required; known bad item flagged |
| `history-ks1-year-2-significant-individuals-how-did-they-change-the-world.draft.json` | 33 | Review required; lesson/question mismatches flagged |
| `history-ks1-year-1-changes-within-living-memory.draft.json` | 27 | Review required |
| `english-ks1-year-1-capital-letters.draft.json` | 4 | Review required |
| `english-ks1-year-1-simple-sentences.draft.json` | 30 | Review required |

The importer excludes assets flagged as restricted and skips non-MCQ/thin items. It does **not** automatically turn drafts into child-facing packs.

## Review flags found during intake

- Some text-only exports still refer to a picture (for example “which sense is shown in this picture?” or “what is this saucepan made from?”). These must be rejected unless the image and its licence are also reviewed.
- The Y2 history draft has lesson/question mismatches: the Nelson Mandela lesson contains Sophia Duleep Singh questions, and the Ada Lovelace lesson contains Copernicus questions. Do not ship that draft as a coherent pack without re-aligning every item to its lesson.
- The Y2 healthy-me draft includes “What do we use to wash our hands?” keyed to “shampoo and conditioner”. Reject that item; soap and water would need a separately verified source and review.
- Some history items contain grammar or wording problems. Read every fact and paired quiz before release.

## Release rule

A draft becomes child-facing only after a human curator rewrites it into facts with a paired quiz for each fact, checks the answer and reading level, assigns exact `years`, and adds the Oak/OGL attribution. Until then, exact-year gating hides these subjects rather than showing Romans or another year's pack as a fallback.

The Oak API key is build-time only and is not stored in this document or shipped to the PWA.
