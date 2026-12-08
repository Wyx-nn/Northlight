# 需要最终双语审定的条目（新增或实质改动）

集成候选 `editorial/v2-integration` @ `3b5f232`。只列出意思或措辞有实质变化的条目；纯标点、空格的调整和照搬 Gemini V2 原文的润色不在此列（完整记录见 `bilingual_editorial_catalog_reconciled.json`）。

## 游戏内文本（已在集成候选里）

| ID | 状态 | 原 EN | 现 EN | 原 ZH | 现 ZH | 原因 |
|---|---|---|---|---|---|---|
| `outer_d24_10_photo#0.skip` | changed outside V2 | Skip Photo, Return to Bridge Wing | Skip Photo, Return to Deck | 先不拍，返回翼桥 | 先不拍，返回甲板 | CONF-02: the option returns to the Foredeck scene; wording of NL_D24_03_007 (no Bridge Wing) |
| `outer_d24_10_sam#3` | changed outside V2 | All ten sheets gone. Mess wall’s looking pretty full, though—we’ll keep the rest of the trip in our heads. | All ten sheets gone. We’ll keep the rest of the trip in our heads. | 十张相纸全用光了，不过餐厅墙上贴得挺热闹的——剩下的风景用眼睛记吧。 | 十张相纸全用光了，剩下的风景用眼睛记吧。 | CONF-03: “all ten sheets” kept, unsupported full-photo-wall claim removed |
| `outer_d25_07_sam#6` | changed outside V2 | All ten sheets used up. Glanced at the mess photo wall earlier, though—it’s pretty full. We’ll remember the approach by eye. | All ten sheets used up. We’ll remember the approach by eye. | 十张相纸全拍完了。刚才抬头看了一眼餐厅照片墙，贴得挺满的——最后靠岸那段咱们用眼睛记吧。 | 十张相纸全拍完了，最后靠岸那段咱们用眼睛记吧。 | CONF-03 |
| `inner_d24_09_sam#3` | changed outside V2 | All ten sheets gone. Mess wall’s looking pretty full, though—we’ll keep the rest of the trip in our heads. | All ten sheets gone. We’ll keep the rest of the trip in our heads. | 十张相纸全用光了，不过餐厅墙上贴得挺热闹的——剩下的风景用眼睛记吧。 | 十张相纸全用光了，剩下的风景用眼睛记吧。 | CONF-03 (reused from the Outer file) |
| `inner_d25_07_sam#6` | changed outside V2 | All ten sheets used up. Glanced at the mess photo wall earlier, though—it’s pretty full. We’ll remember the approach by eye. | All ten sheets used up. We’ll remember the approach by eye. | 十张相纸全拍完了。刚才抬头看了一眼餐厅照片墙，贴得挺满的——最后靠岸那段咱们用眼睛记吧。 | 十张相纸全拍完了，最后靠岸那段咱们用眼睛记吧。 | CONF-03 (reused from the Outer file) |
| `scenes.inner_d24_gull.place` | changed outside V2 | Gull Cut · H0 | Gull Cut · holding area | Gull Cut · H0 待航水域 | Gull Cut · 待航水域 | no internal passage code (H0) in player text |
| `scenes.inner_d25_log.end.kicker` | changed outside V2 | End of this build | End of this build | 这个版本到此为止 | 当前版本到此结束 | consistency with the Outer end card (V2 kicker) |
| `scenes.inner_d25_log.end.sub` | changed outside V2 | Day 26 is not part of this build. | Day 26 is not part of this build. | 第 26 天还不在这个版本里。 | 第 26 天尚未纳入当前版本。 | consistency with the Outer end card (V2 sub) |
| `prompts.inner_jr_res_hold2_open` | V2 partly applied | Inspection complete — Marek’s tool securing is still pending; if unresolved at day end, Day 25 mandatory assignment applies. | Inspection complete — Marek’s tool securing is still pending; if unresolved at day end, Day 25 mandatory assignment applies. | 已完成检查 — 工具加固仍待 Marek；若 第 24 天末仍未解决，第 25 天将强制派工。 | 已完成检查 — 工具加固仍待 Marek；若第 24 天末仍未解决，第 25 天将强制派工。 | catalogue line NL_D24_UI_CORE_002: only the spacing bug (若 第 24 天) is fixed, the rest of V2’s rewording is not applied |
| `prompts.inner_val_water_plan_normal` | V2 adapted | the normal plan, {l} L projected at arrival | keep the original water plan ({l} L projected at arrival) | 正常计划，预计抵达余量 {l} 升 | 维持原用水计划（预计抵港余量 {l} 升） | owner terminology: “keep the original water plan”, not “normal plan” |
| `prompts.inner_val_water_plan_wider_margin` | V2 adapted | the wider-margin plan with the cleaning batch deferred, {l} L projected at arrival | postpone the spare-box cleaning; essential use stays as planned and the cleaning remains to be done ({l} L projected at arrival) | 延后清洗批次的加大余量计划，预计抵达余量 {l} 升 | 推迟备用周转箱清洗；必要用水照旧，清洗之后仍须完成（预计抵港余量 {l} 升） | owner terminology: says what the plan does (postpone the spare-box cleaning; essential use unchanged; cleaning still to do), not “wider margin / 宽余量方案” |
| `prompts.inner_val_water_mode_normal` | V2 adapted | normal plan | original water plan kept | 正常计划 | 维持原用水计划 | owner terminology |
| `prompts.inner_val_water_mode_wider_margin` | V2 adapted | wider margin | spare-box cleaning postponed | 加大余量 | 推迟备用周转箱清洗 | owner terminology |
| `prompts.inner_val_gull_sum_held` | V2 adapted | holding at H0; next review Day {day} {time} ST. | holding outside Gull Cut; next review Day {day} {time} ST. | 在 H0 待航；下次复核第 {day} 天 船时 {time}。 | 在 Gull Cut 外待航；下次复核第 {day} 天船时 {time}。 | no internal passage code (H0) in player text |
| `days.d23.text.recap_note` | changed outside V2 | A record of what stood at 18:00, not a verdict on it. Day 24 is not part of this prototype. | A record of what stood at 18:00, not a verdict on it. | 这是 18:00 时情况的记录，不是对决定的评判。第 24 天不在这个原型里。 | 这是 18:00 时情况的记录，不是对决定的评判。 | CONF-01: obsolete sentence removed (Day 24 is playable) |
| `ui.card_recorded` | V2 partly applied |  |  | 已收进手记 | 已收进船长手记 | Chinese applied (船长手记, the Journal’s name in the game); the English entry V2 added is unused (cards.js writes “In the Journal”) |

