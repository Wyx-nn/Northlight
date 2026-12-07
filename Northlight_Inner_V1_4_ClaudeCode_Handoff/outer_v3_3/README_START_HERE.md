# Northlight V3.3 — Day 23 Bridge + Outer Day 24–25 Full Bilingual Narrative Handoff

## What is included / 交付内容

This is a **content-freeze candidate and implementation handoff** built from the full V3.2 Chinese source and Gemini English localization. It is **not a live deployment, repo commit, or claim of all 20 scenes passing end-to-end tests**.

### Start with these four files

1. `Northlight_Outer_D24_D25_Full_Player_Script_V3_3_CN.md` — **complete** CN narrative, all 20 scene beats with full dialogue, UI, hotspots, time and branching.
2. `Northlight_Outer_D24_D25_Full_Player_Script_V3_3_EN.md` — **complete** EN equivalent (user-selected Marek Gemini A2/B2 kept verbatim).
3. `Northlight_V3_3_Integration_Contract.md` — canonical state, guard, event/knowledge split, stage settlement, Save/Load and regression gates.
4. `Northlight_ClaudeCode_Integration_Prompt_V3_3.md` — exact workflow for Claude Code; pass files together as workspace context.

### Supporting production inputs

- `Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json` — **297 string records**, 285 existing + 12 new; condition field descriptive, not executable code.
- `Northlight_D23Bridge_D24_D25_Bilingual_String_Table_V3_3.md` — inspectable bilingual strings, same IDs.
- `Northlight_Day23_Chalk_Baseline_Bridge_V3_3.md` — minimal Day23 Sam-only provenance/content patch.
- `Northlight_Scene_Beat_Manifest_V3_3.json` — scene ordering/mandatory vs optional metadata and string ID index.
- `Northlight_D24_D25_Event_Selectors_V3_3.mjs` + `.test.mjs` — pure reference logic; run `node ...test.mjs`.
- `Northlight_V3_3_Content_Change_Log.md` — decisions, corrected translation meaning, remaining content gates.
- `Northlight_V3_3_Static_QA_Report.md` — actual executed source/catalog/selector checks; **not game integration tests**.
- `Northlight_Professor_Difficulty_And_Sam_Case_V3_3.md` — faculty talk track: 22–23 tutorial / 24–25 foundational / 26–28 planned hard stage.

### Under `references/`

Latest available baseline engineering source documentation: V3.2 scene contract, Source-Verified Final Task/State/Decisions, Step3 Reachability & QA, Step3 Implementation Gate, GitHub source audit. These are background; **V3.3 takes precedence only for explicitly changed details**.

## User decisions implemented in V3.3

- Day25 Round1 option 1 displays verified, rough or no-window CN+EN text; routes to original A/B, while alternative tentative request routes C.
- Marek Day25 H2 completion: if H2 was already inspected, use exactly Gemini A2 when SC resolved or Gemini B2 when SC unfinished.
- Day23 Sam actual inspection yields authentic H2-01 chalk position baseline with verifiable evidence; no invented baseline for other Day23 routes.
- Day24 10:30 physical small shift is conditional and fixed, separate from Sam's observation; Sam may observe while working D24-SWELL by Hold2, or on Reserve with proven actual passage near Hold2. Unobserved shifts remain hidden.
- Day25 actual Marek H2 check may discover Day24 unobserved shift, without knowing the time and without inventing internal cargo damage.
- Day25 Mandatory Core remains enforced at dispatch, not automatically completed.
- Faculty-facing difficulty: Days22–23 Tutorial, Days24–25 Foundational Application with identifiable successful route, Days26–28 **Planned** tradeoffs and opportunity costs.

## Release blockers (NOT approved)

- DEC-02: concrete rough/reconciled ETA scenario windows. Without approval, `hasVerifiedEtaAt1130` must be false; no made-up arrival window in A1.
- DEC-05: Day24 F/V Northern Star 06:30 numerical observation; no playback until approved genuine report available.
- Day26–28 loss/ending schema and quantitative operational-cost model are **outside this package**. Do not silently introduce punishments in Day25 while integrating the script.
- The technical choice of source-controlled `Reserve` movement path must be grounded in the actual scene/location system; no auto location teleport. Day24 Marek in Reserve at noon gets no **unapproved new** primary assignment.

**Provenance note:** user confirmed narrative rules and Marek A2/B2 lines; the newly drafted short Chinese/English linking lines still warrant a final visual content review before public release. Baseline V3.2 is preserved outside named changes.
