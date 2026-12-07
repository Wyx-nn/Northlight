# Northlight — Outer Pelagic Day 24–25 · V3.2 Scene Integration Contract

**交付定位**：配套 `Northlight_Outer_D24_D25_Full_Player_Script_V3_2_Integration.md` 的工程落地说明。**完整玩家对白以剧本文件为准**；此契约定义什么时候显示、点击什么、谁执行、何时结算、如何存档。可立即开始编写场景引擎、交互、选择、UI 与测试；数值/具体通报在未审批前必须走下述安全回退，不能自行生成。

**共享规则正式决定（用户批准，2026-11-23）**：Day 25 是 **Mandatory Assignment Enforcement**，不是到期提醒。`LOCKED_SINGLE` 自动锁 Marek 给唯一未解决的旧 Core；`LOCKED_DUAL_CHOOSE` 船长必须在两个未解决 Core 中选一个给 Marek；其他旧 Core 依然未解决并于日终成为逾期；`FREE` 则可留 Reserve 或派任何已批准的合格任务。**派遣强制 ≠ 完成保证**；无自动扣士气、货损、发动机事故或 Game Over。属于全船共用规则，内外海共用同一个逻辑，不重新设计内海故事。

## 1. 来源优先级与工作边界

1. Day 23 已运行代码的真实 `VoyageCampaign` 状态、阶段记录、`performers[]`、资格/容量、路线及已发生事件不可改写。
2. 本 V3.2 **完整玩家剧本**覆盖已批准 V3.1.1 对白并含定点衔接修补；编辑新增台词需要内容确认，但不得因此重写整个场景。
3. Step 2 `Source_Verified_final` 契约提供任务与状态设计；Step 3 Audit 的尚存工程缺口必须按真实代码修复。
4. 未批准候选 Random Operational Tasks、Day 26–28 物理后果、另一条航线的对白均不在当前交付范围。
5. 叙事节拍 `D24-00` 至 `D25-08` 是**内容 ID**，不是仓库现成的场景 ID；原 `d24_outer` 目前只是预览入口，需升级为受 handoff guard 的可玩分发器。

## 2. 一张表映射全部 20 个可玩节拍

