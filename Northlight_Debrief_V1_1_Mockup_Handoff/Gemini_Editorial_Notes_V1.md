# Northlight · Day 25 Debrief 双语润色说明与教学设计审核备忘

**审核范围**：`debrief_strings_v0.json` 全部 **317 条**双语文案与 **16 个**决策复盘案例（`S01`–`S05`、`O01`–`O05`、`I01`–`I06`）。  
**坚守边界**：未修改任何 ID、触发条件 `when`、`cases` 结构、`source_basis`、metadata、`{{placeholder}}`、事实、时间或数值；仅润色 `en` / `zh` 文本并单独列出实质性修改说明与设计观察。

---

## 1. 整体润色方向与风格校准

1. **英文去“讲义腔 / AI 腔”**：将原稿偏学术化、冗长的句式（如 *"Look back at what shaped your voyage. Think ahead to what you might do differently."*、*"Prioritizing a task does not eliminate the other need."*、*"The benefit of early action may be a wider set of future choices"*）收紧为贴近英语商科课堂与航海叙事的利落表达，压缩字数密度、去掉重复解释。
2. **中文去“翻译腔”**：保留克制、沉稳的航海手记质感，把“一个专家，多项需求”“工作完成了，记录也完成了吗？”等直译句改写为自然原生中文（如“人手只有一个，活却不止一件”“东西收好了，账对上了吗？”），同时保持 `Hold 2 / 2号货舱`、`Sea-chest / 海底门`、`Marek`、`Claire`、`Sam`、`Northlight`、`Gull Cut`、`Cape Wren` 等术语 100% 一致。
3. **单屏单核心问题（降低阅读负担）**：将三个迁移提示（`DB.UI.transfer_prompt_specialist` / `wait` / `info`）由两句并列问句收拢为更紧凑的单核心问题结构，减少商科学生在反思页的认知切分。
4. **严格守住五条知识与状态边界**：
   - 当时掌握 vs. 后来得知（`DB.UI.then` / `later_known`、`O03`）
   - 实际结果 vs. 模型备选路径（`DB.UI.alternative_note`、`O02`）
   - 观测、估计与未知（`O01`、`O04`、`I01`、`I04`）
   - 工作完成、任务关闭与实际风险消除（`I04`、`I05`）
   - 阶段性航程状态 vs. 最终任务结果（`DB.UI.scope`、`DB.UI.finish_body`）

---

## 2. 实质性语义微调清单（未改变原规则）

| String ID | 原文要点 | 润色后微调与原因 |
|---|---|---|
| `DB.UI.title` | 中文“决策留下的航迹” | 改为“航迹与回望”，更贴合 1998 年航海日志的克制语感，避免偏工具化标题。 |
| `DB.S05.title` | EN `"The value of finishing early"` / ZH “提前完成的价值” | 改为 `"What finishing early opened up"` / “提前收尾留出的余地”，保留预防风险案例本意，同时弱化“提前修＝绝对正确”的价值暗示。 |
| `DB.I02.question` | EN `"What would make you review the decision to wait?"` | 改为 `"What would make you reconsider continuing to hold?"` / “什么变化会让你重新评估还要不要继续等？”，以同时兼容自愿等待与被迫待航（`DB.I02.forced`）两种情境。 |
| `DB.UI.transfer_prompt_wait` | 原为两个独立问句（等待/推进/改计划 + 什么新信息触发复核） | 收束为单一核心决策问句（`"What would tip your call between waiting, moving ahead, or revising the resource plan?"`），落实“每页只问一个核心问题”；若教学设计需要保留“触发复核”子问，可恢复为二选一或小字副提示。 |
| `DB.UI.node_*` | 节点标签偏长（如 `"Early maintenance completion"`） | 精简为适合因果图节点渲染的 2–3 词短标签（如 `"Early sign-off"` / “提前完工”），不改变语义。 |

---

## 3. 发现的实质性教学设计与逻辑问题（未擅自改动，供负责人决策）

1. **内部地点代码暴露给玩家（`DB.I02.held`、`DB.F.IN.2.body`、`DB.F.IN.3.body`）**：
   - 原文在玩家可见文案中直接出现了 `H0`、`X0`、`W0`（例如 `"The ship stayed at H0 after the review"`、`"cleared X0 at 08:10 and reached W0 at 08:55"`）。本轮按要求完整保留，但建议确认：如果游戏主线剧本未向玩家介绍过 `H0`/`X0`/`W0` 这些海图代号，商科学生看到会感到突兀，建议在正式上线前替换为自然航海地名（如 `Gull Cut approach` / `Gull Cut` / `Cape Wren`）。
2. **`DB.O03.question` 的轻微预设倾向**：
   - 原文 `"What monitoring arrangement might have helped you detect a change earlier?"` 隐含“应该更早发现变化”的预设。本轮保持原意润色未擅自改题，但如果希望完全中性开放，建议后续改为：*"Would you have spent a shift on an earlier check—or kept the crew on other work?"*（“你会愿意花掉一个班次提前复查，还是继续把人手留在别的工作上？”）。
3. **`DB.S01.link` 中 `remaining exposure` 与“未完成任务”的细微边界**：
   - 并非所有被延后的任务都已确认存在风险（例如尚未检查的 2 号货舱）。本轮保留了 `remaining exposure` / “遗留风险”以忠实原稿，但如果希望更严谨区分“未完成工作”与“已确认风险”，可考虑将 `remaining exposure` 改为 `open work` / “遗留工作”。
4. **中文术语跨模块统一提醒（`海底门` vs. `海底阀箱`、`2号货舱` vs. `二号货舱`）**：
   - 本份 Debrief 初稿明确指定使用 `海底门` 与 `2号货舱`，本轮已严格遵循；但此前外海 V3.3 与内海 V1.1 剧本中使用的是 `海底阀箱` 与 `二号货舱`。建议上线前在全局术语表里统一两处叫法，避免玩家从正片切进 Debrief 时出现名词漂移。
