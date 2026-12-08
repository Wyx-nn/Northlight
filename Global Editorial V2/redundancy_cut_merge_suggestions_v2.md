# Northlight — 建议删除、合并或缩短的冗余文案清单（REDUNDANCY_CUT_MERGE_SUGGESTIONS_V2）

> **遵循编辑权限**：本清单**仅提出删减、合并或缩短建议**，所有相关字符串在 `bilingual_editorial_catalog_v2.json` 中均已完整保留，未擅自删除任何 ID 或剧情节点。

| 编号 | 涉及 String ID / 范围 | 所属模块 | 冗余现象 | 建议处理方式 |
|---|---|---|---|---|
| **RED-01** | `prompts.inner_jr_res_24_o1_done` 至 `prompts.inner_jr_res_25_o4_done`（共 8 条）+ `prompts.inner_res_op_done` | INNER | 9 条文案完全相同（`"Completed — full scope finished."`），重复定义 9 次。 | 建议代码层合并为单一共享键 `prompts.inner_res_op_done`（或在后续版本按具体运营任务写差异化一句结果）。 |
| **RED-02** | `prompts.inner_res_deck_done` / `inner_jr_res_deck_tidy_resolved`、`inner_res_shore_done` / `inner_jr_res_shoreline_vis_done` 等 6 对 | INNER | 结算结果页与 Journal 摘要页各存一份逐字相同的字符串。 | 若两端文案无需区分，建议在 UI 层共用同一组 Key，减少双份维护成本。 |
| **RED-03** | `DB.UI.p1_intro`–`p4_intro` 与各页主问题并行展示时 | DEBRIEF | 部分 Debrief 页面同时展示副标题、页眉导语、情境说明与核心问题四层文字，学生阅读负担偏高。 | 建议 UI 布局中将 `p2_intro` / `p3_intro` 设为轻量灰字副标或首次显示后折叠，保持每屏仅突出一个核心问题。 |
| **RED-04** | `DB.UI.transfer_prompt_specialist` / `transfer_prompt_info` | DEBRIEF | 虽然 V2 已收紧句式，但仍保留两个关联子问（“什么证据让你中断 + 留下什么未解” / “怎样核对 + 避免作何承诺”）。 | 若课堂测试发现商科学生回答偏散，建议后续版本砍掉后半子问，仅保留单一主问题。 |
| **RED-05** | `notes.inner_d24_jonas_note.text` | INNER | 直接把 `inner_d24_02_jonas#0` 与 `#2` 两句完整对白原样拼进证据卡正文，与刚读过的晨会对白高度重复。 | 建议后续改为 2 行精炼值班摘要（例如“转弯后前方岬角遮挡远坡视野；主机整夜平稳；岬角后方雾况未确认”），避免玩家在手记里重读一遍对话。 |
| **RED-06** | `scenes.outer_d24_walk_mess.hotspots.outer_wall_d24` / `d25` / `eve` 等多处 `Photo wall` | OUTER / INNER / SHARED | 同一静态标签 `"Photo wall" / "照片墙"` 在 8 个不同 ID 下重复定义。 | 建议引擎层复用单一全局 UI 键 `ui.photo_wall`（本轮 JSON 中均原样保留）。 |
