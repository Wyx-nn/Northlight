# Northlight: The Final Passage — Outer Pelagic Day 24–25
# Canonical Task Contract (Source-Verified Final · Step 2)

**版本**：V3.1.1 Step 2 Source-Verified Revision（仅覆盖 `OUTER_PELAGIC` Day 24–25；不含生产代码，不修改上游 V3.1.1 剧本/UX 文档）  
**权威源码依据**：`Northlight_GitHub_Source_Verification_Addendum_2026-11-23.md`（对私有仓库 `Wyx-nn/Northlight` 分支 `feature/canonical-campaign-state` 的授权静态源码审计；本修订**未直接访问 GitHub，亦未执行任何自动化测试**）。  
**工程准入结论**：**`NOT READY FOR COMPLETE DAY 24–25 IMPLEMENTATION`**（访问与可达性阻断 `DEC-00`/`DEC-01`/`DEC-04`/`DEC-06` 已关闭；可分阶段启动已批准基础层与只读 selector 脚手架，但完整玩法实现仍受限于新架构扩展与未批准内容/ETA 数据，详见文件三）。

---

## 0. 输入与依据声明（Verification Basis）

| 输入来源 | 角色与核实范围 | 采信标注 |
| :--- | :--- | :--- |
| `Northlight_GitHub_Source_Verification_Addendum_2026-11-23.md` | 实际代码事实最高依据（含 `campaign-state.js` SHA `6fbf93f3...`、`task-lifecycle.js` SHA `78f76e23...`、`day23.js` SHA `7f118034...`、`chart.js` SHA `913baca0...` 及测试静态审查） | `[SOURCE AUDIT]` |
| `Northlight_Outer_D24_D25_Full_Merged_Script_V3_1_1.md` & `Narrative_Ux_V3_1_1.md` | 已审定玩家剧情节拍与对白权威文本（本轮不重写） | `[V3.1.1 Script/UX]` |
| 前版 Step 2 文档（`v3_1_1`） | 作为修订基线与历史审计对照 | `[PRIOR STEP 2]` |

> **状态标签规范**：`VERIFIED EXISTING`（现行仓库已有代码）；`DERIVED — NOT IMPLEMENTED`（可从既有字段派生但尚未编码实现）；`NEW — NOT IMPLEMENTED`（Day 24–25 新增持久状态/机制，仓库尚未实现）；`PROPOSED`（设计提案，待批）；`OPEN`（内容或数值未定）。绝不对未来 Day 24–25 schema 笼统标注 `VERIFIED`。

---

## 1. Canonical Task Catalog（任务 1 — 源码对齐版）

### 1.1 概念分离与仓库现状边界
1. **三层状态严格分离**：`Assignment Completed`（当日主派遣完成）≠ `Core / Task Resolved`（最终关闭条件达成）≠ `Outcome Quality / External Commitments`（证据引用质量与外部承诺）。
2. **现行仓库架构现状** `[SOURCE AUDIT: campaign-state.js:140–154, 380–393; task-lifecycle.js:19–21, 73]`：
   - 现有 `VoyageCampaign` 为 Schema `northlight.campaign` v3；`active()` 与 `playerView()` 返回克隆副本，**尚无** Day 24–25 派工结算或跨日推进的受控变更 API。
   - `src/gameplay/task-lifecycle.js` 为纯函数模块，`const DAY_TASK_DEFS = {}` 为空；仅标记 `MANDATORY_TODAY`/`OVERDUE`，**尚未实现**自动锁人或结算。
   - `campaign-state.js:388–391` 强制校检 `Daily Task` 的 `carries_forward === false`（且仅注册了 Day 23 的 `MF_RADIO` 与 `WX_LOG`）。因此 **`O24-ETA` 严禁直接注册为现有 `daily` 类型**，必须设计并批准新的可跨日结转（Carry-Forward Operational）任务类型或兼容扩展。

### 1.2 正式可派遣任务总表（Outer Pelagic Day 24–25）

