# Northlight: The Final Passage — Outer Pelagic Day 24–25
# Canonical State Mapping & Static QA Contract (Source-Verified Final · Step 2)

**版本**：V3.1.1 Step 2 Source-Verified State Mapping（仅覆盖 `OUTER_PELAGIC` Day 24–25；不含生产代码，不修改上游 V3.1.1 剧本/UX）  
**源码依据**：`Northlight_GitHub_Source_Verification_Addendum_2026-11-23.md`（对 `Wyx-nn/Northlight` 分支 `feature/canonical-campaign-state` 的授权静态审计；本修订未直接访问 GitHub，未运行自动化测试）。  
**架构原则**：
1. `VoyageCampaign`（`SCHEMA = 'northlight.campaign'`, `VERSION = 3`）为跨日唯一权威状态；`active()` 与 `playerView()` 返回克隆副本（`campaign-state.js:517–561`），**严禁**对快照直接写入，必须通过新增的受控变更命令/控制器提交。
2. 现有引擎场景路由 ID 为 `d24_outer` 与 `d24_inner`（`content/day23.js:226–253`，当前仅为试玩末尾预览）；文档中的 `D24-00`–`D25-08` 仅为**叙事节拍 ID（Authoring Beat IDs）**，并非仓库中已存在的 20 个引擎场景。
3. **交接防呆**：`campaign-state.js:493–530` 对 Day 23→24 交接执行一次性守卫；若交接被拒绝则不存入 Campaign State。未来可玩的 Day 24 入口必须显式阻断非法交接，不得退回预览图并假定状态已激活。

---

## 1. Canonical State 到叙事 Selector 精确映射表（26 项全量对齐）

> **状态分类严格限定**：`VERIFIED EXISTING` | `DERIVED — NOT IMPLEMENTED` | `NEW — NOT IMPLEMENTED` | `PROPOSED` | `OPEN`。

