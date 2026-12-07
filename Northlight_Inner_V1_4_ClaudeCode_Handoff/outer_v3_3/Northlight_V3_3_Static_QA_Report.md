# Northlight V3.3 — Executed Static QA Report

**Scope:** local content/catalog assertions + runnable pure selector reference tests. **Not** repository runtime integration, rendered UI smoke tests, schema migrations or Playwright e2e. V3.2 originals remain sources; V3.3 named deltas only.

| Check | Outcome | Detail |
|---|---|---|
| CN 20 beats exactly once | PASS | 20 beats |
| CN dev note clearly separated | PASS |  |
| CN Day24 Sam two route voices | PASS |  |
| CN D25 3 ETA choice states | PASS |  |
| CN D25 delayed real inspection gate | PASS |  |
| CN actor IDs normalized | PASS |  |
| CN no duplicated verified condition | PASS |  |
| EN 20 beats exactly once | PASS | 20 beats |
| EN dev note clearly separated | PASS |  |
| EN Day24 Sam two route voices | PASS |  |
| EN D25 3 ETA choice states | PASS |  |
| EN D25 delayed real inspection gate | PASS |  |
| EN actor IDs normalized | PASS |  |
| EN no duplicated verified condition | PASS |  |
| catalog has unique 297 IDs | PASS |  |
| manifest exact 20 scene order | PASS |  |
| manifest IDs available in catalog | PASS |  |
| Day23 only bridge string present | PASS |  |
| Marek selected Gemini A2 verbatim | PASS |  |
| Marek selected Gemini B2 verbatim | PASS |  |
| No fabricated delivery target window | PASS |  |
| Never declare guaranteed Day26 bad outcome | PASS |  |
| Both CN/EN Sam arrival via SWELL/Reserve | PASS |  |
| CN/EN runtime placeholder names match | PASS | [] |
| Exactly original 10 runtime placeholder names | PASS | ['d25EtaSummary', 'd25WorkSummary', 'etaAuthorDisplay', 'etaReconciledByActor', 'etaSignedTimeDisplay', 'overdueSingleCoreName', 'queuedCoreName', 'reconciledEtaWindow', 'roughEtaWindow', 'sharedFilmRemaining'] |
| Catalog CN/EN placeholder parity all rows | PASS |  |
| All original 285 string IDs survive | PASS | 285 original IDs retained |
| two separate Marek A2/B2 IDs | PASS |  |
| Pending numeric data explicitly gated | PASS |  |
| Pure selector tests run and pass | PASS | PASS: 24 V3.3 pure-reference selector assertions (not repository e2e tests) |

**Result: 30/30 checks pass.**

## Open gates
- DEC-02 ETA scenario windows not approved; no real production Branch A numeric ETA until approved.
- DEC-05 Northern Star Day24 specific numbers not approved; skip unapproved report.
- No actual repository app state migration, scene renderer, Save/Load or Day23-to-Day26 end-to-end test was executed; Claude Code must implement and verify.
- Sam Reserve actual location/passage proof needs grounded integration with the real ship position system.
- Day26–28 operational costs / endings intentionally not present.

## Content review notes
- The user explicitly selected exact Gemini A2 and B2 EN dialogue; V3.3 retains those strings verbatim.
- Sam Reserve and Day25 Marek late-discovery short dialogue are script bridge drafts under approved semantics, not presented as individually user-reviewed verbatim lines.
- The bilingual catalog is usable as a localization resource and IDs are unique; condition expressions are **descriptive**, not executable AST.
