# Day 25 Debrief text

`content/debrief.js` and `content/debrief.zh.js` are GENERATED from the two sources here:

- `sources/debrief_strings_v1_2.json` — the reconciled Debrief V1.2 catalogue (V1.1 baseline; Gemini V2 style where V1.1
  made no targeted change; 7 corrections; 68 strings added for the V0.2 design). Each entry keeps its `basis`.
- `sources/debrief_production_strings.json` — `DB.P.*`, the strings added when the Debrief was connected to the real
  voyage (timeline moments, case wording filled from the records, record lines, graph links).

```sh
python3 tools/debrief/gen_debrief.py           # write both files
python3 tools/debrief/gen_debrief.py --check   # exit 1 if a generated file differs
```

Text only. Which case is shown and every value in `{{…}}` come from the Campaign State, chosen in `src/ui/debrief.js`.
To apply the final bilingual review, replace the `en` / `zh` values in the sources (ids and `{{placeholders}}` stay) and
run the generator. All of this copy is provisional until that review.