| Narrative Selector | 真实代码路径 / 建议新增路径 | 状态分类 | 性质（Selector / Mutation） | Type & Allowed Values | 写入时机 | 跨日持久性 | 知识门禁 / 关键约束 | 依据 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `routeId` | `state.voyage.route.id` | **`VERIFIED EXISTING`** | Read-only Selector | `'OUTER_PELAGIC' \| 'SHERRARD_SOUND'` | Day 23 路线承诺交接 | 永久只读 | 须同时满足 `state.voyage.route.committed === true` | `[campaign-state.js:133–214]` |
| `c23H2`（三态视图） | 派生自 `state.knowledge.hold2.inspected`、`state.cores.HOLD2.resolved` 与 `stages.find(s=>s.id==='TOOL_SECURE').state` | **`DERIVED — NOT IMPLEMENTED`**（源字段 `VERIFIED EXISTING`） | Read-only Selector | `'NOT_INSPECTED' \| 'INSPECTED_UNRESOLVED' \| 'TOOL_SECURED_RESOLVED'` | 随 `HOLD2` 阶段结算派生 | Day 23→26 | `playerViewOf`（`541–551`）未检前隐藏 `TOOL_SECURE`；严禁泄露 6 mm；忽略 `LEGACY_EXCLUDED` | `[campaign-state.js:151, 541–551]` |
| `c23H2.inspectedBy` | `state.cores.HOLD2.stages.find(s=>s.id==='INSPECT_SUPPORTS').performers` | **`VERIFIED EXISTING`** | State Mutation（Day 23 已有；Day 24 新增）/ Selector | `Array<'SAM' \| 'MAREK'>`（大写 ID） | Day 23 或 Day 24 完成 `INSPECT_SUPPORTS` 时 | Day 23→25 | 驱动 `D24-08` 归功；仅数组为空（历史缺损）时走防御兜底 `DELTA-E1` | `[campaign-state.js:264–275]` |
| `c23Sc` | `state.cores.SEA_CHEST.resolved` | **`VERIFIED EXISTING`** | State Mutation / Selector | `boolean` | `CLEAN_FILTER` 与 `CHECK_COOLING_FLOW` 均为 `'DONE'` 时 | Day 23→26 | 不允许单阶段完成即置 `true` | `[campaign-state.js:152, 284–290]` |
| `sc.stage1` | `state.cores.SEA_CHEST.stages.find(s=>s.id==='CLEAN_FILTER').state === 'DONE'` | **`VERIFIED EXISTING`** | Read-only Selector（源字段可受控变更） | `boolean`（底层 `'DONE' \| 'NOT_DONE' \| 'NOT_REQUIRED'`） | Day 23 结算或 Day 24 14:00/15:45/16:15 结算 | Day 23→25 | 已为 `'DONE'` 时绝不可重复清理；驱动 Gap C 与 Path B 条件句 | `[campaign-state.js:152, 284–290]` |
| `sc.stage2` | `state.cores.SEA_CHEST.stages.find(s=>s.id==='CHECK_COOLING_FLOW').state === 'DONE'` | **`VERIFIED EXISTING`** | Read-only Selector（源字段可受控变更） | `boolean` | Day 23/24/25 冷却水流核查完成时 | Day 23→25 | `c23Sc` 严格等价 `sc.stage1 && sc.stage2` | `[campaign-state.js:152, 284–290]` |
| `reassignmentRemaining` | 派生自 `state.shared.reassignment.allowance`、`used`、`first_day`、`last_day` | **`DERIVED — NOT IMPLEMENTED`**（源字段 `VERIFIED EXISTING`） | Read-only Selector | `integer (0 \| 1)` | Day 23/24 确认改派时置 `used = true` | Day 23→24 | 仅在 `first_day <= day <= last_day` 且 `!used` 时为 `1`；`D24-02` 须实读此项 | `[campaign-state.js:331–334; chart.js:1287–1310]` |
| `d23.northernStarAppt` | `state.commitments.some(c => c.id === 'commit_radio' && c.day === 24 && c.kind === 'RADIO_CHECK_IN')` | **`DERIVED — NOT IMPLEMENTED`**（源集合 `VERIFIED EXISTING`） | Read-only Selector | `boolean` | Day 23 `MF_RADIO` 结算写入 `commit_radio` | Day 23→24 | **不存在** `campaign.flags.d23NorthernStarAppt`；须按 status 核对 | `[campaign-state.js:179–182, 325–328]` |
| `d24.northernStarMsgReceived` | 拟新增 Day 24 事件与 `commit_radio` 履约结算字段 | **`NEW — NOT IMPLEMENTED`** | State Mutation | `boolean` | Day 24 06:30 判定并结算 `commit_radio` | Day 24→25 | 仅当 `d23.northernStarAppt === true` 才可为 `true` | `[SOURCE AUDIT 2.7]` |
| `samCanPassHold2` | 派生自 `state.crew.SAM.days['24'].current_task` 与 `HOLD2` 状态 | **`PROPOSED`**（需确认生产地点谓词） | Read-only Selector | `boolean` | Day 24 派工确认后派生 | 仅 Day 24 | 仅 `inspected && !resolved && current_task in [null, 'D24-SWELL']`；已移除不可达的 Sam 独修 `TOOL_SECURE` 分支 | `[SOURCE AUDIT 2.11; DEC-07]` |
| `h2ShiftTriggered` | 拟新增 Day 24 确定性情景事件结果记录 | **`NEW — NOT IMPLEMENTED`** | State Mutation | `boolean` | Day 24 10:30 门禁检查 | 仅 Day 24 | 前置门禁不满足强制 `false` | `[SOURCE AUDIT 3]` |
| `h2ShiftReportedAt1030` | 建议派生自已归档证据 `EV_D24_SAM_CARGO_NOTE`（避免重复布尔） | **`NEW — NOT IMPLEMENTED`** | Derived Selector / Evidence Mutation | `boolean` | 完成 `D24-05` 归档证据时 | 仅 Day 24 | 若 `false`，12:00 严禁再生偏移 | `[SOURCE AUDIT 3]` |
| `d24EtaReconciled` | 派生自新增 `O24-ETA` 记录：`resolved && signedDay === 24` | **`NEW — NOT IMPLEMENTED`** | Derived Selector | `boolean` | Day 24 16:15 签结 `O24-ETA` | Day 24→25 | **严格时间锁**：Day 25 16:15 补做绝不置此项为 `true` | `[SOURCE AUDIT 2.8, 3]` |
| `roughEtaWindow` | 无现存代码来源；拟挂于核定场景数据表或 `O24-ETA` 初始记录 | **`OPEN`** | Read-only Selector | `string \| null` | 场景配置/Day 23 交接 | Day 23→25 | 绝不复用 `state.voyage.deadline`（交付目标）；`null` 时 Branch B 走无数字诚实句 | `[SOURCE AUDIT 2.9; DEC-02]` |
| `reconciledEtaWindow` | 无现存代码来源；拟由 `O24-ETA` 签结时写入核定场景窗口 | **`OPEN`** | State Mutation / Selector | `string \| null` | `O24-ETA` 16:15 签结时 | Day 24→26 | 签结前强制 `null`；不虚构数字 | `[SOURCE AUDIT 2.9; DEC-02]` |
| `etaAuthorDisplay` | 派生自未来已签结 `O24-ETA` 记录的实际执行人 | **`NEW — NOT IMPLEMENTED`** | Derived Selector | `'Claire' \| '船长' \| '尚未核对'` | `O24-ETA` 签结时派生 | Day 24→26 | 未签结回退 `'尚未核对'` | `[SOURCE AUDIT 3]` |
| `etaSignedTimeDisplay` | 派生自未来已签结 `O24-ETA` 记录的实际签结时点 | **`NEW — NOT IMPLEMENTED`** | Derived Selector | `string` | `O24-ETA` 签结时派生 | Day 24→26 | 未签结回退 `'驶过 Point Meridian 前旧记录'` | `[SOURCE AUDIT 3]` |
| `etaStartedDay25Morning` | 派生自 `!d24EtaReconciled` 且 Day 25 `crew[*].days['25'].current_task === 'O24-ETA'` | **`NEW — NOT IMPLEMENTED`** | Derived Selector | `boolean` | Day 25 09:00 确认派工后 | 仅 Day 25 上午 | 11:30 仅初算，绝不视为已完成 | `[SOURCE AUDIT 3]` |
| `d25.recvActor` | 派生自 Day 25 确认唯一指派至 `O25-RECV` 的 `crew[ID].days['25']` | **`NEW — NOT IMPLEMENTED`** | Derived Selector | `'CLAIRE' \| 'CAPTAIN' \| null` | Day 25 09:00 确认派工 | Day 25 | `'CAPTAIN'` 时 Claire 绝不免费出场；`null` 进 `D25-05` | `[SOURCE AUDIT 3]` |
| `o25Recv` | 拟新增 `O25-RECV` 历史协商结果记录 | **`NEW — NOT IMPLEMENTED`** | State Mutation | `'A1' \| 'A2' \| 'B1' \| 'B2' \| 'C1' \| 'C2' \| 'NOT_CONTACTED'` | `D25-04` 或 `D25-05` 结束 | 仅持久化历史结果至 Day 26（**窗口过期后任务本身绝不自动延续为 Day 26 可派项**） | 仅 `'A1'` 使 `O25-RECV.resolved = true`；`NOT_CONTACTED` 零外部回电承诺 | `[SOURCE AUDIT 3; QA Corr 4]` |
| `day26Commitments` | 过滤 `state.commitments[]` 中 `day >= 26` 的类型化新承诺记录 | **`NEW — NOT IMPLEMENTED`**（复用 `VERIFIED EXISTING` 集合 `state.commitments[]`） | Derived Selector / Array Append | `Array<CommitmentRecord>` | `D25-04` 结束（`D25-05` 不追加） | Day 25→28 | **不存在** `campaign.commitments.day26` 对象；仅真实承诺写入 | `[SOURCE AUDIT 2.11, 3]` |
| `marekLockState` | 派生自 `mandatory_day === 25` 且未关闭的 C23 Core 数量 | **`DERIVED — NOT IMPLEMENTED`**（依赖 Day 25 推进） | Derived Selector | `'FREE' \| 'LOCKED_SINGLE' \| 'LOCKED_DUAL_CHOOSE'` | Day 25 入口派生 | 仅 Day 25 | 非 `'FREE'` 时 `D25-02` 生活区不出现 Marek 热点 | `[SOURCE AUDIT 2.8, 3]` |
| `sharedFilmRemaining` | 拟新增 `state.shared.photography.filmRemaining`（严禁放入 `voyage.resources`） | **`NEW — NOT IMPLEMENTED`**（已批设计，跨路线共享） | State Mutation | `integer (0..10)` | Day 23 初始 `10`（含 Day 23 拍摄扣减）；每次保存原子减 1 | Day 23→28 永不重置 | 须在 Day 23 交接前初始化，不可 Day 24 凭空重生 10 张 | `[SOURCE AUDIT 2.10]` |
| `messWallSlots` | 纯派生视图：`state.shared.photography.capturedPhotos` | **`DERIVED — NOT IMPLEMENTED`** | Read-only Selector | `Array<PhotoRecord>` | 随 `capturedPhotos` 追加自动投影 | Day 23→28 | 严禁维护第二份照片墙数组 | `[SOURCE AUDIT 2.10]` |
| `samPhotoTalkedD24` | 拟新增唯一规范字段（如 `state.shared.photography.callbacks.samPhotoTalkedD24`） | **`NEW — NOT IMPLEMENTED`** | State Mutation | `boolean` | `D24-10` 完成与 Sam 相机对话后置 `true` | Day 24→25 | **不存在** `campaign.flags`；严禁残留 `visitedSamD24Sunset` | `[SOURCE AUDIT 2.10, 3]` |
| `d24.assignments` | 派生自 `state.crew[CREW_ID].days['24']`（`confirmed_task` / `current_task`） | **`NEW — NOT IMPLEMENTED`**（复用 `VERIFIED EXISTING` 每人每日结构） | Derived Selector / Controlled Mutation | `Record<DayCrew, TaskId \| null>` | Day 24 09:00 确认派工（12:00 改派仅更新 Marek） | Day 24 | **不存在** `campaign.days[24].assignments`；未派为 `current_task: null` | `[SOURCE AUDIT 2.11, 3]` |

