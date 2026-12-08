# Global Editorial V2 · 集成报告（2026-12-08）

候选分支 `editorial/v2-integration` @ `3b5f232`，基于当前 `main`（`4453c82`）。没有合并，也没有部署。

## 1. 三方对账

- 三方：原审校目录（导出自 `08d7784`）、Gemini V2 目录、当前源文件（`main`，用同一个提取脚本提取）。
- 自导出以来，`main` 上所有面向玩家的文字都没有变化：之后的提交只改了注释、规则和测试。所以 V2 的改动不会覆盖任何更新的源文件修改。条件、动作、ID、语音编号和占位符都没有改动。
- 生成文件只通过生成器的规范输入修改：
  - 外海：`tools/route-outer/gen_outer.py` 的 `OVR` 和两个模板；
  - 内海：`tools/route-inner/gen_inner.py`。
- 两个生成器都能逐字节重新生成提交的文件：外海用 V3.3 目录重新生成，结果一致；内海 `gen_inner.py --check` 一致。
- 并非 2,987 条都被改写。V2 实际改动 353 条：Debrief 276 条，游戏文本 77 条。

| 游戏文本的 77 条 V2 改动 | 条数 |
|---|---|
| 照用 V2 | 49 |
| 部分采用（只修了空格错误） | 2 |
| 按负责人术语改写 | 5 |
| 跳过（原因见下） | 21 |

V2 没有改动、但这次也修改了的游戏文本共 23 条：CONF-01、02、03 的决定，去掉 H0，结尾卡与外海保持一致，以及第 N 天前多余空格的生成器规则（只涉及空格）。

照用 V2 的条目，按文件：`src/gameplay/dayflow.js` 20；`content/route-inner.js` 15；`src/gameplay/chart.text.js` 10；`content/route-outer.js` 4。

### 跳过的 V2 改动

| ID | 原因 |
|---|---|
| `outer_d24_06_1b#5` | V3.3 catalogue Chinese (approved package text, NL_D24_06_021 ZH); a style change only, so flagged and not rewritten |
| `characters.sam.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `characters.marek.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `characters.claire.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `characters.jonas.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `characters.captain.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `characters.northlight_ops.name` | no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design |
| `ui.hp_v_fixed` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `ui.card_MEMORY` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `ui.card_EVIDENCE` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.toast_kept` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.toast_briefing` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.new` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.ev_opened` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.yes` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.no` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.none` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.moved` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.kept` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.rev_none` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |
| `board.routine_short` | no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused |

## 2. 冲突项决定的落实

| 项 | 落实 |
|---|---|
| CONF-01 | 删除第 23 天复盘里“第 24 天不在这个原型里”一句，保留描述、不评判的那一句。 |
| CONF-02 | 先核实了目标场景：外海傍晚拍照点的“先不拍”只是关闭对话，玩家仍留在前甲板场景，导航不变。因此改用另一个甲板拍照点（NL_D24_03_007）的现成措辞：Skip Photo, Return to Deck / 先不拍，返回甲板。 |
| CONF-03 | 介绍相机的“十张相纸”和“十张相纸还剩 {{sharedFilmRemaining}} 张”保留：十张是初始容量，剩余数量取自实时计数。相纸用完时的两句台词（两条航线共用）删去“照片墙贴满了”的说法。库存机制和字段都没有改。 |
| CONF-04–06 | 在 Debrief V1.1 中已落实，并沿用：待航的问题措辞中性，延迟发现不预设失误，用“未完成的工作”代替“风险暴露”。 |
| CONF-07 | 没有编写 Day 25 航程回顾或 Day 28 结局的内容。 |

## 3. 术语

- 淡水方案按“做什么”命名：维持原用水计划；推迟备用周转箱清洗，必要用水照旧，清洗之后仍须完成。不再出现 normal plan、wider margin、正常计划、加大余量、宽余量方案。
- “Spare boxes / 备用周转箱”沿用游戏里 NL_SS_D25_01_002 的说法；Debrief 原来写的 spare-container 也已统一。
- 船长手记：dayflow 里原来写成“航海日志”的地方已改为游戏 UI 实际使用的“船长手记”。
- 没有按 V2 术语表做全局替换（V1.1 §8：不做全局改名）。术语表只作参考。
- 没有加入任何调派限额的说法；调派统计字段原样保留。

## 4. 降低专业门槛（先看了现有界面）

| 主题 | 现状 | 这次的做法 |
|---|---|---|
| 淡水 | 结果页先列核对数字，最后一句才是结论 | 最后的确认句和第 25 天日志摘要改为通俗说法：做什么、保住什么、留下什么。数字原样保留在前面的已批准台词里。 |
| Gull Cut | 场景地点和待航摘要显示 H0 | 改为 “Gull Cut · holding area / 待航水域”和“在 Gull Cut 外待航”。H0、E0、X0、W0 只留在状态和测试里。 |
| 海底门 | 第 23 天任务卡已经有一句说明（主机冷却的海水进水口） | 不再重复添加。 |
| 天气 | 17:45 天气页已分三层，结论在前 | 不变。 |
| 货物固定 | 任务卡里没有 V2 提到的 TEMPORARY_SECURE、Core 等代码 | 不变。 |

没有做的（需要负责人决定）：
- 把淡水核对数字从结果页移到可展开的记录里。记录目前不会填充实时数值，这需要改共享代码 dayflow；而且要调整已批准的 SS-D25-05 台词顺序。
- Gull Cut 状态行开头加一句结论，也要调整已批准的台词。
- 这两项已写进 `tools/route-inner/README.md`。

## 5. 冗余

- Debrief：说明文字精简了，复盘问题改为选填、可以跳过，较长的文字框默认收起（复盘原型 V0.2）。
- Jonas 值班记录没有缩写：它原样引用两句已批准的 V1.4 台词，改写要新增未经审定的文字。按决定，这一项不是必须做的。
- 没有合并字符串 ID，也没有合并重复的结果 key，没有改本地化结构（RED-01、02、06）。

## 6. 检查

- 共 3055 条（游戏 2,670 条，Debrief V1.2 385 条）。游戏文本没有新增或删除 ID，条件没有变化，英中文占位符全部一致。
- 22 条配音台词逐字未变：是。
- 占位符唯一的变化：`board.d22_belt` 和 `board.d22_housing` 原来缺中文，补上后带 `{v}`，与英文一致。
- “锁定事实”有变化的三条都是有意为之：`scenes.inner_d24_gull.place` 和 `prompts.inner_val_gull_sum_held` 去掉了 H0；`days.d23.text.recap_note` 删去了过时的“第 24 天”一句。
- 改动涉及已批准文本的条目：
  - CONF-02、CONF-03 经负责人决定改动（5 条台词或选项）；
  - 13 条只调整了中文空格；
  - `outer_d24_06_1b#5` 未改。