| 字段 | `C23-H2`（`state.cores.HOLD2`） | `C23-SC`（`state.cores.SEA_CHEST`） | `D24-SWELL`（外海涌浪比对观测） | `O24-ETA`（航程进度与 ETA 核对） | `O25-RECV`（北光站接收协调） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **实现状态** | `VERIFIED EXISTING`（Core 定义与 Day 23 结算已有；Day 24–25 结算为 `NEW — NOT IMPLEMENTED`） | `VERIFIED EXISTING`（Core 定义与 Day 23 结算已有；Day 24–25 结算为 `NEW — NOT IMPLEMENTED`） | `NEW — NOT IMPLEMENTED`（须注册至 Day 24 每日任务） | `NEW — NOT IMPLEMENTED`（**不可复用现有 `daily`**，须建可跨日 Operational 类型） | `NEW — NOT IMPLEMENTED`（Day 25 定时电台任务） |
| **类别** | Core（Day 23 继承，三日生命周期）`[SOURCE AUDIT: campaign-state.js:150–154]` | Core（Day 23 继承，三日生命周期）`[SOURCE AUDIT: campaign-state.js:150–154]` | Daily（仅 Day 24 有效，`carries_forward: false`）`[V3.1.1 Script]` | Carry-Forward Operational（Day 24 开，未完延至 Day 25）`[V3.1.1 Script]` | Operational / Timed Radio Window（Day 25 11:30 ST）`[V3.1.1 Script]` |
| **首次出现 / 可用日 / 到期日** | Day 23 / Day 23–25 / Day 25（第 3 天强制优先） | Day 23 / Day 23–25 / Day 25（第 3 天强制优先） | Day 24 / 仅 Day 24 / Day 24 日终过期 | Day 24 / Day 24–25 / 无强制锁人（影响 Day 25 11:30 依据） | Day 25 / 仅 Day 25 11:30 窗口 / 错过则转未联络 |
| **真实阶段（Stages）** | `INSPECT_SUPPORTS`（查明 6 mm 支架横向松动）<br>`TEMPORARY_SECURE`（**OPTIONAL；never owed**）<br>`TOOL_SECURE`（Marek 必做工具加固）`[SOURCE AUDIT: campaign-state.js:151]` | `CLEAN_FILTER`（S1：滤网清理复装）<br>`CHECK_COOLING_FLOW`（S2：横摇下冷却水流核查）`[SOURCE AUDIT: campaign-state.js:152]` | 单阶段：`OBSERVE_SWELL`（本船横摇/涌浪观测与分栏比对）`[NEW]` | 单阶段：`RECONCILE_ETA`（核对航程余程并签结预计窗口）`[NEW]` | 单阶段：`RADIO_NEGOTIATION`（11:30 双轮双向协商）`[NEW]` |
| **资格人员与角色** | `SAM`（lead）、`MAREK`（heavy work）、`CAPTAIN`（**assist only**）；`needsOneOf: ['SAM','MAREK']` `[SOURCE AUDIT: day23.js:778–785]`<br>*注：当仅剩 `TOOL_SECURE` 时，须有 `MAREK`；`SAM` 不可独自完成 `TOOL_SECURE`（`task-lifecycle.js:73–74, 136–150`）。* | 仅 `MAREK`（`specialist`）`[SOURCE AUDIT: day23.js:786–790]` | `CLAIRE` / `CAPTAIN` / `SAM`（货舱附近摇晃观察）`[V3.1.1 Script]` | `CLAIRE` / `CAPTAIN` `[V3.1.1 Script]` | `CLAIRE` / `CAPTAIN`（执行者独占电台）`[V3.1.1 Script]` |
| **同任务容量（Capacity）** | **`2`**（`VERIFIED EXISTING` `[SOURCE AUDIT: day23.js:778]`）。<br>**合法两人队**：`SAM+MAREK`、`SAM+CAPTAIN`（仅限 `INSPECT_SUPPORTS` 未完时）、`MAREK+CAPTAIN`。<br>**非法队伍（必拒）**：`SAM+MAREK+CAPTAIN`（超容量 `cap=2`）、`CAPTAIN` 单人（违反 `needsOneOf` 与 assist-only）、仅剩 `TOOL_SECURE` 时的 `SAM` 单人或 `SAM+CAPTAIN`（缺 `MAREK`）、`CLAIRE`（无资格）。 | **`1`**（`VERIFIED EXISTING` `[SOURCE AUDIT: day23.js:786]`） | `1` `[PROPOSED]` | `1` `[PROPOSED]` | `1` `[V3.1.1 Script]` |
| **单人派遣成本** | 1 项当日主派遣（`crew[ID].days[day].primary_used = true`） | 1 项当日主派遣 | 1 项当日主派遣 | 1 项当日主派遣 | 1 项当日主派遣 |
| **开工 / 首次可用 / 完成时间** | 09:00 开工；常规 15:45 结算；Day 24 12:00 合法改派（14:10 转入）于 **17:30** 结算 | 09:00 开工；常规 15:45 或坚守 16:15 结算；合法改派于 **14:00** 签结 `CLEAN_FILTER` | 09:00 开工；**15:30** 归档 | 09:00 开工；**16:15** 签结（Day 25 上午开工者 11:30 仅初算，16:15 才签结） | 09:00 排班；**11:30 ST** 触发并当场结算 |
| **证据产出** | `INSPECT_SUPPORTS`：更新 `knowledge.hold2.inspected` 与 `performers[]`；`TOOL_SECURE`：加固记录（不复原货箱位置，不证箱内完好） | `CLEAN_FILTER`：轮机日志红笔 S1 记录；`CHECK_COOLING_FLOW`：签字完结 | `EV_D24_SWELL_OBS` `[NEW]` | `EV_D24_ETA_LOG`（记录完成者、签结时点、已核实窗、引用证据 IDs）`[NEW]` | 通信结果记录（`A1`–`C2` / `NOT_CONTACTED`）+ `state.commitments[]` 新条目 `[NEW]` |
| **关闭条件（Resolved）** | **仅当 `TOOL_SECURE.state === 'DONE'`**（`TEMPORARY_SECURE` 为可选，永不阻断关闭；Sam 单独完成 `INSPECT_SUPPORTS` 不关闭 Core） | **仅当 `CLEAN_FILTER` 与 `CHECK_COOLING_FLOW` 均为 `'DONE'`** | 当日完成即关闭；日终自动过期 | `RECONCILE_ETA` 签结即关闭（Day 24 或 Day 25 16:15） | **仅当 Branch A1 站方正式接受可执行协调安排**；其余均 `UNRESOLVED` |
| **跨日保留** | 未关闭则保留各 stage `.state` 与 `.performers[]` 进次日；Day 25 强制优先 | 未关闭则保留 `CLEAN_FILTER`/`CHECK_COOLING_FLOW` 进次日；Day 25 强制优先 | 任务本体日终过期；已产出证据永久保留 | 任务本体延续至 Day 25；已完成证据跨日供 Day 25–26 使用 | **仅保留未关闭历史结果**与真实承诺至 Day 26；**Day 25 11:30 窗口过期/错过/拒接后，`O25-RECV` 绝不自动延续为 Day 26 可派任务**（若后续批准 Day 26 跟进，须作为独立新任务） |
| **未派后果** | Day 24 未解→Day 25 锁 Marek；Day 25 双到期未先选→进逾期队列带入 Day 26（后果 `DAY26–28 DEFERRED`） | 同左 | 丧失当日实测对比证据，无自动数值惩罚 | Day 25 11:30 无已核实 ETA（走 Branch B/C） | `D25-05` 静默错过，`O25-RECV = UNRESOLVED`，**零外部回电承诺** |