---

## 2. 源码核实后的架构缺口与 Shared Photography 接口（任务 6）

### 2.1 四项真实架构缺口（非虚构既有功能）
1. **`ARCH-01` — `O24-ETA` 跨日结转任务模型**：`campaign-state.js:388–391` 明确校验 `Daily Task` 必有 `carries_forward === false`。工程必须新增经验证的 **Carry-Forward Operational Task** 分类（或扩展 `VoyageCampaign` schema 至 v4）来承载 `O24-ETA` 与 `O25-RECV`，不得破坏现有 `MF_RADIO`/`WX_LOG` 的 Daily 不变量。
2. **`ARCH-02` — 受控变更控制器与 Day 25 日历交接**：`VoyageCampaign.active()` 返回只读副本；`task-lifecycle.js` 仅提供纯校验函数且 `DAY_TASK_DEFS = {}`。需新增受控 dispatch / midday-reassign / settle / advanceDay(24→25) 命令接口，创建 `state.crew[ID].days['25']`、推进 `state.voyage.day = 25` 并落地 Day 25 Marek 强制优先选择。
3. **`ARCH-03` — 统一共享摄影扩展（跨两条航线一次建成）**：现行 `state.shared` 仅含 `reassignment`、`morale`、`incidents`，且 `state.voyage.resources` 必须为空 `{}`。需新增 `state.shared.photography`（见下节），**从 Day 23 相机教程与 Day 23 拍摄起即写入同一库存**并在 Day 23→24 交接中持久化（附带回归测试保护冻结的 Day 23 结算）。
4. **`ARCH-04` — 引擎场景路由与交接守卫**：需将 `d24_outer` 从试玩末尾预览升级为受交接守卫保护的可玩 Day 24–25 流程，若 Day 23→24 交接被拒则显式阻断游玩。

