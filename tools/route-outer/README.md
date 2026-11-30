# Outer Pelagic content generator

`content/route-outer.js` and `content/route-outer.zh.js` are built from the V3.3 bilingual string catalogue
(`Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json`, not kept in this repository) and the two templates here.

```sh
python tools/route-outer/gen_outer.py <catalogue.json> . tools/route-outer/route-outer.en.tpl tools/route-outer/route-outer.zh.tpl
```

- Scenes and their flow are written by hand in the templates. Dialogues, `prompts` and `notes` are generated: which
  string id, under which `state:` condition, is listed in `gen_outer.py` (`DLG`, `PROMPTS`, `NOTES`). A dialogue entry is
  a line (`L`), a line said by whoever holds the radio (`LR`: one string, once per operator) or a choice (`CH` / `OPT`,
  which may nest); an option's `do` is the action that commits the player's answer.
- The generator applies the approved corrections (2026-11-24): the game's names, "grey", typographic quotation marks,
  stage directions and developer codes left out. Chinese lines by the Captain and by Northlight Ops carry `as`.
- After generating, run `python tests/run.py day24_loop day24_dynamic route_boundaries`.

## Wording that is NOT in the catalogue (provisional, for the final text review)

| id | where | why |
| --- | --- | --- |
| `outer_d24_res_eta_logged` | result card of a finished reconciliation (Days 24 and 25) | NL_D24_08_035 / NL_D25_06_008 need an approved arrival window (DEC-02) |
| `outer_d24_res_swell_done` | result card of the swell watch | the catalogue has spoken lines only |
| Day 25 end card (`outer_d25_log` in the templates) | end of this build | a build boundary, not story |
| the `placeholder: true` line in `outer_d25_04_call` (two speakers, one text) | a TENTATIVE request when the run was reconciled before today | NL_D25_04_038–043 cover "with a window", "started this morning" and "not reconciled"; none is true for "reconciled, no approved window" |
| headings of the two records in `NOTES`, their section labels in Chinese, `outer_d24_rec_sam_note`, `outer_d25_rec_delayed` | record cards and their links | the catalogue gives the card bodies (NL_D24_05_006–008, NL_D25_06_011) and English section names only |
| `EV_D23_H2_CRATE_REFERENCE` card text and title (`content/day23.js`, `.zh.js`; not generated here) | Sam's Day 23 chalk reference | the catalogue has his spoken line only |

Taken from inside a catalogue string rather than written: `outer_d24_res_sc_stage1` (the red-ink line in NL_D24_07_001),
`outer_d25_res_h2_done` (NL_D24_UI_CORE_001 without its Day 25 clause).