> **Day 24 卡片与继承资格核对提示**：`content/day23.js:778–785` 保留了 `CAPTAIN: 'assist only'` 的继承资格。`D24-04` 卡片文案中未显式列出 Captain 协助 Hold 2 属于 UI/文案摘要简化，**并非**对共享规则的授权删除；工程实现须严格沿用 `task-lifecycle.js` 的 `requirements` 校验逻辑。同时，Day 23 已关闭的 `MF_RADIO` 与 `WX_LOG` 在 Day 24–25 必须保持关闭状态，不得重新打开。

---

## 2. 派遣合法性、静态可达性修正与独立结算聚合（任务 3）

### 2.1 经源码证实关闭的虚幻阻断与可达性边界
1. **Gap A / `DEC-01` 已关闭（不可达）** `[SOURCE AUDIT: day23.js:1320–1323, 1366–1369; chart.js:1283–1315; campaign-state.js:284–294, 331–334]`：
   - 经静态源码证明，Day 23 终结结算时 `SEA_CHEST` 仅可能为 `PENDING`（S1/S2 均 `NOT_DONE`）、`COMPLETED`（均 `DONE`）或 `INTERRUPTED`（S1 `DONE` / S2 `NOT_DONE`）。
   - `INTERRUPTED` **唯一成因**是 Day 23 午间将 Marek 从 `SEA_CHEST` 调离，此操作必然消耗全局改派配额（`shared.reassignment.used = true`）。
   - 因此，**“Day 24 开局 `CLEAN_FILTER = DONE`、`CHECK_COOLING_FLOW = NOT_DONE` 且 `reassignment.used = false`”经由实际 Day 23 玩法流程不可达**，不需要引入 `DELTA-A1` 或新的 S2 中断机制。
   - **可达性 ≠ 现行校验器拦截（QA Correction 1）**：现行 `VoyageCampaign.validate()` 并未实现全量历史可达性校验，**不得宣称**人工伪造的该状态必然被现行 validator 或 handoff 守卫拒绝。`TC-02` 须通过运行真实 Day 23 派工、结算与交接流程证明其不可达，而非为此新增全局校验规则。
