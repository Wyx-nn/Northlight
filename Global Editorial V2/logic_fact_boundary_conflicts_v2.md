# Northlight — 游戏逻辑、事实与信息边界冲突清单（LOGIC_FACT_BOUNDARY_CONFLICTS_V2）

> **原则**：以下冲突均为全量审校 2,987 条文本时真实发现的问题；本轮**未擅自修改已批准文本或底层规则**，全部单列供产品与开发负责人决策。

| 编号 | 严重度 | String ID & 模块 | 现状原文 | 冲突 / 边界问题说明 | 建议修复方案 |
|---|---|---|---|---|---|
| **CONF-01** | **P0 事实过时** | `days.d23.text.recap_note` (`SHARED` / `VOYAGE_REVIEW_COPY`) | EN: `"A record of what stood at 18:00, not a verdict on it. Day 24 is not part of this prototype."` / ZH: `"……第 24 天不在这个原型里。"` | **与当前版本直接矛盾**：本版本 Day 24 与 Day 25 均已可玩（原型结束于 Day 25 末）。 | 删除或改为 `"The voyage continues on Day 24."` / `"航程将在第 24 天继续。"` |
| **CONF-02** | **P0 命名规范冲突** | `outer_d24_10_photo#0.skip` (`OUTER` · V3.3 catalogue) | EN: `"Skip Photo, Return to Bridge Wing"` / ZH: `"先不拍，返回翼桥"` | **违反 2026-11-24 已批准命名规范**（`TERMINOLOGY_GLOSSARY.md` 明文规定 `no Bridge Wing`）。因属 V3.3 catalogue 已批准条目，本轮未静默改写。 | 经负责人批准后改为 `"Skip photo, return to deck"` / `"先不拍，返回甲板"`。 |
| **CONF-03** | **P1 信息边界冲突** | `ask_sam#0.camera.0`, `ask_sam#0.camera_left.0` (`SHARED`); `outer_d24_10_sam#3`, `outer_d25_07_sam#6`, `inner_d24_09_sam#3`, `inner_d25_07_sam#6` | EN: `"We’ve got ten sheets..."`, `"{{sharedFilmRemaining}} of the ten sheets left"`, `"All ten sheets gone."` / ZH: `"十张相纸……"` | **`EDITORIAL_BRIEF.md` §4 明文规定**：*"The film count is live. No text may state a number of sheets; the count comes from `{{sharedFilmRemaining}}`."* 共有 6 条文本硬编码了数字“10 / ten”。 | 建议由产品负责人确认：若 10 张为固定整盒容量，可在 Brief 中放行“整盒十张”；若未来容量可变，应改为 `{{sharedFilmTotal}}` 或去掉具体总数。 |
| **CONF-04** | **P1 逻辑语境细微偏差** | `DB.I02.question` vs. `DB.I02.forced` (`DEBRIEF`) | 原文：`DB.I02.question` 问 `"review the decision to wait"`，但 `DB.I02.forced` 明确说明当时无法立即通航、只能待航。 | 当待航属于被迫（非自愿选择）时，问“复盘你决定等待的选择”会产生归因偏差。 | **本轮已在 V2 中将 `DB.I02.question` 柔化为 `"reconsider continuing to hold"`**，同时兼容自愿与被迫待航。 |
| **CONF-05** | **P1 教学开放性提醒** | `DB.O03.question` (`DEBRIEF`) | EN: `"What kind of check might have caught a change like that sooner?"` | 隐含“应该更早发现变化”的轻微倾向，可能让未派人去货舱的玩家误以为自己犯了错。 | 本轮忠实原意润色；若希望彻底中性，建议后续改为：*"Would you have spent a shift on an earlier check—or kept the crew on other work?"* |
| **CONF-06** | **P2 概念边界细微提醒** | `DB.S01.link` (`DEBRIEF`) | EN: `"Scarce specialist → chosen job → remaining exposure."` | 尚未检查的任务（如 `NOT_INSPECTED` 货舱）未必已确认存在风险，`remaining exposure` 略早将其定性为风险暴露。 | 若需更严谨，建议改为 `remaining open work` / `遗留工作`。 |
| **CONF-07** | **P2 缺失模块确认** | `VOYAGE_REVIEW_COPY` & `ENDING_MOCKUP_COPY` | 原包中 Day 25 Voyage Review 尚未开发（仅存 Day 23 recap 6 条）；Day 28 Ending Mockup 为 0 条。 | 属于源仓库尚未实现的内容，本审校包如实标明，不凭空补造剧情。 | 待相关模块开发产出初稿后再纳入下一轮双语审校。 |
