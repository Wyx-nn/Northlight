# Northlight: The Final Passage — Outer Pelagic Day 24–25
# Open Decisions & Narrow Narrative Delta Register (Source-Verified Final · Step 2)

**版本**：V3.1.1 Step 2 Source-Verified Revision（仅覆盖 `OUTER_PELAGIC` Day 24–25；不修改上游 V3.1.1 剧本，不编写生产代码）  
**源码依据**：`Northlight_GitHub_Source_Verification_Addendum_2026-11-23.md`（对 `Wyx-nn/Northlight` 分支 `feature/canonical-campaign-state` 的授权静态审计；本修订未直接访问 GitHub，未运行测试）。

---

## 一、分级准入结论（Readiness Gate Verdict — 四类清晰区分）

**总体结论**：**`NOT READY FOR COMPLETE DAY 24–25 IMPLEMENTATION`**（但可分阶段启动已批准的只读 selector 与基础架构层，**严禁**在未获批准前编造 ETA 数值或跳过下列待决项）。

1. **已由静态源码核实关闭的问题（4 项，不再阻断）**：
   - `DEC-00`（私有仓库已由授权审计读取，无需再要求上传 `campaign-state.js`）；
   - `DEC-01` / Gap A（Day 23 合法终结下 `CLEAN_FILTER=DONE & CHECK_COOLING_FLOW=NOT_DONE & reassignment.used=false` 不可达；删除 `DELTA-A1`）；
   - `DEC-04`（Hold 2 容量 `2`、`SAM`/`MAREK` + `CAPTAIN` assist only、`needsOneOf: ['SAM','MAREK']` 已证实）；
   - `DEC-06` / Gap E（`INSPECT_SUPPORTS.performers` 大写成员数组已存在）。
2. **真实工程架构缺口（4 项 — 编码前必须先定接口设计）**：
   - `ARCH-01`：`O24-ETA` 须新增可跨日结转（Carry-Forward Operational）任务类型（现行 `daily` 校验器 `campaign-state.js:388–391` 严禁 Daily 跨日）；
   - `ARCH-02`：新增受控变更命令/控制器与 Day 24→25 日历交接（因 `VoyageCampaign.active()` 返回克隆副本、`DAY_TASK_DEFS = {}` 为空、且 Day 25 强制锁人与双到期选择尚未编码）；
   - `ARCH-03`：新增统一跨路线共享摄影扩展 `state.shared.photography`（`state.voyage.resources` 必须为空）并在 Day 23 交接前接入 Day 23 教程与拍摄（配回归测试保护冻结 Day 23 结算）；
   - `ARCH-04`：将 `d24_outer` 预览场景升级为受交接守卫保护的可玩 Day 24 入口（交接失败须显式阻断游玩）。
3. **真实设计与内容审批缺口（4 项 — 仍需用户/团队拍板）**：
   - `DEC-02`（ETA 场景具体数值：`roughEtaWindow` / `reconciledEtaWindow`）；
   - `DEC-03`（5 条极小文案 Delta：`DELTA-B1`、`DELTA-C1`、`DELTA-D1` 及本次 1A-Path B 审计新增的 `DELTA-F1`/`DELTA-F2`；`DELTA-E1` 仅作防御兜底）；
   - `DEC-05`（`F/V Northern Star` Day 24 06:30 具体涌浪与气压读数）；
   - `DEC-07`（Day 24 10:30 `samCanPassHold2` 地点/在场谓词）。
4. **刻意延后的非阻断事项（2 项）**：
   - `DEC-08`（3 个 Random Operational Tasks 候选 — `CANDIDATE — NOT APPROVED`）；
   - `DEC-10`（Day 26–28 逾期维修严重后果）。

---

## 二、按优先级排序的待决事项清单（Open Decisions Register）