2. **Day 23 双 Core 全清经实际玩法不可达** `[SOURCE AUDIT: day23.js:1276–1371]`：
   - `HOLD2` 与 `SEA_CHEST` 均需 Marek 完成专业阶段，而 Marek 每日仅 1 项主派遣（调离 SC 会导致 SC S2 未完）。故合法 Day 23 终结流转不可能产出 `HOLD2.resolved && SEA_CHEST.resolved`（`DELTA-C2` 非有效 Day 23 交接必需项；但 Day 24 结束时两者可双双解决，Day 25 正常支持 `marekLockState = 'FREE'`）。同理，**不得宣称**现行 validator 必然拦截人工伪造的双清状态；`TC-05` 改为基于实际 Day 23 流程的可达性测试。
3. **Hold 2 发现归功（`DEC-06` / Gap E）已有源码字段** `[SOURCE AUDIT: campaign-state.js:264–275]`：
   - `state.cores.HOLD2.stages.find(s => s.id === 'INSPECT_SUPPORTS').performers` 已记录大写成员数组（`['SAM']`、`['MAREK']` 或 `['SAM','MAREK']`）。无需新建平行溯源字段；`DELTA-E1` 仅作历史数据缺失时的防御性兜底。
4. **未检 Hold 2 隐藏缺陷与 `LEGACY_EXCLUDED` 边界** `[SOURCE AUDIT: campaign-state.js:118–123, 160–168, 275–282, 541–551]`：
   - `playerViewOf` 在未检查前自动隐藏 `TOOL_SECURE`，Day 24 必须延续此知识门禁。
   - 代码中的 `LEGACY_EXCLUDED` 仅为教学/测试兼容的旧无松动状态，严禁在正常游玩中引入“检查无缺陷”分支。

### 2.2 四人主派遣与 `D24-08` 独立作业结果聚合（Gap B & Gap D）
- **主派遣与未派遣表示**：四人白班（`CAPTAIN`, `CLAIRE`, `MAREK`, `SAM`）记录位于 `state.crew[CREW_ID].days[String(day)]`；剧本中的 `RESERVE` 在规范记录中对应 **`current_task: null`**（未分配），非独立任务 ID `[SOURCE AUDIT: Section 2.11]`。
- **`D24-08` 独立聚合队列**（解决 Gap B）：严禁将不同船员当日完成的独立任务写成互斥 `if / else if`。`D24-08` 按以下顺序独立展示并结算：
  1. **Marek 维修槽**：`C23-H2` 早班加固（15:45，按 `INSPECT_SUPPORTS.performers` 归功） / `C23-SC` 常规完工（15:45，含 `1A-Path B` 与 Gap B 无偏移通用完工 `DELTA-B1`） / `C23-SC` 1B 坚守（16:15） / `C23-H2` 1B 合法改派（17:30） / `null`（未排维修）。
  2. **Sam 独立检查槽**：当 `d24Entry.knowledge.hold2.inspected === false` 且 Day 24 Sam 参与 `HOLD2` 检查且 Marek 未同修 `HOLD2` 时，独立播报 Sam 查出 6 mm 支架横向松动并留粉笔基线（`INSPECT_SUPPORTS = DONE`, `TOOL_SECURE = NOT_DONE`, `resolved = false`），即使 Marek 同日完成 `SEA_CHEST` 亦依次独立呈现。
  3. **`D24-SWELL` 结算槽**（15:30，若当日完成）。
  4. **`O24-ETA` 结算槽**（16:15，若当日完成）。