另外：Gemini V2 原文照用的 49 条（状态 “V2 applied”）是 V2 已提交给负责人的润色，这里不重复列出；如需逐条复核，可以在 JSON 里按 `reconciliation` 筛选。

## Debrief（只在复盘原型里，不在游戏中）

### 更正（7 条）

| ID | EN | ZH | 原因 |
|---|---|---|---|
| `DB.S04.link` | Earlier work → technical jobs still open at their deadline → mandatory assignment. | 此前的工作安排 → 到期仍未完成的技术维修 → 强制派工。 | no internal term “Core” (V0.2 review: no schema ids) |
| `DB.S05.context` | Both inherited technical jobs were signed off before Day 25, so Marek no longer had a mandatory assignment. | 两项遗留技术维修在第 25 天前都已完成，因此 Marek 无需接受强制派工。 | Chinese spacing as in the game (第 N 天, 2 号货舱) |
| `DB.I04.wider` | Postpone spare-box cleaning | 推迟备用周转箱清洗 | the game’s term “spare boxes” (V1.1 §8: use descriptions already introduced in gameplay) |
| `DB.I04.deferred` | Cleaning remains pending; spare boxes aren’t ready for use yet. | 该批清洗仍未完成，备用周转箱暂不可用。 | the game’s term “spare boxes” (V1.1 §8: use descriptions already introduced in gameplay) |
| `DB.F.OUT.1.body` | Sam inspected Hold 2 and marked H2-01’s position. You did not send Marek to the hold during the late-assignment window, leaving both technical jobs unfinished. | Sam 检查了 2 号货舱并标出 H2-01 的位置。你没有在临时派工窗口派 Marek 去货舱，两项技术维修仍未完成。 | Chinese spacing as in the game (第 N 天, 2 号货舱) |
| `DB.F.IN.4.body` | With the longer passage estimate, the original water plan fell short of the reserve target. You confirmed postponing the spare-box cleaning, leaving that work for later. | 航程预测延长后，原用水计划预计无法达到储备目标。你确认推迟备用周转箱清洗，把这项工作留到之后。 | the game’s term “spare boxes” (V1.1 §8: use descriptions already introduced in gameplay) |
| `DB.UI.node_secured` | Hold 2 support secured | 2 号货舱支架已加固 | Chinese spacing as in the game (第 N 天, 2 号货舱) |

