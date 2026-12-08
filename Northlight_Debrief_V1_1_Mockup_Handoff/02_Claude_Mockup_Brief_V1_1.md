# NORTHLIGHT — Day 25 checkpoint debrief · V1.1 editorial revision · V0 mockup brief

**The Wake of Your Decisions / 航迹与回望**

## 0. Deliverable and scope

Build a standalone high-fidelity interactive desktop mockup (HTML/CSS/JS or existing artifact workflow), not production gameplay integration. It starts after the Day 25 Voyage Review and can be dismissed. Four screens, a short closing state, English/Simplified Chinese switch, and three selectable illustrative histories. The history switch is a demo-only control outside the player UI. No live game state, new SaveGame fields, actual research logging, scoring, external AI, new route rules, or future Day 26–28 outcomes. Do not touch main, production files or deployment. Keep code editable and data separate. Target 5–8 minutes as a design intention, not a verified playtime.

Read `01_Bilingual_Copy_V1_1.md`, `debrief_strings_v1_1.json` and `03_Mockup_Fixtures.json`. The JSON is the localization source, stable DB.* IDs; after Gemini returns a revision, replace only localized strings. Do not execute the explanatory `when` expressions or invent missing records. The source contract and data model take precedence over narrative embellishment. This is a proposed learning design, not an approved additional game mechanic.

## 1. Learning design

The three goals are evidence judgment, decisions under constraints, and dynamic risk management/systems thinking. The flow is Recall → Explain → Compare → Interpret → Transfer. The player first reconstructs what was known then, states their own reason, and only then sees a descriptive comparison and interpretation. Do not grade the self-reported reason. A good outcome is not automatically a good decision, and an adverse outcome is not automatically a poor decision. Where no real choice was possible (e.g. immediate transit prohibited), ask about reviewing conditions rather than attributing a choice to the player. Early completion is just as eligible as a dramatic incident. Day 25 is an intermediate learning checkpoint; there is no final arrival, cargo damage or morale result here.

Keep Voyage Review and Learning Debrief separate: the former describes actual current voyage status (schedule, morale, cargo), the latter explores decision processes. The debrief begins from Voyage Review's optional “Review your voyage” CTA (DB.UI.entry). No duplicate outcome cards. Do not reveal unseen world state. Do not add facts purely to improve a debrief.

## 2. Art direction and design system

Use the game's existing 1998 nautical editorial aesthetic: subdued deep blue-green shell, cream ship's papers, amber ink accents, serif headlines, readable sans-serif body, small uppercase metadata, fine technical lines. Reference `reference_weather_panel.png` for materials, palette and typography only — NOT its two-column long-form analysis density. The debrief is outside the active wheelhouse, like an evening desk with a clean logbook; no new character portraits, heavy paper textures, generic dashboard KPIs, bright reward colors, glossy UI or decorative icons everywhere. Reuse existing game art if present, otherwise use clean SVG/CSS sketches. Avoid invented measurements, maps or card text inside decorative images.

- Desktop design target 1440×900, verify 1366×768 and 1920×1080. Use max content width ~1200px, margin 48–64px, 24px grid gap. Shell header 72px, footer ~68px; internal height adapts, only the content pane scrolls when necessary. Footer must never obscure records or actions.
- Suggested palette: shell #19292B; panel #28393B; ink/paper #263638 / #EAE3CE; muted text #B5C4BE; amber #CBB68B; fine rule #536563. Systems map evidence #9FB8BC, decisions #CBB68B, completed work #9CBFA6, constraints #D2A780; also use text labels/shape styles, not color alone. No red/green right/wrong convention.
- Use the existing fonts where available (Alegreya and Atkinson Hyperlegible if actually used by game); Chinese use a legible CJK fallback. Headline 30–40px, body 17–19px, metadata 12–13px, avoid tiny labels. Reserve space for longer translations. No mandatory animation. Focus-visible keyboard navigation, accessible controls, legible contrast, reduced-motion friendly.
- One focal visual per screen. Default at most 4–5 short timeline items or 2–3 brief explanations. Evidence details are inline disclosure or accessible side sheet, not a nested modal stack. Do not show the complete case library on screen.

## 3. Screen-by-screen wireframes (layout, not copy)

### 01 — Your Voyage

```
+ NORTHLIGHT / CAPTAIN'S REFLECTION                 01 / 04  +
| Your voyage                                                |
| [short intro]                             [route label]    |
| + schematic route / actual last point (small) +             |
| DAY 23  ----  DAY 24  -------------------  DAY 25            |
| [decision 1]    [decision 2]      [decision 3 / consequence] |
|   expand record       expand record        expand record    |
|             (only one record expanded by default: none)    |
+ Back / return                                 Continue >   +
```