### 2.3 `samCanPassHold2` 可执行谓词（已移除不可达的 Sam 独修 `TOOL_SECURE` 分支）
根据源码核实 `[SOURCE AUDIT: Section 2.11; task-lifecycle.js:73–74, 136–150]`：当 Hold 2 已检查但未加固（仅剩 `TOOL_SECURE`）时，**Sam 无法被独自派往 `HOLD2`**（因无法满足剩余专业阶段）。因此 10:30 经过货舱的合法谓词修正为 `[PROPOSED — NEEDS USER APPROVAL (DEC-07)]`：
```text
samCanPassHold2(state, day = 24) :=
    state.knowledge.hold2.inspected === true
    AND state.cores.HOLD2.resolved === false
    AND state.crew.SAM.days['24'].current_task in [null, 'D24-SWELL']
```
- **说明**：`current_task === null`（待命/机动）与 `current_task === 'D24-SWELL'`（货舱附近摇晃观察）均与 10:30 巡过二号货舱空间一致；若 Sam 与 Marek 一同被派往 `HOLD2` 正在开工加固，则 `current_task === 'HOLD2'`，不触发“顺路发现未加固偏移”。

---

## 3. 证据时序、ETA 场景数据契约与他船报告（任务 4）

### 3.1 证据因果与三项独立状态
- `D24-SWELL completed`、`O24-ETA reconciled`、`O24-ETA supportingEvidenceIds[]` 三者严格独立。
- **时间因果门禁**：仅 `evidence.archivedAt <= o24Eta.signedAt` 的已归档证据可被 `O24-ETA` 引用（Day 24 15:30 归档的 `EV_D24_SWELL_OBS` 可被 16:15 签结的 `O24-ETA` 合法引用）。
- **`F/V Northern Star` 06:30 通联**：预约事实来自 `VERIFIED EXISTING` 集合 `state.commitments[]` 中的 `id: 'commit_radio'`（`day: 24, time: '06:30', kind: 'RADIO_CHECK_IN', with: 'F/V Northern Star', status: 'PENDING'`）`[SOURCE AUDIT: campaign-state.js:179–182, 325–328]`；实际收报事件 `d24.northernStarMsgReceived` 为 `NEW — NOT IMPLEMENTED`；具体涌浪/气压读数仍保持 **`OPEN — CONTENT CONFIRMATION`（`DEC-05`）**。

### 3.2 ETA 场景数据契约（`DEC-02` 仍为 `OPEN`）
- 源码核实确认：`state.voyage.deadline`（`{day: 28, time: '07:30', time_basis: 'ST'}`）**仅为合同交付义务**，绝非预计到达窗口；`state.voyage.resources` 校验强制为空 `{}`；仓库中**不存在**任何已批准的 `roughEtaWindow`、`reconciledEtaWindow` 或航速模拟器 `[SOURCE AUDIT: campaign-state.js:137–138, 360–362; content/meta.js:45–57]`。
- 在用户批准具体场景数值前，保留有限场景数据契约（全部数值标 **`OPEN — NEEDS USER APPROVAL`**，不生成虚假数字 ETA）：
  - `deliveryTarget`：`state.voyage.deadline`（固定 `Day 28 · 07:30 ST`）
  - `roughEtaWindow`：`string | null`（`OPEN`；为 `null` 时 UI 提示无具体窗口，Branch B 走不含具体数字的诚实句式）
  - `reconciledEtaWindow`：`string | null`（`OPEN`；仅 `O24-ETA` 签结后赋值）

---

## 4. Day 25 电台结果与外部承诺转移矩阵（任务 5）

> 所有 Day 26 新承诺均作为带 `id`、`kind`、`day`、`source`、`status` 的类型化对象追加至 **`VERIFIED EXISTING` 数组 `state.commitments[]`**，绝不新建平行对象 `campaign.commitments.day26` `[SOURCE AUDIT: Section 2.11]`。  
> 始终保持 **`O25-RECV = RESOLVED`（站方接受可执行协调安排）≠ `pierCalloutTimeLocked`（码头具体到岗时刻须待 Day 26 复核定细）**。

> **Day 25 电台窗口过期后的五重语义边界（QA Correction 4）**：（1）**持久化历史结果**：Day 25 结束时保留 `O25-RECV` 实际结果（含未关闭态 `A2/B1/B2/C1/C2/NOT_CONTACTED`）；（2）**Day 25 可用性**：`O25-RECV` 仅在 Day 25 派工板可派；（3）**11:30 窗口一次性**：错过或拒接的 Day 25 11:30 电台窗口**绝不自动保留为 Day 26 可派任务**；（4）**Day 26 跟进任务**：若未来批准 Day 26 联络，属于独立的新任务（本阶段不设计 Day 26 玩法或严重后果）；（5）**真实外部承诺**：仅在真实约定时写入 `state.commitments[]`，未联络绝不伪造外部回电承诺。