| 节拍 | 船时、是否必经 | 玩家实际操作 | 读状态/触发 | 必须的结算/下一步 |
| --- | --- | --- | --- | --- |
| `D24-00` | D24 06:15，必经 | 海图/Journal/继续 | `route=OUTER_PELAGIC`, Day23 handoff successful | Day24 initialized once；下一步 01 或 02 |
| `D24-01` | D24 06:30，条件 | 接听/日志/继续 | 真正 `commit_radio` + 已收到且审核的通报 | 一次性收报 Evidence，预约状态 KEPT；无真实来报则跳过/按实际状态记 MISSED |
| `D24-02` | D24 07:45，必经 | 自由探索/直达派工板 | Hold2 `inspected/resolved`、SC S1/S2、改派额度、是否收报 | 夜班记录归档；不提前宣称检查或完成 |
| `D24-03` | D24 08:00–09:00，可跳过 | 甲板摄影、素描、磁带、照片墙 | 实时相纸、照片 `spotId`、热点已访问 | 仅“拍照保存”扣纸，探索不占主派遣，继续到04 |
| `D24-04` | D24 09:00，必经 | 派 Captain/Claire/Marek/Sam 或留 Reserve；确认 | Day23 继承 Core 剩余阶段、资格/容量、当天任务注册表 | 受控 dispatch，主派遣每人最多 1，进入05或06 |
| `D24-05` | D24 10:30，条件 | 收 Sam 报告、查看位置草图/跳过预览 | `H2 inspected && !resolved && day23ChalkCrateBaseline.exists && samCanPassHold2 && h2ShiftTriggered` | 一次证据归档，`h2ShiftReportedAt1030` 派生；不扣主派遣、不关闭 Core |
| `D24-06` | D24 12:00，必经 | 仅有效 1B 有改派二选一；其他继续 | 真实早班修理、10:30 已归档信息、有效改派额度 | 选择“坚守/改派”记录唯一结果；不立刻发放维修完成奖励 |
| `D24-07` | D24 14:00/14:10，条件 | 短过场/继续 | Day24 已选 1B 合法改派 | 14:00 SC S1 DONE（若非已完成），14:10 Marek 转 H2，额度用一次 |
| `D24-08` | D24 15:30–17:30，必经汇总 | 阅读各实际完成的独立工作反馈/继续 | 人员团队/执行阶段/来源时点 | **后台按时间顺序**结算 SWELL、Core、ETA、17:30 H2；UI 可以按角色阅读但不能让 UI 顺序影响证据时点 |
| `D24-09` | D24 17:45，必经 | 查看进度、继续 | 全部 D24 结算后的 Core/ETA 状态 | 四格简短回响，SWELL 当日关闭，证据留存 |
| `D24-10` | D24 日落，开场必经、热点可选 | 日落摄影、和 Sam 对话、照片墙/跳过 | 实时相纸、当前 H2 知识、照片 callback | 相纸拍摄原子扣减；Sam 对话只置 `samPhotoTalkedD24`，不增减其他风险状态 |
| `D24-11` | D24 夜，必经 | Jonas 交班、进入 Day25 | 最新未完 Core | Day24 close once；Day25 advance once；保存状态/禁止重新结算 |
| `D25-01` | D25 07:30，必经 | 晨会/探索或派工 | **Day25 入口 Core 状态**确定 FREE / SINGLE / DUAL；ETA 真实签结历史 | 正式提示第三日执行义务；不能只显示“到期”徽章 |
| `D25-02` | D25 08:00–09:00，可跳过 | Mess 照片墙、咖啡、晨雾摄影 | 共享相纸，Day24 已拍照片，`marekLockState` | 有 Mandatory 时 Marek 不在闲聊热点；不占主派遣 |
| `D25-03` | D25 09:00，必经 | **SINGLE 只读锁定**；**DUAL 必选 H2/SC**；FREE 自由/Reserve；其他人可派 ETA/RECV | 尚未解决的 C23 Core、当日资格、唯一主派遣 | **先确认 Marek 任务，再 dispatch**；只写派遣，不写完成；11:30 路由04/05 |
| `D25-04` | D25 11:30，条件 | Claire或Captain真实发言、首轮A/B/C、次轮 A1/A2/B1/B2/C1/C2 | `recvActor`、仅 Day24 已签 ETA、Day25 ETA 上午仅初算 | A1 才关闭 RECV；真实约定写 commitments；未来承诺不等于今天完成 |
| `D25-05` | D25 11:30，条件 | 看静默频道/继续 | `recvActor=null` | `NOT_CONTACTED` + 无外部回电承诺，窗口过期，下一步06 |
| `D25-06` | D25 下午，必经 | 查看 Core 实际结果、ETA 更新/继续 | Marek **实际完成的阶段**、双到期另一 Core、ETA 时间戳 | 只在完成条件确实成立时 Core resolved；未做/失败的必需阶段保留；Day25下午 ETA 不倒灌11:30 |
| `D25-07` | D25 傍晚，可跳过 | Sam 照片回响、照片墙、Jonas 夜班前对话 | 实时相纸、前晚 callback、Marek 强制派遣历史 | 仅叙事回响，无额外主派遣/士气变化 |
| `D25-08` | D25 夜，必经 | 一页 Captain Log、结束 Day25 | 实际 Core 进度、RECV 结果、已产生 Commitment、ETA、照片状态 | 写 Day26 起点，保持“历史 RECV 未解”与“11:30 窗口已过不可再派”之区分 |

## 3. Day25 强制派工——可直接编码的控制契约

### 3.1 派生状态（用实际 Core，不用新增并行布尔）

```text
h2Due = state.voyage.day === 25 && state.cores.HOLD2.resolved !== true
scDue = state.voyage.day === 25 && state.cores.SEA_CHEST.resolved !== true

if (!h2Due && !scDue) marekLockState = 'FREE'
else if (h2Due && scDue) marekLockState = 'LOCKED_DUAL_CHOOSE'
else marekLockState = 'LOCKED_SINGLE'
```

