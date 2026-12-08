# Northlight — 专业知识门槛及认知负荷问题清单（COGNITIVE_LOAD_DOMAIN_AUDIT_V2）

**核心原则**：*Simplify the domain, preserve the decision complexity.*（目标受众为无航海专业背景的大学商科学生，须迅速看懂“发生了什么、已知什么、未知什么、要决定什么、留下什么后果”。）

| 编号 | 涉及位置 / String ID | 专业门槛 / 认知负荷问题 | 本轮处理状态与进一步建议 |
|---|---|---|---|
| **COG-01** | `scenes.inner_d24_gull.place`, `prompts.inner_val_gull_sum_held`, `DB.I02.held`, `DB.F.IN.2.body`, `DB.F.IN.3.body` | 玩家界面直接出现 `H0`、`X0`、`W0` 内部航点代号（如 `"holding at H0"`, `"passed X0 at 08:10 and reached W0 at 08:55"`），商科学生缺乏上下文极易困惑。 | **本轮保留原锁定标识未擅删**；强烈建议在下次版本中将玩家可见文本替换为自然地名（如 `Gull Cut approach` / `Gull Cut` / `Cape Wren`），`H0`/`X0`/`W0` 仅留作底层状态码。 |
| **COG-02** | `inner_d25_05_results#17`, `#24`, `prompts.inner_val_water_triggers`, `DB.I04.*` | 淡水方案原文偏工程计算口吻（“planning reserve target”“same-time shortfall”“储备阈值”），学生容易陷入算术细节而非理解“航程拉长→常规用水可能导致到港备用淡水不足→靠推迟清洗换余量会留待办”。 | **本轮已在 Debrief (`DB.I04.*`) 与临时文案 (`prompts.inner_val_water_*`) 中转向管理表达**；对于已批准冻结的 `inner_d25_05_results#17/#24`，建议产品负责人授权后同步简化首句，保留完整数字在详单中。 |
| **COG-03** | 全库 70 处 `Sea-chest / 海底门` 提及（`outer_d24_02_crew#*`, `days.d23.tasks[SEA_CHEST]` 等） | 商科学生普遍不知道“海底门（sea-chest）”是什么设备，容易误以为是“船底舱门”，从而难以评估它与“2 号货舱支架松动”的优先级取舍。 | 建议在 Day 23 首次引入 `SEA_CHEST` 任务卡时，用一句极简生活化副注点明其管理意义（如“主机冷却水进水口——滤网堵塞会影响主机散热”），无需展开机械原理。 |
| **COG-04** | `notes.EV_WX_CLAIRE.text` 等 64 处 `hPa / barometer / 气压` 提及 | `1015.6 hPa → 1013.8 hPa` 对非气象背景学生意义不直观。 | 当前 `EV_WX_CLAIRE` 已有 `"The weather system is getting closer / 天气系统在靠近"` 的管理结论，做得很好；建议保持“结论在前、百帕读数在详细记录中”的展示顺序。 |
| **COG-05** | `outer_d24_04_card_h2_secure_b` / `inner_card_h2_secure_b` | 任务卡说明里同时出现“6 mm 横向松动”“`TEMPORARY_SECURE` 可选阶段”“不关闭 Core”等偏系统内部概念，信息密度高。 | 已批准文案本轮未改动；建议正式版在派工卡正文去掉代码枚举词（如 `TEMPORARY_SECURE`、`Core`），改用自然语言（“临时收紧绑带不算完成结构加固”）。 |
| **COG-06** | `DB.UI.transfer_specialist_body` / `transfer_wait_body` / `transfer_info_body` | 原迁移情境句长偏重、略像管理学教材案例。 | **本轮已全部润色提炼**，更接近商科学生熟悉的真实职场决策简报。 |