| 分支 | `d25.recvActor` | 11:30 可用 ETA（严禁下午倒灌） | 站方接受协调安排 | `O25-RECV` Resolved | `pierCalloutTimeLocked` | 追加至 `state.commitments[]` 的新记录（`NEW`） | `D25-08` 日志呈现 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A1** | `CLAIRE` / `CAPTAIN` | `d24EtaReconciled === true` | **是** | **RESOLVED** | `false` | `DAY26_ETA_REVIEW_CALL`（`day: 26`）+ `PROMPT_NOTICE_ON_MATERIAL_SHIFT`（`day: 26..27`） | 已达成接船协调协议，具体到岗待 Day 26 复核定细；列明两项独立提醒 |
| **A2** | `CLAIRE` / `CAPTAIN` | `d24EtaReconciled === true` | 否 | `UNRESOLVED`（暂定） | `false` | `DAY26_ROSTER_CALLBACK`（`day: 26`） | 仅暂定预留，人手未确认；明晚定排班前须回电 |
| **B1** | `CLAIRE` / `CAPTAIN` | `d24EtaReconciled === false` | 否 | `UNRESOLVED`（暂定） | `false` | `DAY26_ROSTER_CALLBACK`（`day: 26`） | 仅暂定预留，人手未确认；明晚须带更新窗口回电 |
| **B2** | `CLAIRE` / `CAPTAIN` | `d24EtaReconciled === false` | 否 | `UNRESOLVED`（未确认） | `false` | 无新增回电承诺 | 已通话未达成安排；未约定回电，明日须主动联络 |
| **C1** | `CLAIRE` / `CAPTAIN` | 任意 | 否 | `UNRESOLVED`（暂定） | `false` | `DAY26_ROSTER_CALLBACK`（`day: 26`） | 仅暂定预留，人手未确认；明晚定排班前须回电 |
| **C2** | `CLAIRE` / `CAPTAIN` | 任意 | 否 | `UNRESOLVED`（未确认） | `false` | 无新增回电承诺 | 已通话未达成安排；未约定回电，明日须主动联络 |
| **`D25-05` 未联络** | `null` | 不适用 | 否 | `UNRESOLVED`（未联络） | `false` | **零外部回电承诺** | 今日尚未联络北光站，接船安排悬空，无约定回电 |

---

## 5. Random Operational Task 候选池（任务 7 — 仅候选，不入主线）

源码审计已证实 `src/gameplay/task-lifecycle.js:19–21, 73` 中 `const DAY_TASK_DEFS = {}` 为空，现行仓库并无已批准的 Day 24–25 随机运营任务生成器。现有 4 个 Ambient Storylets 与 10:30 条件观察均非派工任务。以下 3 个候选保持 **`CANDIDATE — NOT APPROVED`**，不设概率与数值惩罚，**不插入当前正式主线**（详见 `DEC-08`）：

| 候选 ID & 名称 | 状态 | 资格人员 | 为何值得全日主派遣与筹备价值 | 真实机会成本 | 与 ETA/SWELL/RECV 重叠 / 假事故检查 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`CAND-D24-COLDCHAIN-AUDIT`**<br>医疗补给冷链与保温余量核查 | `CANDIDATE — NOT APPROVED` | `SAM` / `CAPTAIN` | 人工盘点高价值医疗/科研物资保温余量，为 Day 25–26 抵达窗口提供货物容忍度实测依据。 | Day 24 与 Sam 查 Hold 2 或 Captain 做 `O24-ETA` 竞争主派遣。 | 零重叠；常态专业盘点，无假事故。 |
| **`CAND-D24-HF-ANTENNA`**<br>高频电台天线与接地例行检修 | `CANDIDATE — NOT APPROVED` | `CLAIRE` / `MAREK` | 高纬盐雾下登台清理接头与测阻，为 Day 25–26 远距离通联与气象传真提供设备保障。 | Day 24 与 Claire（`O24-ETA`/`D24-SWELL`）或 Marek（旧 Core）竞争。 | 零重叠；预防性保养，不设强制断联惩罚。 |
| **`CAND-D25-BERTH-PREP`**<br>前甲板靠泊缆具与卸货清单预整理 | `CANDIDATE — NOT APPROVED` | `SAM` / `MAREK`（若 `FREE`） | 抵港前两天提前清点吊索、系泊缆与交接单，提升 Day 26–28 靠泊准备度。 | 为 Day 25 空闲人力提供真实选择而不必编造突发故障。 | 零重叠；常规抵港准备，无假事故。 |