Desktop: schematic upper strip about 150–190px high, then vertically aligned timeline cards with a clear chronological spine. Use actual game map crop if available; otherwise schematic nodes labeled only with established route locations, not invented geographic coordinates. The line stops at actual Day 25 location; future Northlight destination is dashed/hollow, not reached. Inner held scenario may remain at H0. Make time labels clear; never draw equal spacing as actual travel duration. The default cards use a title and one sentence, expandable record details. For demo fixtures use the exact timeline IDs in `03_Mockup_Fixtures.json`. At most 5 items (the outer fixture has 5); prioritize decision + consequence over routine events. No list of all clicks, photo count or time-on-task. CTA leads to focused case, no requirement to open records.

### 02 — A Decision Worth Revisiting

```
+ DECISION REPLAY                                     02 / 04 +
| [case headline]      [date / ship time]                      |
| + WHAT YOU KNEW THEN ----------+ + YOUR ACTUAL DECISION ---+|
| | 1 evidence paper / diagram   | | action + short record   ||
| | concise recorded facts       | | what mattered to you?   ||
| | View the record (optional)   | | ( ) reason              ||
| +------------------------------+ | ( ) reason              ||
|                                  | ( ) other / unsure       ||
|                                  | [optional short note]   ||
|                                  | [Examine the trade-off]  ||
|                                  +--------------------------+|
+ Back                                          Skip / Next > +
```