### 2.2 Shared Photography 最小跨路线 Schema（`NEW — NOT IMPLEMENTED`）
```json
{
  "shared": {
    "photography": {
      "cameraIntroduced": true,
      "initialFilmCount": 10,
      "filmRemaining": 10,
      "capturedPhotos": [],
      "callbacks": {
        "samPhotoTalkedD24": false
      }
    }
  }
}
```
- **核心不变量**：`capturePhoto(spotId)` 原子校验 `filmRemaining > 0 && !capturedPhotos.some(p => p.spotId === spotId)`，成功时同步扣 1 并追加；`messWallSlots` 纯派生自 `capturedPhotos`；Day 23–28 跨日跨路线共享且永不重置；0 相纸仍可赏景、不扣士气；不设计 Sherrard Sound 独有景点。

---

## 3. 全程状态转移与静态 QA 矩阵（14 组 — `STATIC — NOT RUN`）

> **诚实声明**：本矩阵中**所有用例均未在本审计中运行**，统一标注 **`STATIC — NOT RUN`**，绝不报告任何测试通过。  
> **可达性与校验四层区分（QA Correction 1）**：任何负向/不可达用例均须严格区分：（a）**经实际 Day 23 结算流程不可达**；（b）**现行 `VoyageCampaign.validate()` 结构非法**；（c）**与合法玩法历史语义不一致**；（d）**需新增实现方能生效的防御性不变量**。不得假定现行 validator 自动拦截人工构造的语义矛盾状态，亦不得仅为跑通合成负向测试而擅自新增全局校验规则。

