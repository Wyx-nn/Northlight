# Assets — implementation mapping, no blockers for first playable build

Resolve actual filenames in repo first; do not invent asset paths. Keep the Outer art and existing UI unchanged. New inner scene assets have stable logical keys, not promised files. If absent render existing ship background with a bilingual location label and neutral placeholder card, never an unrelated Outer photo. For photo wall render placeholder print with actual caption and captured photo ID. Generated final artwork is a separate polish step.

| Key | Scene | Expected visual/audio | Fallback |
|---|---|---|---|
| SS_BRIDGE_SHORE | D24-00/02 | Bridge, close spruce slopes, condensation | existing bridge + Inner Reach label |
| SS_SHORE_CABIN | D24-03 | pale roofs beyond headland, no tiny readable details | existing foredeck + shore silhouette/card |
| SS_SKETCH | D24-03 | Claire pencil sketch of hillside, existing portrait | existing sketchbook prop |
| SS_GULL_MAP | D24-07/D25-01 | H0→E0→X0→W0 paper schematic, actual location marker | `gull_schematic.svg` supplied |
| SS_CAPE_WREN | D24-09 | distant tower against rock slope, view available after W0 | neutral lighthouse print labeled Cape Wren |
| SS_CHANNEL_MIST | D25-02 | local mist and rock silhouettes | neutral mist print labeled Sherrard Sound |
| SS_OLD_PARTS | D25-02 | old parts box, worn metal | existing toolbox prop |
| SS_WATER_SHEET | D25-05 | paper gauge/usage/route table, measured vs projected | existing journal evidence card |
| SS_RADIO_LOG | D25-05 | two timestamped messages and gazetteer alias | existing radio log UI |
| SHARED_TAPE / THERMOS / CAMERA / MESS / BRIDGE_NIGHT | shared | existing props/portraits/ambience | existing ship scene |

No new music required. Reuse existing ambient sea/engine/bridge sounds, shared shutter/develop effect. Do not play outer-specific sunset music or scenery unless context matches. Optional future original art can replace stable keys without changing state.