## 7. 测试与浏览器检查

- 受影响的 10 个测试套件全部通过：
  - inner_route_play 15、inner_route_saveload 11、inner_route_state 65；
  - day24_opening 73、day24_loop 34、day24_dynamic 82；
  - photography 22、photography_day23 29、journal_today 18、route_boundaries 35。
  - 第一次运行有 2 项失败，原因都是测试里写死了旧措辞，已改为新措辞后重跑通过。
- 浏览器专项检查，内海（真实游玩）：
  - 英文 C_RECOVER：HUD 显示 “Gull Cut · holding area”；确认句是 “…postpone the spare-box cleaning; essential use stays as planned…”；日志写 “spare-box cleaning postponed”；结尾卡正常。
  - 中文 C_PERSIST：“Gull Cut · 待航水域”、“在 Gull Cut 外待航；下次复核第 26 天船时 07:30”、“当前版本到此结束”。
  - 两次运行都没有页面错误或未解析的变量。截图在 `browser-checks/`。
- 浏览器专项检查，外海和共享界面（页面加载后读取的文字）：
  - 拍照选项 “Skip Photo, Return to Deck / 先不拍，返回甲板”；
  - 相纸用完的台词；复盘说明；中文 d22 标签；“已收进船长手记”；结尾卡；记录标题“未知”。
- 没有因为措辞变化去重跑无关的基础设施测试，也没有在真实设备上验证。

## 8. 文件

- `bilingual_editorial_catalog_reconciled.json`：对账后的双语目录。每条带：
  - `reconciliation` 和 `reconciliation_reason`；
  - 游戏文本另带 `en_original`、`zh_original`、`en_v2`、`zh_v2`。
- `REVIEW_LIST_NEW_OR_CHANGED.md`：需要最终双语审定的条目，包括 68 条新增的复盘文案。
- `browser-checks/`：内海浏览器检查的截图。
- 复盘原型 V0.2：`review/debrief-mockup-v02/`；其中 `site/data/strings.json` 是对账后的 Debrief V1.2 目录。

## 浏览器检查截图（内海）

### 英文 · Gull Cut 待航（HUD：Gull Cut · holding area）
![](browser-checks/inner_en_recover_gull.png)

### 英文 · 淡水确认（唯一可行方案，只能确认或暂不确认）
![](browser-checks/inner_en_recover_water_choice.png)

### 英文 · 第 25 天日志
![](browser-checks/inner_en_recover_log.png)

### 中文 · Gull Cut 待航（HUD：Gull Cut · 待航水域）
![](browser-checks/inner_zh_persist_gull.png)

### 中文 · 第 25 天日志（在 Gull Cut 外待航）
![](browser-checks/inner_zh_persist_log.png)

## 复现
`tools/` 里是这次用到的脚本：提取（`extract.js`）、Debrief 对账（`db_reconcile.py`、`db_v12_fix.py`）、三方对账和报告（`reconcile.py`、`report.py`）、浏览器检查（`probe_inner.py`、`probe_shared.py`）。输入文件的路径以参数传入：Gemini V2 和 V1.1 交接包在 `files/for-claude` 分支。
