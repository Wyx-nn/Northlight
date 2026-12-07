> **V1.4 ACTIVE OVERRIDE:** Historical checklist retained for regression coverage. Current implementation rules/config and QA_REPORT.md override all older gate, timing, alternative-route and solar-cutoff assumptions. GULL-01/WATER-01 enabled; COAST-01/DEC-05 off. Use current reference_engine/test_reference_engine/validate_package scripts. Do not run obsolete filenames in older paragraphs. No live tests yet.

# Northlight: The Final Passage — Sherrard Sound Day 24–25 QA & Developer Test Checklist (Inner Route V1.2)

> **Version**: `Inner Route V1.2`  
> **Honesty & Scope Notice**: Strictly distinguishes **(A) `STATIC`** (executed via `Northlight_SherrardSound_V1_1_Static_QA.py` with full audit output), **(B) `STATE_UNIT`** (pending real repository selector/engine integration), and **(C) `E2E_LIVE`** (pending live game build). No live game runtime or E2E test was executed in this session.

---

## 1. Complete 36-Case QA Test Matrix (30 Original Cases + 6 V1.1 Patch Regression Cases)

| # | Test Scenario | Layer(s) | Preconditions & Inputs | Expected Pass Criteria |
|---|---|---|---|---|
| **01** | Day 23 Marek Sea-chest + Sam Hold 2 inspect (Common Novice Route) | `STATE_UNIT`, `E2E_LIVE` | `c23Sc.resolved=true`, `c23H2='INSPECTED_UNRESOLVED'`, D24 Marek `24-C1`, Sam `24-C3`, Claire `24-D1`, Captain `24-O*` | Day 24 briefing shows `NL_SS_D24_02_006` + `NL_D24_02_007`; **at `SS-D24-06`, Marek signs off Hold 2 alone via `NL_SS_D24_06_047`–`048` WITHOUT teleporting Sam into Hold 2 (P0-3)**. |
| **02** | Day 24 Marek completes Hold 2 (with Sam genuinely present) | `STATE_UNIT`, `E2E_LIVE` | `day24Hold2Team=['MAREK','SAM']` or `samLawfulPostShiftVisit=true` | Plays `NL_D24_08_001`–`002`, `NL_SS_D24_06_001`, `NL_D24_08_004`–`006`; interior remains `UNKNOWN`; `EV_D23_H2_CRATE_REFERENCE` preserved. |
| **03** | Day 25 both inherited repairs completed | `STATE_UNIT`, `E2E_LIVE` | `c23H2.resolved && c23Sc.resolved` on D25 entry | `marekLockState='FREE'`; Marek hot tea (`NL_D25_02_004`); Jonas specific tea callback only if known; otherwise new neutral line. |
| **04** | Day 25 single Core mandatory lock | `STATE_UNIT`, `E2E_LIVE` | Exactly 1 inherited Core unresolved | `LOCKED_SINGLE` (`NL_D25_03_001`); Mess hides Marek, shows empty thermos (`NL_D25_02_005`); `SS-D25-04` shows in-progress before sign-off. |
| **05** | Day 25 dual Core due & Captain choice | `STATE_UNIT`, `E2E_LIVE` | Both `HOLD2` & `SEA_CHEST` unresolved | `LOCKED_DUAL_CHOOSE` (`NL_D25_03_002`–`004`); unchosen Core logs `NL_D25_06_007` into `overdueQueue[]` for Day 26; H2 done + SC open plays verbatim Gemini B2 (`NL_D25_06_009`). |
| **06** | Sea-chest NOT_STARTED vs. S1 DONE (D23 vs. D24) | `STATIC`, `STATE_UNIT`, `E2E_LIVE` | Compare `S1=false`, `S1=true (D23)`, `S1=true (D24)` | `S1=false` never claims prior filter work (`NL_SS_D24_05_022`/`013`); D25 S1 from D23 uses `NL_SS_D25_05_029` (not "昨天" `NL_D25_06_004`). |
| **07** | Deck tidying (`24-C3`) partial & carry-forward | `STATE_UNIT`, `E2E_LIVE` | `deckSettlement='PARTIAL'` on D24 | Plays `NL_SS_D24_06_012`; preserves completed zone & `dueDay=26`; `25-C3` appears on D25; Sam/Marek closure sets `deckAccessState='OPTIMIZED_REACH'`. |
| **08** | Shoreline task (`24-D1`) crew outcomes | `STATIC`, `STATE_UNIT`, `E2E_LIVE` | Run `24-D1` with Claire / Captain / Sam / Marek | Claire sets `clarityLevel='POSITION_TIME_FOG_SPLIT'` unlocking `NL_SS_D24_07_002` in Gull Cut; others unlock `NL_SS_D24_07_023`; no Optimal/Suboptimal UI badges. |
| **09** | Freshwater task (`25-C4`) 6-state & crew outcomes (P0-5) | `STATIC`, `STATE_UNIT`, `E2E_LIVE` | Test all 6 states (`UNASSIGNED`, `DATA_INSUFFICIENT`, `VERIFIED_NO_FEASIBLE_PLAN`, `SINGLE_PLAN`, `TWO_PLANS`, `RESOLVED`) × 4 crew | Data-insufficient (`022`) never closes Core; Single-plan (`031`–`032`) & Two-plan (`012`/`017`) close Core ONLY after confirmation; Claire draft revision closes Core with zero B loss. |
| **10** | Coastal Radio (`25-D1`) dual-optimal outcomes | `STATIC`, `STATE_UNIT`, `E2E_LIVE` | Run `25-D1` with Sam / Claire / Marek / Captain | Sam & Claire produce distinct `radioInsightFlags[]`; Marek/Captain distinct; zero B loss. |
| **11** | Daily Task unassigned (`24-D1` / `25-D1`) | `STATE_UNIT`, `E2E_LIVE` | Leave unassigned | Plays `NL_SS_D24_06_018` / `NL_SS_D25_05_028`; mandatory nav warnings still received; zero B loss. |
| **12** | Valid vs. invalid Operational candidates (`O1`–`O4`) | `STATE_UNIT`, `E2E_LIVE` | Completed scope, unmet prereq, `< 2` free crew | Completed scope never regenerates; `25-O2` suppressed if `ledgerSynced=true`; `< 2` free crew suppresses random operational tasks. |
| **13** | Gull Cut lawful Proceed (`TRANSITED_MAIN`) | `STATE_UNIT`, `E2E_LIVE` | `legalToProceed=true`, choose Option 1 | Plays `NL_SS_D24_07_008`–`010`; `gullCutTransited=true`; no recklessness penalty. |
| **14** | Gull Cut Wait yields new info (`WAITED_NEW_INFO`) | `STATE_UNIT`, `E2E_LIVE` | Choose Wait, `waitYieldedNewInfo=true` | Advances `currentShipTimeMin += waitStepMinutes`; recomputes `legalToProceed` & `hasKnownLegalAlternative`; plays `NL_SS_D24_07_012`. |
| **15** | Gull Cut Wait yields no decisive change (`WAITED_NO_NEW_INFO`) | `STATE_UNIT`, `E2E_LIVE` | Choose Wait, `waitYieldedNewInfo=false` | Advances real time; no fake evidence; recomputes options cleanly. |
| **16** | Gull Cut no lawful local alternative | `STATE_UNIT`, `E2E_LIVE` | `hasKnownLegalAlternative=false` | Option 3 (`007`) hidden; never switches to `OUTER_PELAGIC`. |
| **17** | Photograph Shore Cabin (`SS-D24-03`) | `STATE_UNIT`, `E2E_LIVE` | `sharedFilmRemaining > 0` | Film `-1`; mounts on Mess wall (`NL_SS_D24_03_014` — zero fulmar reference!); 1-time idempotent. |
| **18** | Photograph Cape Wren (`SS-D24-09`) | `STATE_UNIT`, `E2E_LIVE` | `capeWrenPhotoWindowOpenD24=true`, `sharedFilmRemaining > 0` | Film `-1`; Sam `NL_SS_D24_09_005` (if present); mounts on Mess wall. |
| **19** | Skip photography | `STATE_UNIT`, `E2E_LIVE` | Skip at both spots | Film unchanged; zero B loss; uncaptured prints never shown on wall. |
| **20** | Shared film depleted (`0`) | `STATE_UNIT`, `E2E_LIVE` | `sharedFilmRemaining = 0` | Disabled button (`NL_D24_03_006`); scenery viewable; zero B loss. |
| **21** | Day 25 Photo Wall accurate recall | `STATE_UNIT`, `E2E_LIVE` | Cape Wren vs. Shore Cabin vs. None | Only actual captured photos trigger callbacks; `samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24` gates Cape Wren evening lines. |
| **22** | Location-conflict guard for busy crew | `STATE_UNIT`, `E2E_LIVE` | Locked Marek (`SS-D25-02`); busy Sam/Claire/Marek (`SS-D24-09`) | Busy crew omitted from conflicting hotspots; empty thermos shown for locked Marek. |
| **23** | Valid Pending Incident & Recovery (`R1` / `R2`) | `STATE_UNIT`, `E2E_LIVE` | Open incident in `pendingIncidents[]` | Dynamic `recoveryExecutor` (Captain, Claire, Marek, or Sam); restores exact B loss once; closes incident. |
| **24** | No Pending Incident → zero Recovery | `STATE_UNIT`, `E2E_LIVE` | `pendingIncidents = []` | Zero Recovery cards generated; zero fabricated disputes. |
| **25** | Same incident cannot be double-recovered | `STATE_UNIT`, `E2E_LIVE` | Incident `RESOLVED` | Never reappears as `R1` or `R2`. |
| **26** | Save/Load idempotency | `STATE_UNIT`, `E2E_LIVE` | Save/reload around dispatch, photos, Gull Cut wait, settlement, Recovery | Zero duplicate stage settlement, film deduction, photo mount, or B restoration. |
| **27** | CN ↔ EN toggle causes zero state mutation | `STATIC`, `E2E_LIVE` | Toggle locale mid-scene | Zero state change; 100% ID & placeholder parity. |
| **28** | Day 25 clean handoff to Day 26 | `STATE_UNIT`, `E2E_LIVE` | Complete `SS-D25-08` | Persists all Cores, `overdueQueue[]`, Gull Cut, deck/water/radio states, Recovery ledger, photos. |
| **29** | Shared rules identical across Outer & Inner | `STATIC`, `STATE_UNIT` | Compare shared selectors & A2/B2 EN | Identical semantics & verbatim `NL_D25_06_002`/`009`. |
| **30** | Outer-exclusive events never appear in Inner | `STATIC`, `STATE_UNIT`, `E2E_LIVE` | Full `SHERRARD_SOUND` run | Zero `D24-05/06/07`, `O24-ETA`, `D24-SWELL`, `O25-RECV`, `EV_D25_H2_DELAYED_OBSERVATION`. |
| **31** | **V1.1 P0-1**: Bilingual JSON full integrity | `STATIC` | Run `Northlight_SherrardSound_V1_1_Static_QA.py` | 0 empty strings, 0 speaker misclassifications, 0 leaked Markdown/IDs/dev notes, 100% source parity. |
| **32** | **V1.1 P0-4**: Gull Cut wait cutoff & Branch D fallback | `STATE_UNIT`, `E2E_LIVE` | Wait until `waitCount >= maxWaitCycles` or `cutoffTimeMin` with `legalToProceed=false && hasKnownLegalAlternative=false` | Enters `HELD_OVERNIGHT_OR_DELAYED` (`NL_SS_D24_07_020`–`021`); zero infinite loop, zero dead end, zero time regression. |
| **33** | **V1.1 P0-4**: Gull Cut not transited / dusk missed cascade | `STATE_UNIT`, `E2E_LIVE` | `capeWrenPhotoWindowOpenD24=false` or `gullCutTransited=false` | `SS-D24-09` skips Cape Wren (012 if still holding, 013 if transited); `SS-D24-10` uses `NL_SS_D24_10_002`; `SS-D25-01` uses `NL_SS_D25_01_005` (never claims Gull Cut astern). |
| **34** | **V1.1 P0-6**: Marek Day 25 unsigned work evening echo | `STATE_UNIT`, `E2E_LIVE` | `marekDay25TaskResolved=false` at `SS-D25-07` | Marek speaks `NL_SS_D25_07_010` ("progress in log, unsigned stays open"), NEVER "Today's job is done." |
| **35** | **V1.1 P1-8**: Non-Captain Recovery & busy co-participant | `STATE_UNIT`, `E2E_LIVE` | `eligibleExecutors=['CLAIRE']`; `coParticipantAvailableAtWindow=false` | Claire leads `R1`/`R2` cleanly; when co-participant is busy in conflicting work, `R2` defers without expiry or forced pull-off. |
| **36** | **V1.1 Gate Safety**: Default-disabled `COAST-01` & `DEC-05` + blocked unconfigured `GULL-01`/`WATER-01` | `STATIC`, `STATE_UNIT` | Active V1.4 config | `SS-D24-01` and `SS-D24-05` 13:15 skipped by default; configured `GULL-01`/`WATER-01` enabled with valid data; no raw placeholders. |