只适用于正常可玩 Day23→Day24 状态（不把 `LEGACY_EXCLUDED` 教学存档当正常开局）；需复核 `mandatory_day === 25`，不能把任意未来 Core 全部锁给 Marek。

### 3.2 输入与反馈规范

- `FREE`：Marek 的槽可选 **已批准且符合专业资格** 的任务或 `Reserve`；若无其他已批准任务，就不凭空创造可做项。
- `LOCKED_SINGLE`：在派工板加载时系统直接给 Marek 一张不可拖出、不可改派、不可改成 Reserve 的任务卡。Captain 点确认后进行实际 dispatch，不能只是视觉锁定。显示“今天必须安排这项检修；下午才会根据实际工作判定完成情况”。
- `LOCKED_DUAL_CHOOSE`：两个并列卡 `先做 Hold 2` / `先做 Sea-chest`，无默认答案；未选禁用确认。选定后仅该项派 Marek；**另一项不免费派工也不自动修复**。Day25 结束时仍未完成则 `OVERDUE`；Day26 严重物理后果保持延期设计。
- 任意锁定都不代表 Core resolved：`dispatch`、`stageSettled`、`coreResolved` 是三个不同事实。**不存在“强制派工 = 自动完成”的捷径。**
- 此机制适用于内外海共用引擎。外海只负责该规则对应的对话、画面和延续任务；不可复制第二个路线专属 Mandatory 代码。

### 3.3 Day 25 下午结算语言门禁

- `LOCKED_SINGLE` 只说明为何指定 Marek；只有工具加固的 `TOOL_SECURE=DONE`，才播 H2 完工台词；只有 SC 两个必需阶段 DONE，才播 SC 完工台词。
- `LOCKED_DUAL_CHOOSE` 中未选的 Core 继续欠工；选中的 Core **也可能**因实际执行阶段不足而未解决。两者要根据真实状态分别展示，不能只因玩家按了“确认派工”就播完工台词。
- 不打分、不扣士气、不暗示玩家“犯错”。回顾话术可用：“未解决的风险持续占用后续资源”，不用“你拖延了所以受罚”。

## 4. 时间、证据、执行人与 UI 的硬门禁

**Day24**：09:00 dispatch → 10:30 Sam 条件报告 → 12:00 reevaluate → 14:00 SC S1 签结 → 14:10 Marek 转场 → 15:30 SWELL 归档 → 15:45 Core 常规结果 → 16:15 ETA / SC 坚守 → 17:30 改派 H2 工具加固 → 17:45 汇总。系统可用单条后台时间轴按 `eventTime` 排序，`D24-08` UI 允许集中逐项回放，但其展示顺序不可成为结算顺序。

**Day25**：07:30 读取 day25 入口 → 09:00 Mandatory/其他派工 → 11:30 RECV 窗口 → 15:45–17:30 Core/ETA 下午结算 → 夜间 Log。Day25 上午 09:00 刚派的 ETA 在 11:30 尚未签结，不允许凭其结果进入有核实 ETA 的 A 路径。

**人物所有权**：`recvActor='CLAIRE'` 时 Claire 负责每一句无线电发言；`recvActor='CAPTAIN'` 时由船长发言，Claire 不能凭空占电台。只有实际参加 H2 检查的 Sam 才能被称为发现者；仅 Captain 协助不等于有工具资格；同一任务同日最多 2 人。

**报告来源**：他船 06:30 通报不能代替本船 15:30 测量，也不能让 15:30 观察在 11:30 或 09:00 提前可用。`O24-ETA` 仅引用当时真正 `archivedAt <= signedAt` 的证据 ID，不因 SWELL 存在而自动推断引用了它。

**Evidence**：在 `D24-05` 玩家“先收起”仍归档真实报告，但 `evidence_opened_by_player` 只在实际展开时记为 true；系统展示/获得 ≠ 玩家主动阅读。证据不能重新归档两次，重复开合 UI 不重复扣成本。

## 5. 剩余四处内容/数据签收与安全降级

