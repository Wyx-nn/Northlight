# V1.4 local QA report — 2026-12-07

Scope: current generated package and independently executable reference state model, not the real game repository. Outer shared catalog byte-identical to archived V3.3. No repository access, real build or end-to-end gameplay test claimed.

## Actual executed tests

| Command | Result | Scope |
|---|---|---|
| `python test_reference_engine.py` | 25/25 PASS | navigation state, waiting, hold/recover, guards, serialized idempotency, water projections/confirmation/debit/review, mandatory, board, overdue and radio |
| `python validate_package.py` | 11/11 PASS | 288 inner strings, 108 shared IDs, no empty strings, placeholder parity, canonical 19 scenes and ID coverage, modified text parity, config facts, original catalog bytes, asset schematic |

The original Outer V3.3 selector tests are included separately. Their historical reports are not current live tests. Inherited content is not exhaustively retranslated or every semantic branch independently executed. The reference engine intentionally covers new high-risk decisions rather than simulating the full existing game.

## Key path expectations

| Path | X0 actual | W0 (if D24) | D25 16:00 remaining forecast | Projected normal / defer (L) |
|---|---|---|---|---|
| A no wait | D24 17:00 | 17:45 | 60h | 200 / 260 |
| A one wait | D24 17:20 | 18:05 | 60h20m | 197 / 257 |
| A two waits / B | D24 17:40 | 18:25 | 60h40m | 194 / 254 |
| A overnight / C recover | D25 08:10 | no D24 photo | 75h10m | 63.5 / 123.5 |
| C persist | not transited | none | unknown | no verified plan |

Values use same-time 800L verified measurement, 216L/day continuous use, 60L pending batch and 120L reserve. No actual stock debit upon plan confirmation. C recover has only WIDER feasible. Repeated photo/wait/clean commands in model return unchanged state. D26 loss handoff created once; not applied as D25 time deduction.

## Real repository acceptance (Claude Code must execute)

- Inspect branch/SHA, current schema and actual stage eligibility. Run existing tests before modifications. Validate migration of historical saves, especially no synthetic Day23 Sam provenance.
- Real E2E: common novice entry, both alternative mandatory states, independent task settlement, all 4 authored Gull variants, wait edges and reloaded choices, safe-work guards, actual presence, shore report actor variants, radio evidence timestamps, all water states and batch conditions, both locales, camera and film, real incident Recovery, D26 payload, route isolation and Outer regression. Use actual app/harness, not text ID counts alone.
- For default A, all intended non-optional D24–25 main scenes reachable; for C persist, D25 tasks and D26 handoff still reachable with H0 state, no stuck navigation loop. No raw placeholders, hidden dev notes, or unrelated image if missing asset.
- Preserve current user repo changes, no forced migration reset or arbitrary new B penalties. Report actual tests and defects.

## Scope decisions / remaining engineering work

New inner defaults are implementation choices, not team approval. No outstanding inner parameter question blocks implementing the baseline. Final artwork may use explicit placeholders. Outer V3.3 separate unresolved data gates remain intact. D26–28 full gameplay/story is outside this package; specified loss/cleaning obligations are handed off only. Live repository mapping, actual tests and optional art polish remain. See DECISIONS_CN.md.