## V1.2 additional acceptance cases (pending real repo)
| Case | Expected |
|---|---|
| No legal options at initial cutoff | Hold fallback is present, no clock reversal |
| Wait would cross cutoff | Wait unavailable; lawful main passage or hold |
| Wait gives new evidence yet still blocked | Re-evaluate options, continue lawful wait or hold |
| Main transit and no alternative | Actual positive durations committed, route unchanged |
| Passed cut but not reached waypoint | No photograph; actual position retained |
| Passed cut and missed dusk | 013, never 012; D25 no false hold |
| Still held at D25 morning, conditions blocked | 005+006+009, no 010, no automatic travel; D25 night held |
| D25 lawful transit within morning window | Actual time and position update before 010; no D24 photo retrospectively |
| D25 morning transit would overlap dispatch | Hide option, preserve hold and task windows |
| Water verified with no feasible plan | 033, no closure, missing gap retained |
| Water essential use below reserve | No arbitrary rationing; no false feasible option |
| R2 executor is party / third party / unavailable | Distinct participants, correct branch, no double recovery |
| R1 no documented counterpart | Defer or approved incident-specific path; no invented person |
| Photo wall no prints / actual prints | Correct real state, no conditional text |
| Sam in other task / absent from mess | No teleport; no film dialogue |
| Stage completed on save/load | No repeated work/time/film/B commits |
| Both routes and both locales | Outer unchanged, CN/EN identical state transitions |

The supplied reference model tests are not replacements for these repository tests. Prior V1.1 pass claims are historical, not V1.2 results. Run `python validate_package.py` for local structural checks and `python test_reference_engine.py` for independent reference logic cases.


## V1.3 candidate regression additions

- H0 direct/wait twice/overnight, actual E0/X0/W0 timestamps; no alternative or solar deadline.
- A/B/C-RECOVER/C-PERSIST, late arrival, unavailable view, hold across day boundary.
- A default and B/C explicit scenario selection; critical segment pauses work preserving actual stages.
- Water one-off batch pending/completed/ineligible/outside horizon; 0/1/2 plans, no confirmation, no duplicate debit, new measurement, review flags.
- Actual local radio reception before settlement and alias provenance; no premature update.
- Old parts optional interaction, original shared stories/film and A2/B2 unchanged.