| 议题 | 当前决定/开发做法 | 未签收时完整主线如何运行 |
| --- | --- | --- |
| `DEC-02` ETA 具体时间窗 | 引擎应有有限场景表，不搞实时导航模拟；**交付期限 Day28 07:30 与 ETA 永远不同** | `roughEtaWindow=null` 可播放 B 的无数值句；`reconciledEtaWindow=null` **不能**播放“已核实具体窗口”的 A 数字台词或宣称 ETA 已正式 signed。可实现 A 分支并用显式、标记为非正式的 QA fixture 测试；玩家真实进程保持 B/C 诚实路径，直至批准具体数值 |
| `DEC-03` 五个小修补 | V3.2 已补 `B1/C1/D1/F1/F2` 和合法组合的角色归属；仅新增短句未大改 V3.1.1 | 开发可立即集成完整条件逻辑、制作正式剧情；新增台词请内容负责人在正式 release 前快速过目；不须再对老剧本全盘重审 |
| `DEC-05` Northern Star 06:30 数值 | V3.2 保留原 V3.1.1 草案但加 `approvedNorthernStarD24Report` 守卫 | 若无已批准且确实收到的数据，跳过具体广播，不能把 Day23 NW 观测冒充 Day24 NE 观测；`commit_radio` 的 KEPT/MISSED 由真实事件决定 |
| `DEC-07` Sam 10:30 经过 Hold2 | 候选窄谓词：`h2.inspected && !h2.resolved && SAM.current_task in [null, D24-SWELL]`，但须保证 SWELL 的早间地点确实靠近 H2 通道 | 审批前 `h2ShiftTriggered=false`，D24-05 自然跳过；12:00 不凭空新增观察。若通过，则加入 Day23 已有粉笔基线来源检查并在真实人岗地点可达时开启 |

以上“可降级”是工程集成保险，不是说故事设计已全部内容签批；**正式发布全分支**仍需冻结数值、素材与 10:30 条件。

## 6. Day 23 受控桥接补丁（不改原 Settlement）

### 6.1 单台相机和共享 10 张相纸

当前 `content/day23.js` 的 Sam 可选对话与 `NOTE_CAMERA` 写死“六张”，跟现定 Day23 开局 10 张共享相纸矛盾。只改这两处玩家可见文本和实际摄影数据接入：

- 原“Six shots left / counter still shows 6”应改为**从一个 canonical filmRemaining 读出实时数字**，不允许另起路线专属相纸库存。自然台词可以是：`We've got {{sharedFilmRemaining}} sheets left. I'm saving some for Northlight.`
- Day23 起始 filmRemaining=10（`cameraIntroduced` 独立记录是否实际看过教程）。如果 Day23 没有审核通过的可拍摄景点，则 Day23 只负责展示相机和库存，不可无中生有“拍过九张”；Day24 仍正确继承 10。
- 只有成功保存照片才原子减 1，唯一 spotId，只允许第一次保存；Mess 照片墙从 capturedPhotos 派生。

### 6.2 H2-01 粉笔基线来源

Design Bible 已包含 Sam 检查时留粉笔标记，但现有 Day23 正式证据卡不显示 H2-01 的**箱位粉笔基线**。在 Day23 Sam 实际完成 H2 检查的既有证据里，补一行真实来源说明（例如“Sam marked the crate's current floor alignment for later comparison”），同步形成只读可追溯基线 `day23ChalkCrateBaseline={exists:true, sourceEvidenceId, markedBy:'SAM', day:23}`。**只对 Sam 实际在场的合法检查历史成立**；不改变 6 mm 为支架松动量的定义。

若 Day23 没有该基线，Day24 10:30 不得叙述“偏离原粉笔线”，不能把支架 6 mm 当作箱体位移量；从 Day24 才画的线只能用于 Day25 以后比较，不能倒推 Day24 上午已有原线。

### 6.3 Northern Star 承诺履约

Day23 由 Claire 约成时创建 `commit_radio`。Day24 06:30 若收到实际已授权广播，标 KEPT 并归档唯一证据；若时间窗已经过去且未收到有效通报，标 MISSED/未履约（依正式承诺语义），Day24 晨会只能说频道安静。不允许保持过期 PENDING，也不能编造一份“失联就默认收到”的通报。