| Case ID | 测试类型与覆盖焦点 | 输入与操作组合 | 预期状态与契约行为 | 执行状态 |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | 正向 · 标准 1B 改派 | D23 `H2=INSPECTED(['SAM'])`, `SC=PENDING(S1/S2 NOT_DONE)`, `reassignment.used=false`；D24 派 `MAREK→SC`, `SAM→null`；10:30 偏移；12:00 改派 | 14:00 `CLEAN_FILTER='DONE'` → 14:10 转 H2 → 17:30 `TOOL_SECURE='DONE'`、`HOLD2.resolved=true`；`reassignment.used=true`；D25 锁 Marek 做 `CHECK_COOLING_FLOW` | `STATIC — NOT RUN` |
| **TC-02** | **玩法可达性 · Gap A 不可达证明（Correction 1）** | 遍历/驱动**实际 Day 23 派工、午间改派（`decideRevision`）、终结结算（`resolveEnd`）与 Day 23→24 交接**，尝试产生 `CLEAN_FILTER='DONE' & CHECK_COOLING_FLOW='NOT_DONE' & reassignment.used=false` | 证明该组合**经实际 Day 23 结算不可达**（语义与合法历史不一致；现行 `validate()` 未必拦截人工伪造 JSON，不宣称现行 validator 必拒，亦不为此新增全局校验规则）；Gap A 保持关闭，不引入 `DELTA-A1` | `STATIC — NOT RUN` |
| **TC-03** | 正向 · Gap B + Gap D 独立聚合 | D23 `H2=NOT_INSPECTED`, `SC=PENDING`；D24 派 `SAM→HOLD2` + `MAREK→SEA_CHEST` | 10:30 不触发 `D24-05`；12:00 1D 走 `DELTA-D1`（不说“明早再看 H2”）；`D24-08` 依次独立结算 `SEA_CHEST` 完工（`DELTA-B1`）与 Sam `INSPECT_SUPPORTS` 完成（`HOLD2.resolved=false`） | `STATIC — NOT RUN` |
| **TC-04** | 正向 · Gap C + Path B（H2 已解、SC 未动） | D23 `H2=RESOLVED`, `SC=PENDING(S1/S2 NOT_DONE)`, `reassignment.used=false`；D24 派 `MAREK→SEA_CHEST` | `D24-02` 按 `DELTA-C1` 不说“S1 已清/改派已用”；`D24-06` 与 `D24-08` 1A-Path B 按 `DELTA-F1`/`DELTA-F2` 不谎称“昨天干完了一半” | `STATIC — NOT RUN` |
| **TC-05** | **玩法可达性 · Day 23 双 Core 全清不可达（Correction 1）** | 驱动**实际 Day 23 派工、改派与终结结算流程**（Marek 每日单主派遣），验证所有合法 Day 23 组合的最终交接态 | 证明 `HOLD2.resolved && SEA_CHEST.resolved` **经实际 Day 23 结算不可达**（属历史语义不可达，不宣称现行 `validate()` 自动拒绝人工构造的双清 JSON，不新增全局校验规则）；不要求 `DELTA-C2` 作常规开场 | `STATIC — NOT RUN` |
| **TC-06** | 正向/防御 · Gap E 真实归功 | (a) D23 `H2=NOT_INSPECTED`，D24 仅派 `MAREK→HOLD2`；(b) 遗留缺损存档 `inspected=true, performers=[]` | (a) 走 V3.1.1 Marek 独立检查加固变体；(b) 仅在缺损时走 `DELTA-E1` 中性兜底；绝不虚构 Sam 发现 | `STATIC — NOT RUN` |
| **TC-07** | 正向 + 负向 · Hold 2 容量 2 与资格边界（Correction 2） | 分别测试合法两人队（`SAM+MAREK`、`SAM+CAPTAIN`[仅未检时]、`MAREK+CAPTAIN`）与非法队伍（`SAM+MAREK+CAPTAIN` 超容量、`CAPTAIN` 单人、仅剩 `TOOL_SECURE` 时 `SAM`/`SAM+CAPTAIN`） | 三类合法两人队通过 `cap=2` + `needsOneOf` 且各耗 `primary_used`；`SAM+MAREK+CAPTAIN`、单人 `CAPTAIN` 及缺 `MAREK` 的 `TOOL_SECURE` 队伍均被 `validatePlan` 拒绝 | `STATIC — NOT RUN` |
| **TC-08** | 正向 · Day 25 双到期优先选择 | D24 结束后 `HOLD2` 与 `SEA_CHEST` 均未解；D25 `LOCKED_DUAL_CHOOSE`，船长选 Marek 先做 `SEA_CHEST` | `D25-06` 签结 `SEA_CHEST`，`HOLD2` 留逾期队列进 Day 26；零未批准货损或扣士气 | `STATIC — NOT RUN` |
| **TC-09** | 正向 · Day 25 A1（`CLAIRE`） | D24 签结 `O24-ETA`；D25 派 `CLAIRE→O25-RECV`，走 Branch A → A1 | Claire 全程口播；`O25-RECV=RESOLVED`；向 `state.commitments[]` 追加 `DAY26_ETA_REVIEW_CALL` 与 `PROMPT_NOTICE_ON_MATERIAL_SHIFT`；`pierCalloutTimeLocked=false` | `STATIC — NOT RUN` |
| **TC-10** | 正向 · Day 25 B1（`CAPTAIN` + 晨间补 ETA） | D24 未做 ETA；D25 派 `CAPTAIN→O25-RECV` + `CLAIRE→O24-ETA`；`roughEtaWindow=null` | Claire 不出场 `D25-04`；Branch B 走无数字诚实句 + 坦承今早刚开工；16:15 补完 ETA 不倒灌 11:30 | `STATIC — NOT RUN` |
| **TC-11** | 正向 · Day 25 无电台（`D25-05`） | D25 无人派 `O25-RECV` | 走 `D25-05` 静默跳过；`O25-RECV=UNRESOLVED`，`state.commitments[]` 不追加任何回电承诺 | `STATIC — NOT RUN` |
| **TC-12** | 正向 · SWELL 与 ETA 独立 + 因果锁 | D24 仅派 `CLAIRE→O24-ETA`（未派 `D24-SWELL`） | `O24-ETA` 16:15 正常签结，`supportingEvidenceIds` 不含 `EV_D24_SWELL_OBS`；D25 仍可进 Branch A | `STATIC — NOT RUN` |
| **TC-13A** | **合成边界测试 · 共享相纸 `1 → 0` 耗尽（Correction 3）** | **合成状态夹具**（非已验证 Day 23 玩家路径）：直接构造 `filmRemaining = 1` 进入 Day 24，拍 `PHOTO_D24_DAWN_FULMARS` 后再点日落点与 `D25-07` Sam | 原子扣至 0 并投影至 `messWallSlots`；0 张时日落点仍可免费赏景不扣士气；Sam 走 `0 张` 句（**不虚构 Day 23 九处景点**） | `STATIC — NOT RUN` |
| **TC-13B** | **真实集成测试 · Day 23→24 共享相纸交接（Correction 3）** | 使用 Day 23 **实际已批准并实现的**摄影教程与景点拍摄（0..k 张），经真实 Day 23→24 交接进入 Day 24 | 交接后 `state.shared.photography.filmRemaining === 10 - k` 且 `messWallSlots` 包含 Day 23 已拍照片，绝不在 Day 24 重置为 10 | `STATIC — NOT RUN` |
| **TC-14** | 正向 · 零探索纯主线 + 交接守卫 | (a) 跳过全部自由探索；(b) 非法未终结 Day 23 进入 `d24_outer` | (a) `samPhotoTalkedD24=false`，零阻断完结 Day 24–25；(b) 交接守卫显式阻断可玩 Day 24 入口 | `STATIC — NOT RUN` |
