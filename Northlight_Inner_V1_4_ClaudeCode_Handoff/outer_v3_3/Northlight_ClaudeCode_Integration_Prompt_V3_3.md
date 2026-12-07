# Claude Code Implementation Task — Northlight Outer D24–25 V3.3

You are integrating an approved narrative/contract package into an existing private `Northlight` repository. **Do not rewrite the script or guess missing scenario values.**

**Inputs:**
1. `Northlight_Outer_D24_D25_Full_Player_Script_V3_3_CN.md` — complete Chinese player script, 20 beats.
2. `Northlight_Outer_D24_D25_Full_Player_Script_V3_3_EN.md` — complete English player script, 20 beats.
3. `Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json` — bilingual string IDs and condition descriptions, including new Day23 bridge.
4. `Northlight_Day23_Chalk_Baseline_Bridge_V3_3.md` — minimal existing-Day23 evidence/data patch.
5. `Northlight_V3_3_Integration_Contract.md` — authoritative V3.3 engineering/selector rules.
6. `Northlight_D24_D25_Event_Selectors_V3_3.mjs` + `.test.mjs` — **reference logic, not repository exports**.
7. Prior `Northlight_Outer_D24_D25_Scene_Integration_Contract_V3_2.md`, verified task/state contracts, Step3 audit and reachability/QA matrices (base sources; V3.3 overrides only named details).

## Hard requirements

- Inspect current repo branch and SHA; map exact state schema, step registry and mutation APIs. Do not assume the Step3 static snapshot is current.
- Preserve authentic Day23 settled data, inspector performer attribution, crew qualifications/capacity, route handoff and Sherrard Sound story; no rewriting Day23 choices or results.
- The newly approved Day23 H2-01 reference mark exists **only when Sam truly completed inspection**. Record event/evidence source; old saves without verifiable provenance never silently create the mark.
- Day24 10:30 **world event != player knowledge**: deterministic small crate shift only if its actual physical preconditions are true; Sam observation only when legitimately near Hold2 via SWELL or validated Reserve passage. There is no measured crate displacement in mm and no auto cargo damage. If not seen, hide from the Journal, but keep world state.
- Day25 delayed discovery only during actual Marek H2 position check; no retroactive Day24 knowledge. No extra assignment or invented Day26 penalty.
- Day25 Round1 first choice has three CN/EN labels (verified/rough/null). Preserve option ID and existing A/B/C A1/A2/B1/B2/C1/C2 results. Day28 07:30 is a deadline, not ETA. Branch C must check approved non-null ETA. Radio crew IDs use `CLAIRE` and `CAPTAIN` consistently.
- Day25 H2 signed-off Marek A2/B2 exact user-selected English lines. Status-driven, never an absolute claim of free Day26 time.
- Day25 FREE/SINGLE/DUAL Mandatory assignment enforcement is shared and actual dispatch-only; does not auto-complete, punish, or damage. Double-overdue Day26 operational costs NOT yet approved; preserve backlog for later.
- Existing 10-sheet shared camera data, optional story scenes, journal, real evidence timelines, and Save/Load idempotency maintained.
- Do not expose dev notes, sample fixtures or raw runtime placeholders to players. No new random tasks or final-game outcome systems.

## Expected code deliverables

1. Focused PR/commit with diff per affected canonical modules and new approved scene data; note actual branch/commit.
2. State/schema migration strategy with explicit backwards compatibility tests and no view-clone mutation.
3. Working Day23→Day24→Day25→Day26 handoff and all 20 narrative beats/conditions, with feature asset placeholders only where genuinely missing.
4. Automated unit and integration tests for world/observation separation, ETA 3-state UI, Sam location, delayed observation, Marek A2/B2, mandatory assignment, saved/loaded event/commitment/photo idempotency.
5. Test run outputs: exact commands, pass/fail, known exceptions; route/stage screenshots or clickthrough notes if feasible.
6. Remaining content blockers list **DEC-02 and DEC-05 only**, plus any new genuinely necessary runtime wiring decision. Avoid describing scenarios using pending values as production-ready.

## Order of work

A. Inspect current code and reconcile V3.2 integration baseline. B. Implement canonical data extension and Day23 verified bridge. C. Complete Day24 world/evidence/assignment routes. D. Complete Day25 mandatory/radio/delayed discovery. E. Localization/asset mounting. F. Automated tests + smoke test from genuine frozen Day23 cases C1–C7, including normal playtest route (Marek SC + Sam H2 on Day23; Marek H2 on Day24; Day25 free) and uncommon dual-overdue route. G. Report evidence, not promises.

**Non-goal**: Do not expand the 22–23 tutorial, 24–25 beginner and 26–28 advanced game balance into new playable Day26–28 rules. Progression remains a professor-facing design statement until later content approval.