## 7. Save/Load 恢复契约（必须实现，避免看戏重开漏洞）

至少原子保存：schemaVersion、routeId、activeDay、beatId、当前 `scenePhase`、Day23 冻结状态 ID、Day24/25 当日主派遣和 `primary_used`、Core 必需与可选 stage、performers/participants、改派是否已用及其事件 ID、事件时钟/已结算 eventId 集、证据 archivedAt/source/主动打开记录、ETA 草案和 signedAt、Northern Star 通联状态、Day25 `marekLockState` 派生依据及实际被选 Core、`O25-RECV` 一次性窗口/谈判选择/后果、Day26 commitments、摄影 inventory/spotId/wall/callback、自由探索已访问与已播放的一次性对白标志。

恢复应重建派生 selector，**不能根据按钮已点过就二次修复、二次扣相纸或重发 Commitment**。读档回到 `D25-03` 双到期未选择时必须保留选择权；已确认 Marek 任务时不得重新提示第二次占用。读档时的 `VoyageCampaign.active()` 仍应保持唯一可写权威内部状态，视图只是 projection。

## 8. 玩家可见性、内容完整性和可访问性

- 所有方括号开发注释、状态 ID、临时 OPEN 标签、测试夹具不得对玩家显示。
- 3 个照片热点、Mess 墙、船员对话应可点击/键盘 Tab；悬停不代替键盘焦点；探索 0 主派遣成本，可跳过。
- 真实玩家主线不能因为跳过照片或闲聊而卡住任何 Evidence/任务结算。`D24-05` 的自动归档证据与“实际打开卡片”埋点严格分开。
- 所有场景应在正确时点重算玩家已知的三态 H2，不可以只读 Day24 入口状态直到夜里。
- 优先复用真实 Northlight 的背景与人物资产；缺少素材时可先用美术 brief 的占位插画/静态槽，但绝不替换/改写已审核的对白。

## 9. 可直接交给开发者的完整验收路径

1. C1 (`H2 NOT_INSPECTED, SC S0, quota free`)：Day24 Sam 检查 + Marek SC 完工独立反馈；D25 仅 H2 到期强制锁 Marek；无 10:30 虚假粉笔比对。
2. C4 (`H2 inspected unresolved, SC resolved, quota free`)：Day24 Marek 加固 H2，Day25 FREE；不虚构 Sam 今日免费做了工具活。
3. C5 (`H2 resolved, SC S0, quota free`)：Day24 Marek 完成 SC S1+S2；晨会和下午报告不再错误假设 Day23 S1 已做/已消耗 quota。
4. C7 (`H2 resolved, SC S1, quota used`)：Day24 Marek 完成 SC S2；配额保持已消耗；不能再次改派或重复计 S1。
5. 双未完成：Day24 可留两项都未解；D25 **必须**从 H2/SC 二选一给 Marek，另一项仍欠工，Day26 逾期；未做的舞台工作不能凭锁定自动完成。
6. D25 FREE：Day24 两 Core 已结，Marek 可以 Reserve，不能凭空生成随机任务。
7. D25 RECV Claire：A1/A2/B1/B2/C1/C2 每条能从玩家第一轮选择与状态合法进入；站方回应与玩家先说的内容对应；每日 11:30 只有真正指派人才能通话。
8. D25 RECV Captain：不插播 Claire；一天一主派遣；11:30 从上午可用证据决定谈判，不受下午结果逆写。
9. D25 NO_CONTACT：11:30 经过而无人派工，日记记静默、无外部承诺，不能在 Day26 重新“派昨天的电话”。
10. 10→0 相纸合成边界和至少一个真实 Day23→Day24 继承路径，零探索主线仍可结局。
11. 存档在 `D24-07`、`D25-03` 选前/选后、`D25-04` 第一轮/第二轮、相纸拍摄后再恢复：不重放已结算事件、不改变原决策。
12. 两路线共用 Mandatory 和摄影底层，Sherrard Sound 原剧情不改。

**代码合并准入**：上述流程在真实仓库通过后才可以标记“Day24–25 full playable integrated”。静态文档完整不等于测试通过。
