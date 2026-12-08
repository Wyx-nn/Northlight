# Northlight — 实质性语义修改记录（SEMANTIC_CHANGES_LOG_V2）

**原则**：本轮共审校 2,987 条字符串，直接润色/补译 **353 条**（含全部 317 条 Debrief、31 条原缺译项及核心临时/系统文案）。其中绝大多数为纯措辞、语序、去翻译腔、去重复口语及术语统一；以下单独列出**涉及轻微语义收束或视角微调**的条目，供项目负责人复核确认。

| String ID | 模块 | 修改前（原文） | 修改后（V2） | 变更性质与理由 |
|---|---|---|---|---|
| `DB.UI.title` | DEBRIEF | ZH: 决策留下的航迹 | ZH: 航迹与回望 | 遵循用户指示采用已接受标题，更贴合克制航海叙事语感。 |
| `DB.S05.title` | DEBRIEF | EN: The value of finishing early / ZH: 提前完成的价值 | EN: What finishing early opened up / ZH: 提前完工留出的余地 | 保留正面预防风险案例，同时避免“提前修＝绝对正确”的单向价值定性。 |
| `DB.I02.question` | DEBRIEF | EN: What would make you review the decision to wait? | EN: What would make you reconsider continuing to hold? / ZH: 什么变化会让你重新评估是否继续待航？ | 使其同时适用于自愿等待与被迫待航（`DB.I02.forced`）两种情境，消除语境冲突。 |
| `DB.UI.transfer_prompt_wait` | DEBRIEF | EN: What would make you wait, proceed, or revise the resource plan? What new information would trigger another review? | EN: What would tip your decision between waiting, moving ahead, or revising the resource plan? | 落实“每屏只问一个核心问题”，将双问句收束为单核心决策问句；如教学需保留第二问，可恢复。 |
| `DB.I04.infeasible` | DEBRIEF | EN: Below the planning target in this forecast. Not a feasible plan under the current inputs. | EN: Leaves too little reserve under this forecast—not viable on current inputs. / ZH: 按当前预测，到港备用淡水不足，依据现有输入不可行。 | 降低专业认知负荷，优先表达“到港备用淡水不足”的管理含义，同时保留“依据现有输入不可行”的严谨边界。 |
| `notes.outer_d24_sam_cargo_note.text` | OUTER | ZH 段落标题：“不知道” | ZH 段落标题：“未知” | 与 `EV_WX_CLAIRE`、`EV_HOLD2_MAREK` 证据卡标题统一。 |
| `dayflow.jw_ro` | SYSTEMS | ZH: 仅供查看：在航海日志里不能改动安排。 | ZH: 仅供查看：无法在船长手记中修改派工安排。 | 统一使用术语表规范“船长手记”。 |
| `dayflow.jr_pending` | SYSTEMS | ZH: 未了 | ZH: 待履行 | 消除生僻文言感，与“承诺/义务”语境对齐。 |
| `board.d22_*` (10条) & `ui.*`/`board.*` (15条) | SYSTEMS / SHARED | 原缺中文或原缺英文 | 全部补齐对应双语 | 补齐缺失翻译，不改变原有逻辑或占位符。 |