| ID | 状态 / 优先级 | 主题 | 2–3 个合理选项 | 对体验与工程的影响 | 最小推荐（不擅自裁定） | 源码 / 文档依据 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`ARCH-01`** | **`ENGINEERING GAP`** | **`O24-ETA` 可跨日 Operational 任务模型** | **选项 A**：在 `VoyageCampaign`（v4）中新增 `operational` 任务集合（允许 `carries_forward: true`）承载 `O24-ETA` 与 `O25-RECV`，保持 `daily` 不变量不变。<br>**选项 B**：在 `task-lifecycle.js` 中为 `O24-ETA` 注册独立跨日类型并在 validator 白名单放行。 | **体验**：无变化。<br>**工程**：选项 A 最清晰地保留 `MF_RADIO`/`WX_LOG` 的 Daily 不可结转校验，避免破坏既有测试。 | **选项 A** | `[campaign-state.js:388–391; task-lifecycle.js:18–23]` |
| **`ARCH-02`** | **`ENGINEERING GAP`** | **受控变更 API、Day 25 推进与 Marek 锁人** | **选项 A**：在 `campaign-state.js` 同模块新增命令式变更方法（dispatch / reassign / settle / advanceToDay25），始终校验后再提交内部 `ACTIVE` 状态。<br>**选项 B**：新建独立 `day-controller.js` 调用 `VoyageCampaign` 受控提交接口。 | **体验**：完整落地 Day 24–25 派工与 Day 25 双到期亲选。<br>**工程**：解决 `active()` 返回克隆副本不可写与 `DAY_TASK_DEFS = {}` 问题。 | **选项 A 或 B**（由代码负责团队按模块风格决定） | `[campaign-state.js:517–561; task-lifecycle.js:19–21]` |
| **`DEC-02`** | **`OPEN — CONTENT / SCENARIO DATA`** | **ETA 权威场景数值（`roughEtaWindow` / `reconciledEtaWindow`）** | **选项 A**：填入并批准有限场景表（粗略窗 + Day 24/25 已核实窗），绝不编造实时航速模拟器。<br>**选项 B**：阶段性允许 `roughEtaWindow = null`（Branch B 走无数字诚实句），仅先核定 `reconciledEtaWindow`。 | **体验**：保证 `D25-04` 与固定交付目标 `state.voyage.deadline`（Day 28 07:30 ST）严格区分。<br>**工程**：确定性查表，零复杂度。 | 先确认 **选项 A** 的 2–3 个核定时间窗字符串 | `[campaign-state.js:137–138; meta.js:45–57]` |
| **`DEC-03`** | **`NEEDS USER APPROVAL`** | **极小文案 Delta 审批（`B1`, `C1`, `D1`, `F1`, `F2` + 防御性 `E1`）** | **选项 A**：批量批准 Section 三中的 5 条有效文案修补 + 1 条防御性兜底。<br>**选项 B**：逐条微调用词后合入后续剧本补丁。 | **体验**：消除 Gap B/C/D 及 `1A-Path B` 两种 Day 23 历史（SC 未动 vs SC 中断）导致的对白穿帮。<br>**工程**：让台词与真实 `CLEAN_FILTER` / `reassignment.used` 状态严格一致。 | **选项 A** | `[Gaps B–E & Path B Audit]` |
| **`DEC-05`** | **`NEEDS USER APPROVAL`** | **`F/V Northern Star` Day 24 06:30 具体气象读数** | **选项 A**：正式批准暂行草案（航线东北方、约 2 米偏东涌浪、午夜起气压缓降）。<br>**选项 B**：替换为内容负责人新定读数（同步更新 `D24-08` 比对句）。 | **体验**：保持他船观察与本船实测对比的真实感。<br>**工程**：纯文本常量。 | **选项 A** | `[V3.1.1 UX Section I; SOURCE AUDIT 4]` |
| **`DEC-07`** | **`PROPOSED — NEEDS APPROVAL`** | **`samCanPassHold2`（10:30 地点/在场谓词）** | **选项 A**：采用 `inspected && !resolved && state.crew.SAM.days['24'].current_task in [null, 'D24-SWELL']`。<br>**选项 B**：为未来扩展增加 `task.locationZone` 属性驱动。 | **体验**：确保 10:30 巡舱无空间矛盾，并排除不可达的 Sam 独修 `TOOL_SECURE` 分支。<br>**工程**：选项 A 极简且直接对齐 `crew.SAM.days['24']`。 | **选项 A** | `[SOURCE AUDIT 2.11; task-lifecycle.js:73–74]` |
| **`DEC-09`** | **`APPROVED DESIGN — NEW IMPLEMENTATION`** | **共享摄影扩展 `state.shared.photography` 与 Day 23 集成** | **选项 A**：在 `state.shared.photography` 落地统一 10 张库存 + 原子 `capturedPhotos[]` + 只读 `messWallSlots` + `callbacks.samPhotoTalkedD24`，并在 Day 23 教程/拍摄阶段即初始化与扣减。<br>**选项 B**：保持同一 schema，先做 Day 24–25 接口并预留 Day 23 钩子（须在 Day 23 合并前补齐交接回归测试）。 | **体验**：确保 Day 23 所拍照片真实消耗同一 10 张库存并同步上墙，跨 Outer Pelagic 与 Sherrard Sound 共享。<br>**工程**：严禁写入 `state.voyage.resources`（校验要求为空）。 | **选项 A**（一次建成，配 Day 23 回归测试） | `[SOURCE AUDIT 2.10; campaign-state.js:360–362]` |
| **`DEC-08`** | **`DEFERRED (NON-BLOCKING)`** | **3 个 Random Operational Tasks 候选**（`COLDCHAIN-AUDIT`、`HF-ANTENNA`、`BERTH-PREP`） | **选项 A**：保持不入主线，待核心 Day 24–25 跑通后再评审。<br>**选项 B**：择优批准 1–2 项另开版本设计。 | 现行 `DAY_TASK_DEFS = {}`，不阻断当前交付。 | **选项 A** | `[task-lifecycle.js:19–21; SOURCE AUDIT 4]` |
| **`DEC-10`** | **`DAY26–28 DEFERRED`** | **Day 26–28 逾期维修严重后果** | 留待 Day 26–28 设计阶段定案。 | Day 25 严禁触发未批准货损、主机事故或士气扣分。 | 保持 **`DAY26–28 DEFERRED`** | `[SOURCE AUDIT 4]` |
| **`DEC-00`** | **`CLOSED — SOURCE VERIFIED`** | GitHub 私有仓库源码核实 | 已由授权静态审计完成（详见文件四）。 | 无需再要求上传 `campaign-state.js`。 | 已关闭 | `[SOURCE AUDIT 1]` |
| **`DEC-01`** | **`CLOSED — UNREACHABLE`** | Gap A（S1 DONE / S2 NOT_DONE + 未用改派） | 源码静态证明经实际 Day 23 流程不可达；已删除 `DELTA-A1`；`TC-02` 改为实际 Day 23 流程可达性测试（不假定现行 `validate()` 拦截合成 JSON，不新增全局校验规则）。 | 消除虚幻阻断，不增设新 S2 中断机制，不引入新共享规则。 | 已关闭 | `[day23.js:1366–1369; chart.js:1287–1310]` |
| **`DEC-04`** | **`CLOSED — CAPACITY 2 VERIFIED`** | Hold 2 容量与资格 | 已核实 `cap: 2`、`SAM`/`MAREK` + `CAPTAIN` assist only、`needsOneOf: ['SAM','MAREK']`。 | 不得擅自缩容为 1 或静默移除 Captain 协助资格。 | 已关闭 | `[day23.js:778–790; task-lifecycle.js:113–150]` |
| **`DEC-06`** | **`CLOSED — PERFORMERS VERIFIED`** | Gap E 检查参与者溯源 | `INSPECT_SUPPORTS.performers` 已存在（大写 ID 数组）。 | 不新建平行字段；`DELTA-E1` 仅作缺损防御兜底。 | 已关闭 | `[campaign-state.js:264–275]` |

