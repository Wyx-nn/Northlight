# Outer Pelagic content generator

`content/route-outer.js` and `content/route-outer.zh.js` are built from the V3.3 bilingual string catalogue
(`Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json`, not kept in this repository) and the two templates here.

```sh
python tools/route-outer/gen_outer.py <catalogue.json> . tools/route-outer/route-outer.en.tpl tools/route-outer/route-outer.zh.tpl
```

- Scenes and their flow are written by hand in the templates. Dialogues and `prompts` are generated: which string id,
  under which `state:` condition, is listed in `gen_outer.py` (`DLG`, `PROMPTS`).
- The generator applies the approved corrections (2026-11-24): the game's names, "grey", typographic quotation marks,
  stage directions and developer codes left out. Two prompts are placeholder wording that is not in the catalogue
  (`outer_d24_res_eta_logged`, `outer_d24_res_swell_done`).
- After generating, run `python tests/run.py day24_loop route_boundaries`.