First render only contemporaneous knowledge, committed decision, one open question and 3–4 non-exclusive reasons (single selection + optional free text; “other” and “not sure” included; reason isn't verified historical motive). Player can skip; no correct-answer styling. Comparison button reveals after reason or skip, scrolls to new comparison section without shifting footer. A recorded actor's action is not automatically player intention. Compare actual stage outcomes with a modelled alternative only when the rules prove it was available at that moment and the immediate consequences are supported. Label explicitly “Modelled alternative”; distinguish conditional outcomes from actual outcomes. No automatic predictions about subsequent damage or ending. If not supported, show actual result and DB.UI.no_counterfactual. Use original record art only if truthful; for Outer O02, use simple crate and dashed chalk reference sketch without dimensional offset, arrows only for observed movement, no damage. Label “What you knew then”; 6 mm is support looseness, not crate displacement. In Inner I04, DEFAULT view: plain-language conclusion, original plan below reserve target, postponing spare-container cleaning meets reserve target, essential use unchanged, cleaning remains pending. Use two compact qualitative rows; no calculation, technical rates, or numerical chart in the default view. Optional “View record” may show 800 L measured / 216 L per day / 75 h 10 min forecast / 60 L deferrable cleaning / 120 L target and projections 63.5 L / 123.5 L, explicitly labelled illustrative projections. Never ask the player to calculate them. The normal plan is not a selectable feasible alternative in that fixture. Ask what mattered in confirming/reviewing the feasible plan, not why the player freely chose between two feasible plans. Show one plan confirmed and the other projection as unavailable; make the deferred work explicit. In prevention example S05 there is no invented adverse path: compare actual Day 25 freedom with the general rule of mandatory locking only, not a fake actual lock.

After reveal: two compact side-by-side panels if applicable; a short conceptual insight (`DB.<case>.insight`) separated from facts. On small desktop use stack. No giant modal containing all details. Optional `Show the modelled alternative` / `See the connection` toggles. No explanation before the player's reflection except the factual context needed to answer.

### 03 — How Decisions Connect

```
+ SYSTEMS VIEW                                        03 / 04 +
| One decision changes another.                               |
| +------------------ primary graph canvas ------------------+ |
| | [Evidence] -> [Decision] -> [Actual work outcome]         | |
| |       [Earlier work / constraint] ----^        |          | |
| |                                  [Later constraint]       | |
| +-----------------------------------------------------------+ |
| Legend     [select node / record]         short interpretation |
| Which connection was hardest to anticipate? [optional thought] |
+ Back                                                Next >  +
```

Use a real SVG relationship graph (not generated raster text). Nodes max 7, readable labels, short supporting phrase, with title/description. Solid edges = recorded rule-backed relations; dashed edges = conditional projection/modelled path, with explicit label; use no edge when merely chronological. Do not use Day 23 inspection as a cause of crate movement: the reference enables detection, unresolved support and authored conditions enable the physical event. In player-facing graph only show the observed event; if no report or discovery, omit hidden shift. Node click reveals source record or explanation, not a new gameplay action. In the Outer demo graph: authenticated reference + actual reported change → noon decision; actual work/assignment context → decision; decision → completed Hold 2 and open cooling stage; open cooling stage → Day 25 mandatory SC. In Inner demo: holding → actual elapsed time / actual transit → changed forecast → projected reserves → feasible confirmed wider margin → pending cleaning. The normal projection is dashed/unavailable, not actual depleted stock. Prevention graph: actual early completion → actual no lock → available future options; avoid claiming that early maintenance prevented a particular accident. Use fixture graph node IDs and semantic edges, localized strings. One concluding sentence, optional note, Next.

### 04 — Beyond the Ship

```
+ TRANSFER                                            04 / 04 +
| Beyond the ship                                             |
| + short workplace case on cream paper --------------------+ |
| | [scenario headline]                                       | |
| | [2–3 sentences, structurally similar to selected case]    | |
| +-----------------------------------------------------------+ |
| [one tailored open question]                                 |
| [optional short text area]                                    |
| What would you carry forward?                                 |
| [expand optional principles]                                 |
+ Back                          Copy reflection / Finish >   +
```

Map selected case to transfer type (specialist, wait, info) using the case catalog. Let the player attempt transfer before showing possible principles; principles are optional expandable suggestions, not a quiz or list of required learning outcomes. No generic “what did you learn?” essay prompt. No mandatory free text, no auto-scoring. Copy button copies self-reported answers and selected principles, not hidden telemetry, and shows actual success/failure. Use local in-memory mockup state only. Clicking Finish leads to closing state, no simulated Day 26. Back preserves input. Return to voyage review leaves game state unchanged (mockup may return to a simple neutral entry cover); no real navigation/deployment.

### Closing state

Full-width quiet dark shell, small logbook or photo strip, title `DB.UI.finish_title`, body and explicit prototype boundary. If fixture has photographs, show only the fixture's actual captured IDs (use labeled frame placeholders if no art). If none, skip the strip by default. No score, final arrival, gold medal or “mission complete.” Reflection copy optional. Optional Journal button in production concept only; mockup either shows a local record drawer or disables with explicit label — never pretend to open live game.

## 4. Three demo scenarios (not actual playtest data)

A. Outer Pelagic C3 → Day24 1B REASSIGN → Day25 LOCKED_SINGLE SC. Day23 Sam inspects and establishes authentic reference, Marek on routine duties and player declines late dispatch, SC S0. Day24 Marek assigned SC, Sam SWELL with legitimate passage near H2, report received 10:30, noon decision REASSIGN, filter signed 14:00, Hold 2 tool-secured at 17:30, SC cooling open. Day25 locked to SC. This is a less common but reachable illustrative branch, not typical playtest behavior. Do not claim Day23 Marek had completed SC on this path. No numerical crate offset. No final cargo damage.

B. Inner C_RECOVER_NEXT_DAY + freshwater. Actual H0 holding overnight, Day25 07:30 review, E0 07:40, X0 08:10, actual W0 08:55. No retrospective Day24 Cape Wren photo. Use V1.4 author defaults 800 L measured D25 16:00, 216 L/day, 60 L eligible pending batch, forecast 75 h 10 min, target 120 L. Normal projection = 63.5 L; deferred = 123.5 L. In this illustrative configuration only the wider-margin plan is feasible; confirmation leaves a cleaning obligation, not a real stock debit. These values are fictional configuration defaults, not final team sign-off. The fixture assumes verification and confirmation were actually performed; don't show projections or plan outcomes for missing-input histories. No claim delay was voluntary when immediate passage unavailable. No Day26 penalty booked.

C. Outer preventive C4-style history: Day23 Sam H2, Marek completes SC, keep plan, Day24 Marek tool-secures H2, Day25 FREE. No fabricated shift or accident. Focus S05, related S02/S03 only if actual eligible facts exist; graph emphasizes options retained. The absence of a dramatic event is not a failure of the learning design.

Mockup must make all three selectable, including on all four screens in both languages. Switch history resets the sample reflection (with confirmation if text entered, or maintain separate per-fixture drafts; choose latter for simplicity). Label demo histories as illustrative outside the player shell. Do not present fixture values as current real voyage state. Allow coherent back/next with same fixture. Do not implement 16 full interactive scenarios in V0: render 3 end-to-end histories; the remaining catalog is copy/logic for future dynamic implementation.

## 5. Future V1 rules (design specification, not V0 implementation)

Read immutable retained voyage history. Select eligibility from actual authoritative state/transactions plus recorded evidence at the relevant timestamp. Prefer one high-value primary case and one linked relation; deterministic prioritization: direct decision and known evidence, meaningful operational consequences, multi-system linkage, then temporal distinctness; break ties by stable case ID, do not score the player. If no eligible case, show a small factual timeline and transfer prompt, no fabricated explanation. O02 only actual legitimate 1B, no quota gate; O03 only actual delayed discovery; O01 only genuine reference used. S05 only both actual Cores closed and FREE. I01–I06 only actual facts and legal options, no backdated local radio update or Day24 photo. No unsupported arrival window on outer (DEC-02 gated) or Northern Star D24 report (DEC-05 gated), COAST-01 off, no invented Recovery. Per-scope deck record logic and optional sixth task follow Dec8 amendment. Never use future Day26 handoff loss as actual Day25 penalty. Distinguish actual committed choice vs observed attempt vs rolled-back branch. Preserve source/actor/time/validity and known-vs-opened distinction; receipt through dialogue is possible without opening card. Record-derived history missing → unknown, not zero/false. Counterfactuals only model immediate supported outcomes with identical prior state and legal options; no inferred final cargo damage or ability scores. If future formal research needs reflection collection, specify separate opt-in/phase and analysis contract first. V0 no new telemetry or persistence.

## 6. QA and handoff

Deliver runnable standalone artifact + its source (HTML/CSS/JS), localization data, three fixtures, 12 desktop screenshots (3 histories × 4 screens, EN) plus at least four Chinese screens covering longest text and graph. Verify 1366×768/1440×900/1920×1080, no clipped text or inaccessible footer, no unresolved tokens, no overlapping arrows/labels, reasonable keyboard flow, back/next, expandable evidence, reason skip, preserve draft on back, separate fixture drafts, copy and finish. Test that inner one-feasible plan is never displayed as two valid choices, prevention never claims an event, no raw ID leaks, no default scoring. Do not claim real desktop or audio acceptance unless actually performed. Report exact files, screenshot evidence, remaining placeholders and any deviations. No repo push, merge, deployment or game implementation requested by this mockup brief.

## 7. Source and precedence

Inspected original `Northlight_Inner_V1_4_ClaudeCode_Handoff(1).zip`: `DECISIONS_CN.md`, `Northlight_SherrardSound_D24_D25_Integration_Contract.md` §§3–6A, EN script, bundled Outer `Northlight_V3_3_Integration_Contract.md` §§1–5, `Northlight_D24_D25_Reachability_Matrix_Step3.md`, `Northlight_Professor_Difficulty_And_Sam_Case_V3_3.md`. December 1 quota removal and December 8 per-scope ledger/visibility decisions supersede conflicting older language. Source packet establishes design, not remote implementation verification. All DB.* strings are new proposed editorial copy; no existing game strings are silently replaced. This brief supplies visual descriptions instead of generated final images so Claude can create an editable, working mockup and reuse existing art.

## 8. V1.1 accessibility and editorial precedence (overrides conflicting earlier presentation wording)

- Target audience: undergraduate business students with no maritime background. Simplify the domain, preserve decision complexity. Technical work is performed by the crew/simulation. The debrief teaches managerial implications, not calculation or navigation.
- In I04 the default view is qualitative: original plan below target; revised plan meets target by postponing spare-container cleaning; essential uses unchanged; deferred work remains. Quantitative evidence only inside optional records. Both are estimates, not arrival measurements. The infeasible original plan is NOT a legal alternative or selectable action. Use the existing fixture, not new outcomes. In the systems view show schedule → resource demand → plan review → deferred work. Distinguish the actual confirmation from projections; don't make deferral an independent action if only one plan is viable.
- I03: do not teach forecast arithmetic or double-counting as a mandatory learning point. The simulation retains its technical invariants; player-facing interpretation is about revisiting connected plans.
- I01/I02: when transit was prohibited, show “Required by conditions at the time,” not “Your chosen option.” Ask what information would warrant reassessment; never imply permission to sail against conditions.
- O03: a prior unobserved event is not a risk-management error by default. Include keeping the original plan as a legitimate reflection response, not a mandatory extra check.
- Preserve the distinctions among unfinished work, confirmed exposure and actual damage. Use crew/task descriptions already introduced in gameplay. Do not expose H0/E0/X0/W0, internal stage codes or schema IDs in the player interface; retain them in data.
- The Chinese title 航迹与回望 is a proposed editorial choice. Preserve existing production terminology (2号货舱 / 海底门 / 船长日志 unless actual game UI uses a different established label). No global renaming.
- Use the revised JSON as sole localized copy source. Do not use the original V0 text or independently rewrite the approved facts. Do not show “modelled alternative” for the infeasible water plan; present it only as an explanatory comparison, clearly unavailable.
- Reflection first, insight second; optional and skippable. The three example histories remain illustrative, not independently replayed runs.