---

## 三、精简文案 Delta 建议表（Narrow Narrative Delta Register — 上游剧本未改动）

> 严格保留已审核剧本；以下仅列出源码核实后真正必要的极小条件修补（**不修改** `Northlight_Outer_D24_D25_Full_Merged_Script_V3_1_1.md`，均须内容审批）。**`DELTA-A1` 已删除；`DELTA-C2` 标记为不可达非必需。**

| Delta ID | 目标场景与条件 | 对应问题 | 极小条件句建议（保留原克制语调） | 依赖的真实 Selector | 审批状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`DELTA-B1`** | `D24-08` 第 1 部分<br>`Marek` 完成 `SEA_CHEST` 且 `!HOLD2.resolved` 且 `!h2ShiftReportedAt1030` | **Gap B**：无 10:30 偏移时 Marek 完工 SC 缺少对应结算台词块 | 新增 2 句独立结算块：Marek 把轮机日志摊在海图桌上签了字。“海底阀箱彻底收尾了，船长——滤网和冷却水流在横摇里都稳得住。机舱这笔账算清了，明天不用再挂着它。” | `crew.MAREK.days['24'].current_task === 'SEA_CHEST'`, `cores.SEA_CHEST.resolved`, `!h2ShiftReportedAt1030` | `NEEDS USER APPROVAL` |
| **`DELTA-C1`** | `D24-02` 晨会<br>`HOLD2.resolved && !SEA_CHEST.resolved` | **Gap C**：原句把 `CLEAN_FILTER=DONE` 与 `reassignment.used=true` 写死捆绑，未覆盖 SC 未动的合法 Day 23 路径 | 拆分两处独立读取：<br>1. **Marek**：`[IF CLEAN_FILTER === 'DONE']`“二号货舱昨天收尾了。海底阀箱滤网已经清好，今天还差冷却水流核查。” / `[ELSE]`“二号货舱昨天收尾了。海底阀箱昨天还没动，今天可以把滤网和冷却水流一并做完。”<br>2. `[IF shared.reassignment.used === true]` 仅此时播报 Claire 改派已用完提醒。 | `cores.HOLD2.resolved`, `cores.SEA_CHEST.stages[CLEAN_FILTER].state`, `shared.reassignment.used` | `NEEDS USER APPROVAL` |
| **`DELTA-D1`** | `D24-06` 分支 1D<br>`Marek` 在 `SEA_CHEST` 且 `!HOLD2.resolved` 且 `!h2ShiftReportedAt1030` | **Gap D**：Sam 当日正在检查 Hold 2 时，Marek 不应说“二号货舱留到明早再看” | 拆分尾句：`[IF crew.SAM.days['24'].current_task === 'HOLD2']`“下面晃得比早上重，我稳着节奏把海底阀箱做完。二号货舱今天先让 Sam 下去查清楚，真要动工具加固再留到明早。” / `[ELSE]` 保留原句。 | `crew.SAM.days['24'].current_task`, `crew.MAREK.days['24'].current_task`, `!h2ShiftReportedAt1030` | `NEEDS USER APPROVAL` |
| **`DELTA-F1`** | `D24-06` 分支 `1A-Path B`<br>`HOLD2.resolved && Marek` 在 `SEA_CHEST` | **Path B 审计（新增）**：原句固定说“交班前能把二阶段做完”，仅适用于 Day 23 SC 中断（`CLEAN_FILTER=DONE`），不适用于 Day 23 SC 未动（`CLEAN_FILTER=NOT_DONE`） | `[IF CLEAN_FILTER === 'DONE']` 保留原已审定句（“……交班前能把二阶段做完。”）；<br>`[ELSE（开局未动，本日做全套）]` 仅改尾句为：“……阀箱外壳很稳，滤网清完后接着测水流，交班前能整项收尾。” | `d24Entry.cores.SEA_CHEST.stages[CLEAN_FILTER].state` | `NEEDS USER APPROVAL`（单独报批） |
| **`DELTA-F2`** | `D24-08` 分支 `1A-Path B`<br>`HOLD2.resolved && Marek` 完成 `SEA_CHEST` | **Path B 审计（新增）**：原句“不只是昨天挤出时间干完的那一半”与“不再挂着昨天的半截活”均预设 Day 23 中断；若 Day 23 SC 未动则穿帮 | `[IF d24Entry.CLEAN_FILTER === 'DONE']` 完整保留原已审定对白；<br>`[ELSE（Day 23 SC 未动，本日一次做完）]` 最小替换两处：Marek 报“滤网干净，冷却水流在整段横摇里都稳得住。整项活彻底签结了，船长。”收尾改为“机舱这块清干净了，干起活来到底舒坦些。开饭前我去倒杯热的。” | `d24Entry.cores.SEA_CHEST.stages[CLEAN_FILTER].state` | `NEEDS USER APPROVAL`（单独报批） |
| **`DELTA-E1`** | `D24-08`（1A-Path A / 1C）<br>`inspected === true && performers.length === 0` | **防御性兜底**：仅在异常/遗留存档丢失 `INSPECT_SUPPORTS.performers` 时防错归功，**非**常规 Day 23 路径 | 中性句：“二号货舱支架那六毫米的横向松动已经用木楔和螺栓打实了。我不敢说大海永远晃不动它，船长，但这种涌浪下它是动不了的。好了，开饭前我得去喝口热的。” | `cores.HOLD2.stages[INSPECT_SUPPORTS].performers` | `DEFENSIVE FALLBACK ONLY` |
| *~~`DELTA-A1`~~* | *已删除* | Gap A 不可达（`DEC-01` 关闭） | **移除，不实现** | — | `OBSOLETE / REMOVED` |
| *~~`DELTA-C2`~~* | *非必需* | Day 23 双 Core 全清不可达（`TC-05` 负向测试） | **不作为合法 Day 23 交接开场项** | — | `UNREACHABLE — NOT REQUIRED` |