### V0.2 新增文案（68 条，全部待审）

| ID | EN | ZH | 用途 |
|---|---|---|---|
| `DB.S05.knew1` | Sea-chest maintenance was already complete. | 海底门维护此前已经完成。 | S05 pre-decision context (Day 24 09:00) |
| `DB.S05.knew2` | Hold 2 still needed its support secured with tools. | 2 号货舱支架仍需用工具加固。 | S05 pre-decision context |
| `DB.S05.knew3` | Marek was available to take on the remaining work. | Marek 可以接手剩下的这项工作。 | S05 pre-decision context |
| `DB.S05.question_then` | What mattered most when you assigned Marek to the remaining Hold 2 work? | 派 Marek 处理 2 号货舱剩下的工作时，你最看重什么？ | S05 question asked before the outcome is shown (DB.S05.question refers to the later outcome) |
| `DB.S05.rule` | The general rule: technical work still open at its deadline must be assigned to Marek first. This voyage never reached that point. | 一般规则：到期仍未完成的技术维修必须优先派给 Marek。这段航程没有走到这一步。 | S05 comparison: the rule only, not an invented adverse path |
| `DB.UI.rule_compare` | For comparison: the general rule | 对照：一般规则 | S05 comparison panel heading |
| `DB.O02.deferred_note` | The filter stage was finished and signed first. The cooling-flow check had not started, so it was postponed, not interrupted. | 滤网阶段先完成并签结。冷却水流检查当时还没开始，因此是被推迟，而不是中途中断。 | O02: deferred remaining stage vs interrupted stage |
| `DB.I04.plain_original` | Original water plan: expected to leave less than the reserve target at arrival. | 原用水计划：预计抵港时剩余淡水低于储备目标。 | I04 default view (qualitative) |
| `DB.I04.plain_postpone` | Postponing the spare-box cleaning: expected to keep the reserve target. | 推迟备用周转箱清洗：预计能守住储备目标。 | I04 default view |
| `DB.I04.plain_essential` | Drinking, hygiene and safety use stay as planned. | 饮用、卫生和安全用水照旧。 | I04 default view; from NL_SS_D25_05_019 |
| `DB.I04.only_plan` | Only one plan was workable under this forecast. You confirmed it. | 按这次预测只有一种方案可行，你确认了它。 | I04: confirmation of the sole feasible plan, not a free choice |
| `DB.UI.actual_confirmed` | Confirmed: the only workable plan | 已确认：唯一可行的方案 | I04 decision tag (instead of “Your chosen option”) |
| `DB.UI.unavailable_compare` | For comparison only: this plan was not available. | 仅作对照：这一方案当时不可选。 | I04 comparison panel heading |
| `DB.UI.water_record` | Water record (figures) | 淡水记录（详细数据） | I04 disclosure, closed by default |
| `DB.UI.water_record_hide` | Hide the figures | 收起详细数据 | I04 disclosure |
| `DB.UI.see_outcome` | See what happened | 查看后来的结果 | Screen 2 state A → B (always available; answering is optional) |
| `DB.UI.back_to_decision` | Back to your decision | 回到你的决定 | Screen 2 state B → A |
| `DB.UI.add_note` | Add a note | 补充几句 | optional free-text toggle |
| `DB.UI.write_more` | Write a longer note | 写下更多想法 | Screen 4 optional free text |
| `DB.UI.not_to_scale` | Schematic, not to scale: spacing shows order, not distance or time. | 示意图，不按比例：间距只表示先后，不代表距离或时间。 | Screen 1 strip caption |
| `DB.UI.ahead` | Ahead | 前方 | Screen 1: destination not reached |
| `DB.UI.rel_actual` | Recorded link | 有记录的关联 | Screen 3 link type |
| `DB.UI.rel_info` | Information used | 依据的信息 | Screen 3 link type |
| `DB.UI.rel_projection` | Projection | 推算 | Screen 3 link type |
| `DB.UI.rel_next` | Next connection | 下一条联系 | Screen 3 stepper |
| `DB.UI.rel_prev` | Previous | 上一条 | Screen 3 stepper |
| `DB.UI.rel_all` | Show the whole map | 显示完整关系图 | Screen 3 stepper |
| `DB.UI.rel_steps` | Step through | 逐条查看 | Screen 3 stepper |
| `DB.UI.rel_count` | Connection {{n}} of {{total}} | 第 {{n}} / {{total}} 条联系 | Screen 3 stepper |
| `DB.UI.rel_hint` | Select a numbered connection or a box to read what it means. | 选择带编号的联系或方框，查看它的含义。 | Screen 3 |
| `DB.UI.unavailable_tag` | Not available | 当时不可选 | Screen 3 node tag for the infeasible plan |
| `DB.UI.transfer_lean` | Which way would you lean first? | 你会先倾向哪一种做法？ | Screen 4 light interaction (no right answer, not scored) |
| `DB.UI.transfer_lean_note` | There is no right answer. Pick one, or skip. | 没有标准答案。选一个，或者跳过。 | Screen 4 |
| `DB.UI.transfer_specialist_opt1` | Move the specialist to the new issue now | 立刻调派专家处理新问题 | Screen 4 lean option |
| `DB.UI.transfer_specialist_opt2` | Keep them on the current fix | 让专家继续手头的修复 | Screen 4 lean option |
| `DB.UI.transfer_specialist_opt3` | Take a closer look at the report first | 先把质检报告看清楚 | Screen 4 lean option |
| `DB.UI.transfer_wait_opt1` | Wait for the supplier’s confirmation | 等待供应商确认 | Screen 4 lean option |
| `DB.UI.transfer_wait_opt2` | Go ahead with the current plan | 按原计划推进 | Screen 4 lean option |
| `DB.UI.transfer_wait_opt3` | Postpone the nonessential task now | 现在就推迟那项非必要工作 | Screen 4 lean option |
| `DB.UI.transfer_info_opt1` | Work from the newer update | 以较新的更新为准 | Screen 4 lean option |
| `DB.UI.transfer_info_opt2` | Hold the commitment until the reports agree | 等两份报告对上再作承诺 | Screen 4 lean option |
| `DB.UI.transfer_info_opt3` | Ask both departments what each report covers | 问清两个部门各自的报告指什么 | Screen 4 lean option |
| `DB.F.OUT.1.short` | Baseline marked | 建立参照 | Screen 1 short label |
| `DB.F.OUT.2.short` | Morning dispatch | 晨间派工 | Screen 1 short label |
| `DB.F.OUT.3.short` | Shift reported · noon change | 位移报告 · 午间改派 | Screen 1 short label |
| `DB.F.OUT.4.short` | Hold 2 secured | 2 号货舱加固 | Screen 1 short label |
| `DB.F.OUT.5.short` | Mandatory assignment | 强制派工 | Screen 1 short label |
| `DB.F.IN.1.short` | Route chosen | 选择航线 | Screen 1 short label |
| `DB.F.IN.2.short` | Overnight hold | 跨夜待航 | Screen 1 short label |
| `DB.F.IN.3.short` | Through Gull Cut | 通过 Gull Cut | Screen 1 short label |
| `DB.F.IN.4.short` | Water plan confirmed | 确认用水安排 | Screen 1 short label |
| `DB.F.PRE.1.short` | Sea-chest signed off | 海底门签结 | Screen 1 short label |
| `DB.F.PRE.2.short` | Hold 2 secured | 2 号货舱加固 | Screen 1 short label |
| `DB.F.PRE.3.short` | No mandatory assignment | 无需强制派工 | Screen 1 short label |
| `DB.REL.outer_reassign.ref_report` | Sam’s Day 23 chalk line made the change visible. It did not cause the crate to move. | Sam 第 23 天画的粉笔线让变化看得出来，但它不是货箱移动的原因。 | Screen 3 link |
| `DB.REL.outer_reassign.report_noon` | Sam’s 10:30 report was the new information at the noon decision. | Sam 10:30 的报告是正午决定时的新信息。 | Screen 3 link |
| `DB.REL.outer_reassign.open_noon` | The Hold 2 support was still waiting for tool securing, and only Marek could do that work. | 2 号货舱支架仍待工具加固，而这项工作只有 Marek 能做。 | Screen 3 link |
| `DB.REL.outer_reassign.noon_h2` | After the reassignment, Marek tool-secured the Hold 2 support by 17:30. | 改派后，Marek 在 17:30 前完成了 2 号货舱支架的工具加固。 | Screen 3 link |
| `DB.REL.outer_reassign.noon_sc` | The filter stage was signed at 14:00. The cooling-flow check had not started and was postponed. | 滤网阶段在 14:00 签结。冷却水流检查尚未开始，被推迟了。 | Screen 3 link (deferred, not interrupted) |
| `DB.REL.outer_reassign.sc_lock` | The sea-chest work was still open at its deadline, so on Day 25 Marek had to take it. | 海底门剩余工作到期仍未完成，第 25 天 Marek 必须接手。 | Screen 3 link |
| `DB.REL.inner_recovered_water.hold_forecast` | Holding overnight used time, which pushed back the remaining passage forecast. | 跨夜待航耗去了时间，剩余航程的预测随之后延。 | Screen 3 link |
| `DB.REL.inner_recovered_water.transit_forecast` | The actual crossing on Day 25 became the starting point of the new forecast. | 第 25 天的实际通过时间成为新预测的起点。 | Screen 3 link |
| `DB.REL.inner_recovered_water.forecast_normal` | With the longer forecast, the original plan was projected to leave less than the reserve target. | 预测拉长后，原用水计划预计低于储备目标。 | Screen 3 link (projection) |
| `DB.REL.inner_recovered_water.forecast_wider` | Postponing the spare-box cleaning was projected to keep the reserve target. | 推迟备用周转箱清洗，预计可以守住储备目标。 | Screen 3 link (projection) |
| `DB.REL.inner_recovered_water.wider_chosen` | It was the only workable plan, and you confirmed it. | 这是唯一可行的方案，你确认了它。 | Screen 3 link |
| `DB.REL.inner_recovered_water.chosen_clean` | The cleaning was postponed, not cancelled: it still has to be done. | 清洗只是推迟，并未取消，之后仍要完成。 | Screen 3 link |
| `DB.REL.outer_prevention.early_free` | Both technical jobs were signed off before their deadline, so no mandatory assignment applied on Day 25. | 两项技术维修都在期限前签结，第 25 天因此没有强制派工。 | Screen 3 link |
| `DB.REL.outer_prevention.free_options` | With no mandatory assignment, Marek’s Day 25 shift could go to any work he was qualified for. | 没有强制派工，Marek 第 25 天的班次可以安排给他能胜任的任何工作。 | Screen 3 link |
