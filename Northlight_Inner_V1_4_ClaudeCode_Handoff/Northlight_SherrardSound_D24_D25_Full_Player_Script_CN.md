# 《Northlight: The Final Passage》Sherrard Sound 内海路线 Day 24–25 玩家完整剧本（中文生产稿 · Inner Route V1.4 Implementation Baseline）

`[仅开发注释：V1.4 启用 GULL-01/WATER-01 运行配置；COAST-01、DEC-05 默认关闭。任何未替换占位符禁止显示。]`

> V1.4：以新版 Integration Contract 的状态转换、时间与在场规则为准；脚本条件为可读规格，JSON 仅本地化。GULL-01/WATER-01 使用 V1.4 启用配置，不再等待数值。

## 开发交付说明（禁止玩家可见）

- `VERSION`: `Inner Route V1.4 Implementation Baseline`（对齐 `Outer Pelagic V3.3`）。
- `TWO ROUTES, ONE LIVING SHIP`: 共享底层引擎规则（Task Lifecycle、Day 25 Mandatory Assignment Enforcement、10 张共享相纸与 Mess 照片墙、Evidence Provenance、Recovery 长期有效机制、全局 `reassignmentRemaining` 规则、存档幂等性）。
- `REASSIGNMENT BOUNDARY (P1-10)`: 复用全局改派计数与规则，但不复制外海专属的 Branch 1B；内海 Day 24–25 不强行新增中途改派事件，仅在存在真实合法窗口、有效人员与有意义新情况时才提供脚本化改派选择。
- `DAY 23 BRIDGE`: 若 Day 23 确实由 Sam 完成 Hold 2 正式检查，保留 `D23-H2-BRIDGE`（`NL_D23_BRIDGE_H2_CHALK_001`）与 `EV_D23_H2_CRATE_REFERENCE` 历史记录；内海不触发外海 `D24-05` 货箱位移或 `D25-06` 延迟发现。
`[仅开发注释：V1.4 启用 GULL-01/WATER-01 运行配置；COAST-01、DEC-05 默认关闭。任何未替换占位符禁止显示。]`

---

## PART I · DAY 24 · SHERRARD SOUND（岸线之内 · 看得见岸，不等于看清了路）

### `SS-D24-00` · 06:15 ST · 驾驶台（驶入 Sherrard Sound）
`[仅开发注释：WHEN routeId === 'SHERRARD_SOUND'。只读 Day 23 真实冻结状态。复用 UI：NL_D24_00_002/003/004。]`

**场景与镜头**：驾驶台清晨宽幅主视角。窗玻璃边缘凝着一层细水汽。暗绿色的近岸岩坡离船不远，更远处的山脊被低垂的云雾擦掉了一半。海图桌上留着昨晚 18:00 转入 Sherrard Sound 内海水道的铅笔航迹。

**玩家可见旁白**：
`[NL_SS_D24_00_001]` 昨晚十八点，你让 *Cormorant（鸬鹚号）* 收进 Sherrard Sound。一夜过去，外海的长涌落在船尾，取而代之的是近在咫尺的暗色岩岸与低垂的雾带。前面几段水道弯折得很紧，岸线看着近，山角后面藏着什么却一点也看不透。

**热点及选择**：
- `[NL_D24_00_002]` 海图桌
- `[NL_D24_00_003]` Captain's Journal
- `[NL_D24_00_004]` 继续

**本段结果**：`[仅开发注释：DEC-05 默认禁用（approvedNorthernStarD24Report === false）。仅当 DEC-05 获批且 d23.northernStarAppt && d24.northernStarMsgReceived 时 → SS-D24-01；否则直进 SS-D24-02。]`

---

### `SS-D24-01` · 06:30 ST · 驾驶台（`F/V Northern Star` 清晨回呼 · 默认禁用，受 DEC-05 门禁）
`[仅开发注释：DEFAULT DISABLED（DEC-05 未获批）。复用外海路由中性对白 NL_D24_01_001/003/004/005/006；原外海 NL_D24_01_002 含外海特定方位与涌浪读数，在内海替换为受 DEC-05 保护的动态占位符条目 NL_SS_D24_01_001，未配置时绝不进入本场。]`

**玩家可见旁白与对白**：
`[NL_D24_01_001]` 驾驶台里很安静，无线电台的琥珀色指示灯有节奏地闪着。Claire 放下杯子，按下通话键。
`[NL_SS_D24_01_001]` **Northern Star（电台）**：“Cormorant，这里是 Northern Star，按约定六点半回呼。{{northernStarApprovedInnerReport}} 完毕。”
`[NL_D24_01_003]` **Claire（电台）**：“收到，Northern Star。读数和位置我都记下了，多谢。值班平安。完毕。”
`[NL_D24_01_004]` Claire 挂回听筒，在海图页边写下时间与对方通报的方位，转头看向你。
`[NL_D24_01_005]` **Claire**：“我把他们的位置和时间一起写进日志。是那边的海况，不是咱们这儿的实测。”
- `[NL_D24_01_006]` 记入日志，继续

**本段结果**：`[仅开发注释：仅在 DEC-05 获批并实际触发时写入 EV_D24_NSTAR_0630。→ SS-D24-02。]`

---

### `SS-D24-02` · 07:40–08:00 ST · 驾驶台（夜班交接与晨会）
`[仅开发注释：必经场景。严格遵守 Hold 2 三态知识门禁（NOT_INSPECTED 绝不提及 6 mm）与 Sea-chest 两阶段真实状态（Issue 01）。复用 NL_D24_02_002/005/007/008/009/010/011/013/014/015/017/019/020。]`

**场景与镜头**：驾驶台清晨斜光。Jonas 把夜班记录推到海图旁，伸手指了一下前窗外。Claire 站在海图桌边，Marek 捧着红保温杯靠在梯口，Sam 站在通道门边。

**玩家可见旁白与对白**：
`[NL_SS_D24_02_001]` **Jonas**：“早，船长。刚才还能看见后面那道坡，转过弯以后全让前面的岬角挡住了。主机声音一夜都稳。”
`[NL_SS_D24_02_002]` **船长**：“雾有没有变厚？”
`[NL_SS_D24_02_003]` **Jonas**：“这边看着跟半小时前差不多。转过岬角那一段，等船头探过去再说。”
`[NL_SS_D24_02_011]` Jonas 在记录旁补上交班时间，把笔放回夹子里。
`[NL_D24_02_002]` Jonas 点了点头，顺着梯道下楼休息。

`[仅开发注释：WHEN !d24.northernStarMsgReceived]`
`[NL_SS_D24_02_004]` **Claire**：“天亮后电台一直很静。进了水道，两岸山体把远处的信号挡得差不多了。”

`[仅开发注释：维修状态分流 — 严格按 Day 23 真实冻结状态切换]`
* `[WHEN c23H2 === 'NOT_INSPECTED' && c23Sc.resolved]`
  `[NL_SS_D24_02_005]` **Sam**：“昨天咱们还没来得及下二号货舱做正式检查。水道里虽然不如外海晃，但后面转向多，货箱和支架到底什么底数还是摸清比较好。”
  `[NL_D24_02_005]` **Marek**：“海底阀箱昨天签完字了，我今天空着，可以下去把二号货舱查一遍，有需要就顺手加固。”
* `[WHEN c23H2 === 'INSPECTED_UNRESOLVED' && c23Sc.resolved]`
  `[NL_SS_D24_02_006]` **Sam**：“昨天查出二号货舱支架有 6 毫米横向松动，还没用工具加固。内海水面看着平，可后面几段窄道转向不少，松着总让人不踏实。”
  `[NL_D24_02_007]` **Marek**：“海底阀箱昨天签完字了，我今天空着，可以带木楔下去把二号货舱加固好。”
* `[WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && !c23Sc.resolved]`
  `[IF sc.stage1 === true]` `[NL_D24_02_008]` **Marek**：“二号货舱昨天收尾了。海底阀箱滤网已经清好，今天还差冷却水流核查。”
  `[ELSE]` `[NL_D24_02_009]` **Marek**：“二号货舱昨天收尾了。海底阀箱昨天还没动，今天可以把滤网和冷却水流一并做完。”
  `[IF reassignmentRemaining === 0]` `[NL_D24_02_010]` **Claire**：“顺便提醒一句，昨天中途调人已经用掉唯一的一次临时改派。今天排在板子上的活，不能再临时抽人换了。”
* `[WHEN c23H2 === 'NOT_INSPECTED' && !c23Sc.resolved]`
  `[NL_D24_02_011]` **Marek**：“我可以去修海底阀箱，也可以下去检查并处理二号货舱。但一天时间，我没法两头都做完。”
  `[NL_SS_D24_02_007]` **Sam**：“二号货舱昨天还没正经检查过，我不想拖到靠岸前才发现底下有问题。”
  `[NL_D24_02_013]` **Marek**：“我明白，Sam。可冷却进水口再拖一天，明天一样得先还债。”
  `[NL_D24_02_014]` **Claire**：“两项明天都到第三天了，今天留下的那一项，明早得先占着 Marek。”
* `[WHEN c23H2 === 'INSPECTED_UNRESOLVED' && !c23Sc.resolved]`
  `[NL_D24_02_015]` **Marek**：“我可以去修海底阀箱，也可以下去把二号货舱的支架加固了。但一天时间，我没法两头都做完。”
  `[NL_SS_D24_02_008]` **Sam**：“支架还松着，后面还要过几段窄水道，我不想等真碰上转向才后悔没先管它。”
  `[NL_D24_02_017]` **Marek**：“我也不想，Sam。可冷却进水口再拖一天，明天一样得先还债。”
  `[NL_D24_02_014]` **Claire**：“两项明天都到第三天了，今天留下的那一项，明早得先占着 Marek。”
* `[WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && c23Sc.resolved]`
  `[NL_SS_D24_02_009]` **Marek**：“底舱那两件旧维修都签结了，船长。今天可以给我安排别的活。”

`[NL_SS_D24_02_010]` **Claire**：“还有，前甲板那批备用采样架已经固定好了，就是大小件混在一起。靠泊准备前把常用器材归位、标清取用位置。今天沿岸有些地标时隐时现，有空可以把船位和观察对一对。”

**选择**：
- `[NL_D24_02_019]` 开工前先在船上走走
- `[NL_D24_02_020]` 直接打开今日派工板（09:00）

**本段结果**：`[仅开发注释：写入 EV_SS_D24_JONAS_WATCH。不在晨会自动修复 Pending Incident。]`

---

### `SS-D24-03` · 08:00–09:00 ST · 自由探索窗口 #1（可随时跳过）
`[仅开发注释：可选窗口，0 派遣消耗，无 ABC 奖励，不自动修复 Recovery。仅当 d23.usedFreeExploration === false 时显示 NL_D24_03_001。V1.1 修复 P0-2：不再复用含“海鸟”的 NL_D24_03_015，改用内海专属照片墙描写 NL_SS_D24_03_014。]`

- `[IF d23.usedFreeExploration === false]` `[NL_D24_03_001]` 开工前可以在船上四处看看、拍张照片，或随时直接打开派工板。
- `[NL_D24_03_002]` 驾驶台 | 前甲板 | 轮机舱 | 餐厅
- `[NL_D24_03_003]` 打开派工板（09:00）

#### 热点 A · 前甲板 — Sam 与岸边小屋（内海摄影点 #1）
`[NL_SS_D24_03_001]` 远处岬角后露出几间浅色屋顶，下面被岸坡遮住。Sam 扶着栏杆看了一会儿。
`[NL_SS_D24_03_002]` **Sam**：“刚才好像还有一间。”
- `[NL_SS_D24_03_003]` “被前面挡住了？”
  - `[NL_SS_D24_03_004]` **Sam**：“嗯。再往前，可能又出来了。”
- `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D24_SHORE_CABIN')]` `[NL_SS_D24_03_005]` 把这一张留下（共用相纸余 {{sharedFilmRemaining}} 张）
  - `[NL_SS_D24_03_006]` 快门轻响，相机吐出一张相纸。Sam 没有去碰正在显影的画面，只把它平放到避风处。
  - `[NL_SS_D24_03_007]` **Sam**：“这回拍到了。比刚才少半间屋。”
- `[IF sharedFilmRemaining === 0 && !captured('PHOTO_SS_D24_SHORE_CABIN')]` `[NL_D24_03_006]` 相纸已用完（静静看一会儿）
- `[NL_SS_D24_03_008]` “先看看，不拍了。”

#### 热点 B · 前甲板 — Claire 的素描本（外海改编 · 内海岸线）
`[NL_SS_D24_03_009]` 湿凉的晨风翻动着压在栏杆上的小螺旋速写本。铅笔线条勾到一半，远处那道暗绿色云杉山坡已经让一缕低雾遮去半截。
`[NL_SS_D24_03_010]` **Claire**：“刚画好山脊线，一转弯它又躲到岬角后面去了。进内海以后，陆地看着离得近，倒比海平线还难定稿。”
`[NL_SS_D24_03_011]` **船长**：“画完寄回哈利法克斯？”
`[NL_SS_D24_03_012]` **Claire**：“也许吧。明信片上总不能每回都写‘今天海面很灰’，写多了家里人都不信了。画片山坡上去，至少像真到了北方。”

#### 热点 C · 轮机舱 — Marek 的 1991 布拉格磁带（直接复用外海 V3.3）
`[NL_D24_03_012]` 工作台上，红保温杯旁放着一台旧磁带机，沙沙的底噪里飘出清瘦的木吉他声。
`[NL_D24_03_013]` **Marek**：“91 年在布拉格买的。副歌一半都磨成杂音了——说实话，倒显得词写得更好了。”
`[NL_D24_03_014]` **Marek**：“哪天柴油机声音盖过这把吉他，才轮到你操心。待会儿板子上派我去哪儿，我就去哪儿。”

#### 热点 D · 餐厅 — Mess 照片墙 & 咖啡角
`[IF messWallSlots.length > 0]` `[NL_SS_D24_03_014]` 软木板上钉着这几天拍下的即时照片。
`[ELSE]` `[NL_SS_D24_03_015]` 软木板上只有几枚空图钉和一张旧航线备忘条。
`[NL_SS_D24_03_013]` 保温壶里还剩半壶早起煮的浓咖啡，杯架稳稳卡在木台凹槽里，舷窗外暗绿色的近岸岩坡正缓缓向船尾退去。

---

### `SS-D24-04` · 09:00 ST · Captain's Journal — Day 24 派工板
`[仅开发注释：必经场景。按 6 步流水线冻结 5–6 个合法候选。复用核心卡 NL_D24_04_001–007 与按钮 NL_D24_04_012。]`

`[NL_SS_D24_04_001]` **船长**：“先把今天谁做什么定下来。”

**玩家可读任务卡**：
- `[IF c23H2 === 'NOT_INSPECTED']` `[NL_D24_04_001]` / `[NL_D24_04_002]`
- `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_D24_04_003]` / `[NL_D24_04_004]`
- `[IF !c23Sc.resolved]` `[NL_D24_04_005]` / `[IF sc.stage1]` `[NL_D24_04_006]` / `[ELSE]` `[NL_D24_04_007]`
- `[NL_SS_D24_04_002]` 甲板非必要器材整理（`24-C3` · Day 26 到期）
  `[NL_SS_D24_04_003]` 指定备用器材已满足基本系固与通行安全。整理、标记并优化取用位置，Day 26 到期。发现即时危险须另行报告和处置。
- `[NL_SS_D24_04_004]` 岸线与局部能见度记录（`24-D1` · 仅今日）
  `[NL_SS_D24_04_005]` 沿岸地标被岬角与局部雾带频繁遮挡。连续对照船位、时间与岸线可见范围，为下午过窄水道留出参考记录。
- `[IF eligible('24-O1')]` `[NL_SS_D24_04_006]` 近岸观察器材检查（`24-O1` · 运营候选）
  `[NL_SS_D24_04_007]` 内海沿岸观察频次增加，现有清单无法说明指定观察器材的可用与备用状态，需逐项清点检查并标明可用范围。
- `[IF eligible('24-O2')]` `[NL_SS_D24_04_008]` 备用维修物资定位（`24-O2` · 运营候选）
  `[NL_SS_D24_04_009]` 船上仍有未解决维修，相关备用物资的实际存放位置、数量与标记尚未核实，需定位清点并做好取用标记。
- `[IF eligible('24-O3')]` `[NL_SS_D24_04_010]` 交接记录时间核对（`24-O3` · 运营候选）
  `[NL_SS_D24_04_011]` 已有两份记录存在时间或来源缺项，需追溯原始记录并补齐来源，确认哪些差异已可解释。
- `[IF eligible('24-O4')]` `[NL_SS_D24_04_012]` 指定小件防潮整理（`24-O4` · 运营候选）
  `[NL_SS_D24_04_013]` 近岸湿气偏重，一批明确待整理的标签、包装及小件附件需要重新归位防潮并登记存放位置。
- `[IF hasEligibleRecovery('R1', 24)]` `[NL_SS_D24_04_014]` 把昨天的话说开（`R1` · 长期有效）— 绑定事件：{{incidentSummary}}
- `[IF hasEligibleRecovery('R2', 24)]` `[NL_SS_D24_04_015]` 换个角度听你说（`R2` · 长期有效）— 绑定事件：{{incidentSummary}}
- `[NL_D24_04_012]` 确认派工，推进航程

---

### `SS-D24-05` · 12:30–14:00 ST · 午间工作进度与条件性沿岸事件
`[仅开发注释：必经场景。P0-6 修复：严格区分 ASSIGNED_IN_PROGRESS 与 STAGE_COMPLETED；午间仅报告进行中进度，绝不提前宣称阶段或核心完成。COAST-01 默认禁用（d24.coastalActivityEnabled === false），直到审批通过。]`

#### 1) 13:15 ST · 条件性船只 / 沿岸作业事件（默认禁用；仅当 `COAST-01` 获批且 `d24.coastalActivityTriggered === true`）
`[NL_SS_D24_05_001]` 前方近岸浅水边缘出现一艘低矮的本地作业船，船尾拖着一串橙色浮标，正贴着东侧岸线缓慢移动。驾驶台高频台传来一段简短的本地作业通报：{{coastalActivitySummary}}。
`[NL_SS_D24_05_002]` **船长**：“看清楚它的航向和浮标范围，别急着抢道。”
- `[NL_SS_D24_05_003]` 略微减慢船速，靠西侧深水边让出安全余量通过
  - `[NL_SS_D24_05_004]` 你微调车钟，让 *Cormorant* 贴着西侧主航道稳稳滑过。对方驾驶室里有人抬手挥了一下，浮标线稳稳留在右舷外侧。
- `[NL_SS_D24_05_005]` 保持现速，拉响短笛确认对方作业边界后沿主航道通过
  - `[NL_SS_D24_05_006]` 一声短促的汽笛在两岸岩壁间弹了一下。本地作业船向浅水侧略收了半个船位，*Cormorant* 顺着主航道顺利驶过。

#### 2) 14:00 ST · 驾驶台对讲机 — 维修与核心任务午间进度（仅报告真实进行中状态）
* `[WHEN marekOn('24-C1') && h2WorkStatus === 'IN_PROGRESS']`
  `[NL_SS_D24_05_007]` 对讲机里传来几声短促的金属敲击，随即安静下来。
  `[IF d24EntryH2 === 'NOT_INSPECTED' && h2InspectDoneBy1400 === true]` `[NL_SS_D24_05_008]` **Marek（对讲机）**：“船长，上午先查清了——第三排支撑架有六毫米左右的横向松动。现在正按步打楔，还没收尾，做完报你。”
  `[ELSE IF d24EntryH2 === 'NOT_INSPECTED' && h2InspectDoneBy1400 === false]` `[NL_SS_D24_05_021]` **Marek（对讲机）**：“船长，二号货舱刚清完通道正在逐排查支架，具体情况等查完一并报你。”
  `[ELSE]` `[NL_SS_D24_05_009]` **Marek（对讲机）**：“船长，二号货舱这边按早上的计划在打楔加固。水道里船稳，干活顺手不少，收尾前再叫你。”
  `[NL_SS_D24_05_010]` **船长**：“收到，做完给我一声。”
* `[WHEN marekOn('24-C2') && scWorkStatus === 'IN_PROGRESS']`
  `[NL_SS_D24_05_011]` 机舱背景声持续而均匀。Marek 翻过一页轮机日志，接通了对讲机。
  `[IF d24EntryScStage1Done === true]` `[NL_SS_D24_05_012]` **Marek（对讲机）**：“滤网之前清好复装了，不用再拆。现在在跑冷却水流核查，等读数稳住再给你签结。”
  `[ELSE IF scStage1DoneBy1400 === true]` `[NL_SS_D24_05_013]` **Marek（对讲机）**：“滤网刚清完复装好，马上接冷却水流核查。两步都跑完才给你签结。”
  `[ELSE（P0-6：滤网仍在进行中，尚未完成复装）]` `[NL_SS_D24_05_022]` **Marek（对讲机）**：“滤网外壳拆开正在清理，还没复装，后面再接冷却水流核查。有结果我再报你。”
  `[NL_SS_D24_05_014]` **船长**：“有异常随时报。”
  `[NL_SS_D24_05_015]` **Marek（对讲机）**：“目前外壳和读数都正常，做完再签。”
* `[IF !c23H2.resolved && !c23Sc.resolved && (marekOn('24-C1') || marekOn('24-C2'))]`
  `[NL_SS_D24_05_016]` **Marek（对讲机）**：“另一张维修单还在桌上压着，今天腾不出手，只能留到明早。”
  - `[NL_SS_D24_05_017]` “先把你手上的收干净。”
  - `[NL_SS_D24_05_018]` “顺口念一下另一张单子还剩哪几步。”
    - `[NL_SS_D24_05_019]` **Marek（对讲机）**：“日志上写着呢——没动过的部分原样留着，明天一早我直接接手。”
* `[WHEN !marekOn('24-C1') && !marekOn('24-C2')]`
  `[NL_SS_D24_05_020]` 午后两点的水道格外安静。各岗按早间安排各自推进，驾驶台时钟稳步滑向下午。
- `[NL_D24_00_004]` 继续

---

### `SS-D24-06` · 15:00–16:15 ST · 下午工作结算（按实际阶段与在场门禁独立聚合）
`[仅开发注释：必经场景。P0-3 修复：严格区分 Sam 曾检查过 Hold 2 vs. Sam 当日实际在场参与结算！常见路线（D23 Sam 查 Hold 2，D24 Marek 固 Hold 2 + Sam 整理甲板）严禁把 Sam 传送进货舱，必须走 Marek 独自/携 Captain 结算路径 NL_SS_D24_06_047/048！P0-6 修复：所有结算段仅在实际 stage/settlement 达成时播放，绝不用 assigned 代替 completed。]`

#### 1) `24-C1` 二号货舱结构加固 / 检查结算
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && h2Inspectors.includes('SAM') && samPresentAtHold2Settlement === true（仅当 Sam 当日同派 24-C1，或已完成其他任务且有合法空档至货舱会合）]`
  `[NL_D24_08_001]` 二号货舱顶部的防护罩灯随着船体轻轻晃动。空气里混着柴油、冷钢和新鲜松木楔的味道。Marek 正拿一块灰棉布擦手，红保温杯稳稳卡在角落支架里。Sam 站在 H2-01 货箱旁，用肩膀轻轻抵住木质支撑架试了试——纹丝不动。
  `[NL_D24_08_002]` **Sam**：“稳住了。昨天每次一横摇，我都能听见整排货架跟着吱呀响。”
  `[NL_SS_D24_06_001]` **Marek**：“木楔打实了，横撑螺栓也上紧。支架这项可以签结，箱子里面那套仪器没拆过，还是按原记录留白。”
  `[NL_D24_08_004]` **Sam**：“我知道从 Day 23 起我就一直念叨这个货舱。这回把舱盖合上，心里总算踏实了。”
  `[NL_D24_08_005]` **Marek**：“那是你干得好，Sam。你查出了支架六毫米的横向松动——正是这种小苗头最值得早早抓住。好了，开饭前我得去喝口热的。”
  `[NL_D24_08_006]` 他朝你点点头，顺着梯子往上爬。Sam 记下加固完成的时间与货箱当前位置，合上笔记本，也跟着爬了上去。
  `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && h2Inspectors.includes('SAM') && samPresentAtHold2Settlement === false（常见路线：D23 Sam 查过，D24 Sam 在甲板等别处工作，Marek 独自或携 Captain 完工）]`
  `[NL_SS_D24_06_047]` Marek 擦干净手从下舱走上驾驶台，红保温杯夹在胳膊下，把签好字的维修单平放在海图桌上。
  `[NL_SS_D24_06_048]` **Marek**：“二号货舱撑牢签结了，船长。照着 Sam 的检查记录，木楔和横撑都打实了。仪器箱没开，里面还得等接货的人查。等 Sam 手上的活结束，告诉他一声。”
  `[IF day24Hold2Team.includes('CAPTAIN')]` `[NL_D24_08_008]` / `[ELSE]` `[NL_D24_08_009]`
  `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && !h2Inspectors.includes('SAM')（Day 24 开局 NOT_INSPECTED，Marek 独自或携 Captain 检查并加固）]`
  `[NL_SS_D24_06_002]` **Marek**：“下去细查了一遍，支撑支架确实有六毫米横向松动。木楔和横撑我都打实签结了；仪器箱没拆，内部情况按未知留着。开饭前我去喝口热的。”
  `[IF day24Hold2Team.includes('CAPTAIN')]` `[NL_D24_08_008]` / `[ELSE]` `[NL_D24_08_009]`
  `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'INSPECT_ONLY_SAM']`
  `[IF day24Hold2Team === ['SAM']]` `[NL_D24_08_010]` `[NL_D24_08_011]` `[NL_D24_08_012]`
  `[ELSE IF day24Hold2Team === ['SAM','CAPTAIN']]` `[NL_D24_08_013]` `[NL_D24_08_014]` `[NL_D24_08_015]`
  `[NL_D24_UI_CORE_002]`
* `[WHEN h2Settlement === 'INFO_ONLY_CAPTAIN_OR_CLAIRE']`
  `[IF actor === 'CAPTAIN']` `[NL_SS_D24_06_003]` 你下舱核对了货舱现场与待处理范围，把记录归进日志。支架本身仍需 Marek 带工具加固。
  `[IF actor === 'CLAIRE']` `[NL_SS_D24_06_004]` **Claire**：“我把报告时间、货舱位置和前后几次观察差异都对了一遍。记录清清楚楚了，工具加固还得等 Marek 腾出手。”
* `[WHEN h2Settlement === 'PARTIAL_UNSIGNED'（P0-6 防御态：已派 Marek 但未完成加固签结）]`
  `[NL_SS_D24_06_049]` **Marek**：“二号货舱今天先推进到这里，船长。已经核清的部分记进日志了，工具加固没签完，明天得接着收。”

#### 2) `24-C2` 海水吸入口维护结算
* `[WHEN scSettlement === 'RESOLVED']`
  `[NL_D24_08_018]` Marek 从下舱走上来，身上带着温热的机油和海水味，胳膊下夹着红保温杯。他把轮机日志端端正正摊在海图桌上，用力在最底下一行签了字。
  `[IF d24EntryScStage1Done === true]`
  `[NL_SS_D24_06_005]` **Marek**：“昨天清好的滤网没毛病，今天把冷却水流跑稳了。两阶段都签结，船长。”
  `[NL_D24_08_020]` **船长**：“辛苦你把它从头到尾收干净了，Marek。”
  `[IF d23.marekReassignedFromSeaChest === true]` `[NL_D24_08_021]` / `[ELSE]` `[NL_SS_D24_06_050]` **Marek**：“机舱里不再挂着半截活，干起活来到底舒坦些。开饭前我去倒杯热的。”
  `[ELSE]`
  `[NL_SS_D24_06_006]` **Marek**：“滤网清理、复装、冷却水流核查，今天一并收完签结了，船长。”
  `[NL_D24_08_023]` **船长**：“辛苦你把这项检修收干净了，Marek。”
  `[NL_D24_08_024]` **Marek**：“机舱这块清干净了，干起活来到底舒坦些。开饭前我去倒杯热的。”
  `[NL_D24_UI_CORE_003]`
* `[WHEN scSettlement === 'STAGE1_ONLY_PARTIAL'（P0-6：今日仅完成 S1 滤网，S2 未签结）]`
  `[NL_SS_D24_06_051]` **Marek**：“海底阀箱今天把滤网清完复装了，冷却水流核查留到明天签结，日志我都按实际阶段记清了。”
* `[WHEN scSettlement === 'INFO_ONLY_NON_MAREK']`
  `[NL_SS_D24_06_007]` 相关运行记录与观察已归档，机舱专业维护仍待 Marek 完成并签结。

#### 3) `24-C3` 甲板非必要器材整理结算（Day 26 到期；P1-7 具体成果：`deckAccessState`）
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'SAM']` `[NL_SS_D24_06_008]` **Sam**：“常用的缆具和防滑垫我放在舱口伸手就能拿的地方，余下的全按箱收紧了。标签朝外贴着，谁来拿都不用先把上面的箱子搬开。”
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'MAREK']` `[NL_SS_D24_06_009]` **Marek**：“全固定稳了。系泊和绞盘周围都留出操作空档，用完顺手按地上标的位置放回去就行。”
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'CAPTAIN']` `[NL_SS_D24_06_010]` 你按接下来两天的工作顺序把指定器材清出工作区、绑紧归位。几件不常用的工具叠得略深，你在舱单旁补了简短的取用说明。
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'CLAIRE']` `[NL_SS_D24_06_011]` **Claire**：“每件都清点、贴号、按箱记进表里了。干得比预期慢点，拿东西时得多扫一眼标签，但肯定不会找错地方。”
* `[WHEN deckSettlement === 'PARTIAL']` `[NL_SS_D24_06_012]` **{{deckActor}}**：“前段这块收妥了，舷侧后面那片还没腾完。我把剩下要收的范围在单子上划出来了，明天接着清。”

#### 4) `24-D1` 岸线与局部能见度记录结算（P1-7 具体成果：`shorelineClarityLevel`）
`[NL_SS_D24_06_013]` 窗外的近岸礁石依然清晰，远处那道原本能望见的山脊地标却不知什么时候隐没了。
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'CLAIRE']` `[NL_SS_D24_06_014]` **Claire**：“这道坡先被岬角挡住，后来又露出来了。我把船位和时间对在这儿。后面这一处还没对上，先别混在一起。到水道还得重新核对现况。”
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'CAPTAIN']` `[NL_SS_D24_06_015]` 你将几次记录与船位对上，圈出当前航行要用的地标。尚未核实的范围留空。
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'SAM']` `[NL_SS_D24_06_016]` **Sam**：“这个角转过去，后面的坡又露出来了。我画的是看见的样子，距离没敢凭眼睛填。这几次能对上时间，这处只记了先后。”
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'MAREK']` `[NL_SS_D24_06_017]` **Marek**：“看见和看不见的时间都记了。这几处原因没核清。”
* `[WHEN d24D1Status === 'UNASSIGNED']` `[NL_SS_D24_06_018]` 今天没有额外安排连续岸线观测；驾驶台仍通过常规值守记录掌握基本航行信息。

#### 5) Day 24 条件性运营候选结算（仅当对应候选 `settlementStatus === 'COMPLETED'`）
* **`24-O1` 近岸观察器材检查**
  - `[NL_SS_OP_D24_O1_INTRO]` 沿岸观测频次上来后，望远镜、备用夜视镜与测距配件的可用状态一直没细盘过。
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O1_CAP]` 你按内海实际观察需要逐件检查了整套配置，把能直接上手的、备用的和镜片受潮需留意的分格标清，放回驾驶台手边。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O1_CLA]` **Claire**：“器材状态和编号清单我都核完整了。具体怎么摆顺手没怎么动，都在柜子里按号排着。”
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O1_MAR]` **Marek**：“密封圈和调焦阻尼我挨个试了一遍，有两处轻微松动的顺手紧好了。清单我只记了能不能用。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O1_SAM]` **Sam**：“我把最常用的那两副挑出来擦净挂在门边，拿起来最顺手。纸面记录写得简略了些。”
* **`24-O2` 备用维修物资定位**
  - `[NL_SS_OP_D24_O2_INTRO]` 船上仍有未完维修，物料间里的备用垫片、木楔与紧固件堆得杂，需要核清位置与数量。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O2_CLA]` **Claire**：“清点完了。物料清单、货架号、数量和标签现在一一对得上，明天开工不用满舱翻。”
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O2_MAR]` **Marek**：“对照维修单把能顶用的规格全挑出来摆在前排了，尺寸和代用件的技术备注写在箱盖上。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O2_SAM]` **Sam**：“找齐了，按取用顺序挪到好搬的位置，外头贴了大字标牌。维修本身还得等真正派工。”
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O2_CAP]` 你把维修单上指明的主要备件找齐归堆，记下了大体货架位置，细项存放留待开工时再取。
* **`24-O3` 交接记录时间核对**
  - `[NL_SS_OP_D24_O3_INTRO]` 翻看前两天的航行与机舱记录时，有两处交接时间和来源对不上，需要查清原底稿。
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O3_CAP]` 你顺着这两天的航行顺序把两份记录重新排了一遍，前后因果和换班时差立刻对上了，把解释补在了页边。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O3_CLA]` **Claire**：“原始抄本找到了。一处只是换班记录晚写了二十分钟，另一处来源我也补全了，还有一条拿不准的继续标着待核。”
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O3_MAR]` **Marek**：“机舱这边的时间和仪表读数我都对准了，没问题。驾驶台那边怎么记的我没多插手。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O3_SAM]` **Sam**：“我把当时现场发生的先后经过理清楚了，看着挺顺。就是具体到几分几秒的原始来源没全翻出来。”
* **`24-O4` 指定小件防潮整理**
  - `[NL_SS_OP_D24_O4_INTRO]` 内海湿气重，舱口附近那批纸质标签、密封袋和零散附件再不防潮归位，字迹很快会洇开。
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O4_CAP]` 你按接下来几天的取用优先级把这批小件分装进干燥箱，最要紧的放在最上层，顺手登清了位置。
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O4_SAM]` **Sam**：“按怕潮程度分开装好了，平时常拿的那几包留了开口卡扣，不耽误干活。没碰货舱支架那边。”
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O4_CLA]` **Claire**：“标签全部补抄防潮、清点入盒了。箱子封得比较严，拿的时候要多拆一层胶带，但绝不会受潮。”
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O4_MAR]` **Marek**：“都挪到干燥稳妥的铁柜里了，防潮肯定没问题。分类我按大小归的，算不上太细。”

- `[NL_D24_00_004]` 继续

---

### `SS-D24-07` · 实际到达 H0 · Gull Cut 通航决策
`[仅开发注释：V1.4 启用 GULL-01/WATER-01 运行配置；COAST-01、DEC-05 默认关闭。任何未替换占位符禁止显示。]`

`[NL_SS_D24_07_001]` 船抵达预定待航水域。Claire 把最新核查放在海图旁。
[IF completed Claire shoreline evidence] `[NL_SS_D24_07_002]` **Claire**：“今天的岸线记录在这儿。已经核实的遮挡和未解释的观察分开了。到入口还得重新核对。”
[ELSE IF other completed shoreline evidence] `[NL_SS_D24_07_023]` **Claire**：“今天的岸线笔记能帮着认地标。进水道前还得看现在的情况。”
[ELSE] `[NL_SS_D24_07_003]` **Claire**：“常规值班的记录在这儿，没有额外岸线报告。”
[IF mainAvailable] `[NL_SS_D24_07_027]` **Claire**：“按现在核到的情况，可以走。弯后看不全是地形挡着，没有新的限制。”
[ELSE] `[NL_SS_D24_07_024]` **Claire**：“现在这份观察还不够，原来的进法暂时用不了。先留在这里。”
[IF canWait] `[NL_SS_D24_07_025]` **Claire**：“可以在这里再看一轮变化。有新情况马上报，不过也可能还是这样。”
`[NL_SS_D24_07_004]` 船时：{{currentShipTimeDisplay}}｜已确认：{{gullCutConfirmedConditions}}｜未知：{{gullCutUnknowns}}｜下次复核：{{gullCutNextInfoSource}}｜等待：{{gullCutWaitDuration}}｜接近及通航：{{gullCutMainDuration}}

- [IF mainAvailable && requiredConditionsMet] `[NL_SS_D24_07_005]` 按计划进。
- [IF canWait] `[NL_SS_D24_07_006]` 再等二十分钟。
- `[NL_SS_D24_07_028]` 展开当前来源与未知
- [IF !canWait && holdingPlanValid] `[NL_SS_D24_07_020]` 按预定夜间待航安排留下，明早重新核查。
  `[NL_SS_D24_07_029]` 继续待航将推迟航程；下一次计划复核为 Day 25 07:30。与正常航程相比，若届时可通过，将晚至少15小时10分钟。

[ON PROCEED: commit H0→E0 10m, recheck; only if valid commit E0→X0 30m; then commit X0→W0 45m on actual travel. Render completion only after X0.]
`[NL_SS_D24_07_008]` **Captain**：“好，进水道。”
`[NL_SS_D24_07_009]` 驾驶台安静下来，船向入口驶去。
[AFTER X0] `[NL_SS_D24_07_010]` 船实际通过水道，远处岸线从侧窗向后退去。你记下通过时刻。

[ON WAIT: +20m at H0, refresh authored evidence once, return to same options; at cutoff no further WAIT20.]
`[NL_SS_D24_07_011]` 值班照常继续，你记下这轮等待的时间。
[IF new evidence supports updated plan] `[NL_SS_D24_07_012]` **Claire**：“现在对上了，可以按更新后的计划进。”
[ELSE IF mainAvailable] `[NL_SS_D24_07_014]` **Claire**：“跟刚才差不多，没多出新的限制。原来的计划还适用。”
[ELSE] `[NL_SS_D24_07_026]` **Claire**：“又看过一次，还没补齐。”

[ON HOLD: validate configured H0 overnight plan; commit actual position/time, carry to D25 review, no implicit transit.]
`[NL_SS_D24_07_021]` 你将实际待航位置和延期记入日志。必要监测照常进行。

---

### `SS-D24-08` · {{d24EodTimeDisplay}}（默认 17:45 ST，若等待超时则顺延）· 驾驶台 — Day 24 日终汇总
`[仅开发注释：必经场景。P0-4 时间顺延联动：显示真实船时，绝不时间倒退。]`

- `[WHEN maintenanceCleared && deckTidy.resolved]` `[NL_SS_D24_08_001]` **Claire**：“旧维修都签结了，甲板也腾清归位。明早 Marek 可以接别的活，咱们也能专心把后段航程和淡水算清楚。”
- `[WHEN maintenanceCleared && !deckTidy.resolved]` `[NL_SS_D24_08_002]` **Claire**：“底舱的旧账总算清干净了，明天 Marek 能腾出手。不过甲板那片器材还在清单上，得在 Day 26 靠泊前收完。”
- `[WHEN !maintenanceCleared && deckTidy.resolved]` `[NL_SS_D24_08_003]` **Claire**：“甲板腾清了，明天取东西能省不少劲。底舱剩下的维修明天到第三天了，一早得先排给 Marek。”
- `[WHEN !maintenanceCleared && !deckTidy.resolved]` `[NL_SS_D24_08_004]` **Claire**：“明天 Marek 一早就得先顶剩下的维修，甲板整理也还没收尾，加上新到的事，明天人手会紧一些。”
- `[IF capeWrenPhotoWindowOpenD24 === true]` `[NL_SS_D24_08_005]` 去甲板看看傍晚的 Cape Wren
- `[IF capeWrenPhotoWindowOpenD24 === false]` `[NL_SS_D24_08_006]` 先去餐厅歇一会儿，准备夜班交接

---

### `SS-D24-09` · 傍晚（Dusk）· 前甲板与餐厅 — Cape Wren 灯塔（或待航傍晚）与共享相机
`[仅开发注释：P0-4 & P1-9 修复：仅当 capeWrenPhotoWindowOpenD24 === true（已通过 Gull Cut 且实际可见）时展示 Cape Wren 灯塔；若未通过 Gull Cut 或观景条件不成立，切入掩蔽水域傍晚短段 NL_SS_D24_09_012（不假装已抵达 Cape Wren）。Claire/Marek/Sam 对白均受各自真实在场门禁保护。]`

#### 情形 1：`capeWrenPhotoWindowOpenD24 === true`（已抵达 Cape Wren）
`[NL_SS_D24_09_001]` 灯塔从山坡侧面露出来。
`[IF clairePresentAtDusk === true]` `[NL_D24_10_002]` **Claire**：“出海二十四天了，这依然是整趟航程最舒服的一刻。”
`[IF marekPresentAtDusk === true]` `[NL_D24_10_003]` **Marek**：“也清静，连船壳听着都没那么闹脾气了。”

1. **内海摄影点 #2**：`[NL_SS_D24_09_002]` 观望并拍摄 Cape Wren 灯塔
   `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_003]` **Sam**：“现在能把塔和后面的坡分开了。要留一张吗？”
   `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_004]` 他看了一眼手里那台拍立得相机，又看向岸线，没有伸手替你决定。
   - `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D24_CAPE_WREN')]` `[NL_D24_03_005]` 拍一张留念（共用相纸余 {{sharedFilmRemaining}} 张）
     - `[IF samPresentAtDusk === true && photoCaptureCommitted]` `[NL_SS_D24_09_005]` **Sam**：“拍的时候看着挺大，出来就这么一点。我得趁现在写上地点。”
   - `[IF sharedFilmRemaining === 0]` `[NL_D24_03_006]` 相纸已用完（静静看一会儿）
     - `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_006]` **Sam**：“没有新的了。餐厅那几张倒是够看一阵。”
   - `[NL_SS_D24_09_007]` 再看一会儿，不拍
     - `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_008]` **Sam**：“也行。不是每个地方都得带走一张。”
2. **和拿相机的 Sam 聊两句** `[IF samPresentAtDusk === true]` `[NL_D24_10_006]`：
   - `[IF sharedFilmRemaining >= 6]` `[NL_D24_10_007]` / `[IF sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]` `[NL_D24_10_008]` / `[IF sharedFilmRemaining === 1]` `[NL_D24_10_009]` / `[IF sharedFilmRemaining === 0]` `[NL_D24_10_010]`
   - `[IF c23H2 === 'TOOL_SECURED_RESOLVED']` `[NL_SS_D24_09_009]` **Sam**：“货舱稳住了，傍晚站这儿看灯塔也不用老惦记底下的绑带。”
   - `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_SS_D24_09_010]` **Sam**：“脑子里还在惦记楼下那个松动的支架，抬头却看着这么安静的一座灯塔。真奇妙，两件事居然能塞在同一天里。”
   - `[IF c23H2 === 'NOT_INSPECTED']` `[NL_SS_D24_09_011]` **Sam**：“楼下二号货舱还没正经查过，心里总悬着点。可站在甲板上看着岸边亮起来的灯，又觉得挺踏实的。”
3. `[NL_D24_10_014]` 去餐厅看看照片墙

#### 情形 2：`capeWrenPhotoWindowOpenD24 === false`（未通过 Gull Cut 或观景条件不成立）
`[IF !gullCutTransited]` `[NL_SS_D24_09_012]` 暮色压了下来，Cormorant 仍在 Gull Cut 外侧待航。甲板上安静得很，只有餐厅舷窗透出一点暖光。
`[ELSE]` `[NL_SS_D24_09_013]` 船已经通过 Gull Cut。现在不具备灯塔观景条件，你可以去餐厅休息。
- `[NL_D24_10_014]` 去餐厅看看照片墙

**推进**：`[NL_D24_10_015]` 结束今日，进入夜班交接

---

### `SS-D24-10` · 夜间 · 驾驶台 — Jonas 夜班交接
`[仅开发注释：必经场景。复用 NL_D24_11_001–004。P0-4 修复：仅在灯塔确在船尾且光束可见时描写灯光，否则使用中性夜色。]`

`[IF capeWrenActuallyAstern && capeWrenBeamVisible]` `[NL_SS_D24_10_001]` Cape Wren 的灯塔光束落在右舷后方，隔几秒扫过一次深色水面。驾驶台切回暗红夜灯，Jonas 接过舵轮。
`[ELSE]` `[NL_SS_D24_10_002]` 水道被夜色收紧，两岸黑影静静压在舷外。驾驶台切回暗红夜灯，Jonas 接过值守。
`[NL_D24_11_001]` **Jonas**：“舵轮交给我吧，船长。今天所有的记录都归档在海图桌上了。”
- `[IF !c23H2.resolved || !c23Sc.resolved]` `[NL_D24_11_002]` **Jonas**：“明早 Marek 一起床就得先接底舱剩下的活，你早点歇着。”
- `[ELSE]` `[NL_D24_11_003]` **Jonas**：“难得今晚底舱没挂着未完的检修单。明早应该能喘口气。”
- `[NL_D24_11_004]` 结束 Day 24，进入 Day 25

---

## PART II · DAY 25 · SHERRARD SOUND（把剩下的事情安排好）

### `SS-D25-01` · actual review/briefing (07:30 review; 08:20 if recovered transit) · 驾驶台 — Day 25 晨会与到期核心判断
`[仅开发注释：必经场景。P0-4 修复：仅当 gullCutTransited === true 时宣称 Gull Cut 已在船尾；若昨晚泊等未过，则使用 NL_SS_D25_01_005。复用 NL_D25_01_002–006、010–011。]`

`[IF gullCutTransited === true]` `[NL_SS_D25_01_001]` Day 25。Gull Cut 已经落在船尾，Sherrard Sound 的岸线比昨天开阔了些，空气里带着潮湿的松木味。距离 Day 28 · 07:30 的交付目标只剩不到三天，今天的安排直接连着后段航程。
`[ELSE]` `[NL_SS_D25_01_005]` Day 25。昨晚在 Gull Cut 外侧待航耗去了时间。船仍在等待合法通航窗口，今天的航程安排需要重新核对。

`[仅开发注释：仅未通航时运行 Day 25 复核；显示批准的当前信息和合法选项，先提交实际航行结果再播放完成句；待航时不推进船位。]`
* `[IF !gullCutTransited]` `[NL_SS_D25_01_006]` 当前通航条件：{{gullCutConfirmedConditions}}。仍未确认：{{gullCutUnknowns}}。
  - `[IF canTransitMainAtDay25Review]` `[NL_SS_D25_01_007]` 按现已核实的条件通过 Gull Cut。
  - `[NL_SS_D25_01_009]` 继续待航；记录延期，按新的船位安排今日工作。
* `[IF day25MorningTransitCommitted]` `[NL_SS_D25_01_010]` 通航完成，船头转向下一段水道。你在日志中记下实际通过时间。
`[NL_D25_01_002]` **Jonas**：“早，船长。昨晚平稳，日志放在海图桌上了。”

* `[WHEN marekLockState === 'FREE']` `[NL_D25_01_003]`
* `[WHEN marekLockState === 'LOCKED_SINGLE' && mandatoryCore === 'HOLD2' && c23H2 === 'NOT_INSPECTED']` `[NL_D25_01_004]`
* `[WHEN marekLockState === 'LOCKED_SINGLE' && (c23H2 === 'INSPECTED_UNRESOLVED' || mandatoryCore === 'SEA_CHEST')]` `[NL_D25_01_005]`
* `[WHEN marekLockState === 'LOCKED_DUAL_CHOOSE']` `[NL_D25_01_006]`

`[NL_SS_D25_01_002]` **Claire**：“航程现在按哪一版走，得和水量重新对一下。Sam 提过后舱有一批备用周转箱待洗；先核实用途和用水来源，能延期的再单列。”
`[NL_SS_D25_01_003]` **Claire**：“另外，近岸电台今早开始播最新一批地方通告。必要的航行通告驾驶台会照常收，但如果想把沿途作业点和地方信息理清，得专门派人盯一趟。”
`[IF !deckTidy.resolved]` `[NL_SS_D25_01_004]` **Claire**：“昨天甲板器材整理还没收完，剩下划出来的那片明天就到期了，别忘在板子上。”

- `[NL_D25_01_010]` 开工前先在船上走走
- `[NL_D25_01_011]` 直接打开 Day 25 派工板（09:00）

---

### `SS-D25-02` · 08:00–09:00 ST · 自由探索窗口 #2（可随时跳过）
`[仅开发注释：可选窗口，0 派遣。P1-9 修复：严格按人物在场与实际拍照状态分支；若 marekLockState !== 'FREE'，餐厅绝不出现 Marek，只显示 NL_D25_02_005。]`

- `[NL_D25_02_001]` 前甲板 | 餐厅
- `[NL_D24_03_003]` 打开派工板（09:00）

#### 热点 A · 餐厅 — Mess 照片墙
* `[IF captured('PHOTO_SS_D24_CAPE_WREN')]`
  - `[IF samPresentInMessMorning === true]`
    `[NL_SS_D25_02_001]` **Sam**：“照片里那道坡，比昨天看着小。”
    - `[NL_SS_D25_02_002]` “站在船上看，是另一回事。” → `[NL_D25_02_002]`
    - `[NL_SS_D25_02_003]` “至少这回地点写上了。” → `[NL_SS_D25_02_004]` **Sam**：“写了。免得过几天我们四个人说出四个地方。”
    - `[NL_SS_D25_02_005]` 只看照片，不说话。
  - `[IF clairePresentInMessMorning === true && !samPresentInMessMorning]` `[NL_SS_D25_02_006]` **Claire**：“把 Cape Wren 贴在墙上，餐厅倒真有点像一路走过来的样子了。”
* `[ELSE IF captured('PHOTO_SS_D24_SHORE_CABIN') && samPresentInMessMorning === true]` `[NL_D25_02_002]`
* `[ELSE IF messWallSlots.length > 0]` `[NL_SS_D25_02_009]` 软木板上安静地留着先前拍下的照片。
* `[ELSE]` `[NL_SS_D25_02_010]` 软木板上只有几枚空图钉和一张旧航线备忘条。

#### 热点 B · 餐厅 — 咖啡角 & 甲板整理环境回响
* `[IF marekLockState === 'FREE' && marekPresentInMessMorning && actualTeaEncounter]` `[NL_D25_02_004]` **Marek**：“头一回不用端着杯子往底舱跑。”
* `[IF marekLockState !== 'FREE' && redThermosPresentInMess]` `[NL_D25_02_005]` 桌上只留着他匆忙放下的空红保温杯，人已经在梯口准备下舱。
* `[IF deckTidy.resolved && deckAccessState === 'OPTIMIZED_REACH']` `[NL_SS_D25_02_007]` 门口架子上，昨天归位好的缆具和防水袋整整齐齐贴着标签，顺手就能拿取，再也不用翻找。

#### 热点 C · 前甲板 — 内海摄影点 #3（清晨水道薄雾）
- `[NL_SS_D25_02_008]` 清晨水道薄雾
- `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D25_CHANNEL_MIST')]` `[NL_D24_03_005]`
- `[IF sharedFilmRemaining === 0]` `[NL_D24_03_006]`
- `[NL_D25_02_007]` 先不拍，返回

---

#### 可选热点 D · 旧零件盒
[IF before work && Marek present && Captain present && !criticalNavigation]
`[NL_SS_D25_02_011]` 工具箱里有个装旧零件的小盒子。Marek 顺手把盖子按住。
`[NL_SS_D25_02_012]` **Captain**：“这些还用得上？”
`[NL_SS_D25_02_013]` **Marek**：“有的。”
`[NL_SS_D25_02_014]` **Captain**：“剩下的呢？”
`[NL_SS_D25_02_015]` **Marek**：“等我想起来扔。”
`[NL_SS_D25_02_016]` **Captain**：“看来今天也想不起来。”
`[NL_SS_D25_02_017]` **Marek**：“先干活吧。”
[ELSE if box accessible: prop only; no dialogue.]
---

### `SS-D25-03` · 09:00 ST · Captain's Journal — Day 25 派工板
`[仅开发注释：必经场景。复用共享 Mandatory 提示 NL_D25_03_001–004 与确认按钮 NL_D24_04_012。强制占位后不足两名自由人员时，不生成普通随机运营候选。]`

- `[IF marekLockState === 'LOCKED_SINGLE']` `[NL_D25_03_001]`
- `[IF marekLockState === 'LOCKED_DUAL_CHOOSE']` `[NL_D25_03_002]` / `[NL_D25_03_003]` / `[NL_D25_03_004]`
- `[IF c23H2 === 'NOT_INSPECTED']` `[NL_D24_04_001]` / `[NL_D24_04_002]`
- `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_D24_04_003]` / `[NL_D24_04_004]`
- `[IF !c23Sc.resolved]` `[NL_D24_04_005]` / `[IF sc.stage1]` `[NL_D24_04_006]` / `[ELSE]` `[NL_D24_04_007]`
- `[IF !deckTidy.resolved]` `[NL_SS_D25_03_001]` 甲板整理收尾（`25-C3` · Day 26 到期）
  `[NL_SS_D25_03_002]` 继续清理昨天标出的剩余甲板范围，完成收纳、固定与取用安排。
- `[NL_SS_D25_03_003]` 淡水储量与剩余航程安排（`25-C4` · Day 27 到期）
  `[NL_SS_D25_03_004]` 核实船上可用淡水储量、近期消耗与剩余航程需求，形成有依据的可执行用水安排。
- `[NL_SS_D25_03_005]` 近岸电台最新通告（`25-D1` · 仅今日）
  `[NL_SS_D25_03_006]` 接收并整理地方近岸电台通告，核对发布时间、适用区域与地方作业称呼。未派遣时必要航行通告仍照常接收。
- `[IF eligible('25-O1')]` `[NL_SS_D25_03_007]` 沿途作业点资料整理（`25-O1` · 运营候选）
  `[NL_SS_D25_03_008]` 派工前已取得的沿途资料分散在不同记录里，需汇总并对照位置、时段与有效性形成参考。
- `[IF eligible('25-O2')]` `[NL_SS_D25_03_009]` 物资取用记录核对（`25-O2` · 运营候选）
  `[NL_SS_D25_03_010]` 甲板器材位置已调整但正式台账尚未同步，需对照新位置核清数量并更新记录。
- `[IF eligible('25-O3')]` `[NL_SS_D25_03_011]` 货物附件与标签整理（`25-O3` · 运营候选）
  `[NL_SS_D25_03_012]` 现有记录显示仍有货物附件对应或标签工作未完，需核对归属并补齐存放记录，不打开仪器箱。
- `[IF eligible('25-O4')]` `[NL_SS_D25_03_013]` 备用维修物资定位（`25-O4` · 运营候选）
  `[NL_SS_D25_03_014]` 仍有真实未完维修的偏技术规格备件待核对，需定位清点并区分可用与待确认项。
- `[IF hasEligibleRecovery('R1', 25)]` `[NL_SS_D24_04_014]`
- `[IF hasEligibleRecovery('R2', 25)]` `[NL_SS_D24_04_015]`
- `[NL_D24_04_012]` 确认派工，推进航程

---

### `SS-D25-04` · 13:30–14:00 ST · 午间工作进度检查（P0-6：进行中 ≠ 完成）
* `[IF marekOn('25-C1') && h2WorkStatus === 'IN_PROGRESS']` `[NL_SS_D25_04_001]` **Marek（对讲机）**：“二号货舱正在按步走，船长。打完横撑再把记录核一遍，签结前先不算完。”
* `[IF marekOn('25-C2') && scWorkStatus === 'IN_PROGRESS']`
  - `[IF d25EntryScStage1Done === true]` `[NL_SS_D25_04_002]` **Marek（对讲机）**：“滤网先前已经清过，今天专门盯冷却水流读数。等整段跑稳了我再上来签字。”
  - `[ELSE IF scStage1DoneBy1400 === true]` `[NL_SS_D25_04_003]` **Marek（对讲机）**：“滤网刚清完在复装，马上接水流测试。两步都跑完才给你签结。”
  - `[ELSE]` `[NL_SS_D25_04_006]` **Marek（对讲机）**：“滤网还在清理复装中，随后接冷却水流测试。等两步都跑完再签结。”
* `[IF waterTaskAssigned === true]` `[NL_SS_D25_04_004]` 海图桌一角摊开了储量读数、近期消耗单和航程表，纸角压着一个水杯留下的浅圆印，核对还在进行中。
* `[IF radioTaskAssigned === true]` `[NL_SS_D25_04_005]` 听筒里断断续续传来地方地名、作业时段和呼号，笔尖在记录本上沙沙划过。
- `[NL_D24_00_004]` 继续

---

### `SS-D25-05` · 15:00–17:00 ST · 下午工作结算 — 核心与日常任务（P0-5 & P0-6）
`[仅开发注释：必经场景。保留用户选定 Marek A2 (NL_D25_06_002) 与 B2 (NL_D25_06_009) 英文原文。P0-2 修复：NL_D25_06_004 仅用于 sc.stage1CompletedDay === 24；若 S1 完成于 Day 23 则用时间准确的 NL_SS_D25_05_029。P0-5 修复：淡水任务严格五态分离（未派遣 / 数据不足 / 核对完成单方案 / 核对完成双方案 / 确认关闭），核对与确认完成前绝不提前宣布关闭 Core！]`

#### 1) `25-C1` / `25-C2` 到期核心维修实际结算
* `[IF Marek 主派 C23-H2 && h2Settlement === 'TOOL_SECURED_DONE']`
  - `[IF d25EntryH2 === 'NOT_INSPECTED']` `[NL_D25_06_001]`
  - `[ELSE IF state.cores.SEA_CHEST.resolved === true]` `[NL_D25_06_002]`
  - `[ELSE]` `[NL_D25_06_009]`
* `[IF Marek 主派 C23-H2 && h2Settlement !== 'TOOL_SECURED_DONE']` `[NL_D25_06_003]`
* `[IF Marek 主派 C23-SC && scSettlement === 'RESOLVED']`
  - `[IF d25EntryScStage1Done === true && sc.stage1CompletedDay === 24]` `[NL_D25_06_004]`
  - `[ELSE IF d25EntryScStage1Done === true && sc.stage1CompletedDay === 23]` `[NL_SS_D25_05_029]` **Marek**：“之前清好的滤网不用再拆。今天我把冷却水流核查完、把整项签结了，船长。明天不用再挂着这活了。”
  - `[ELSE]` `[NL_D25_06_005]`
* `[IF Marek 主派 C23-SC && scSettlement !== 'RESOLVED']` `[NL_D25_06_006]`
* `[IF dualDueOtherCoreOverdue === true]` `[NL_D25_06_007]`

#### 2) `25-C3` 甲板整理收尾结算
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'SAM']` `[NL_SS_D25_05_001]` **Sam**：“昨天剩下的那片也清利索了。常用器材都在顺手的位置，甲板通道和系泊区全腾出来了。”
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'MAREK']` `[NL_SS_D25_05_002]` **Marek**：“剩下的器材全上绳固定好了，工作区留得够宽。明天靠泊准备不会绊手绊脚。”
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'CAPTAIN']` `[NL_SS_D25_05_003]` 你按优先级把昨天留下的剩余范围收尾固定，顺手更新了甲板存放清单。
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'CLAIRE']` `[NL_SS_D25_05_004]` **Claire**：“照着昨天的遗留清单逐件补齐贴号了。整片范围现在都对得上账。”
* `[WHEN d25DeckSettlement === 'PARTIAL']` `[NL_SS_D25_05_005]` 剩余甲板整理范围继续保留进度，将于明天 Day 26 到期。

#### 3) `25-C4` 淡水储量与剩余航程安排结算（六态严格门禁 · 受 WATER-01 配置保护）
* `[WHEN waterState === 'UNASSIGNED']`
  `[NL_SS_D25_05_030]` 今日未安排淡水储量与剩余航程核对，该项保持未完成状态（Day 27 到期）。
* `[WHEN waterState === 'ASSIGNED_DATA_INSUFFICIENT']`
  `[NL_SS_D25_05_022]` 桌上的记录仍缺关键核对项。你把已经查清的读数与缺口一并留存，暂不签发完整方案，明天继续补齐（Day 27 到期）。
* `[WHEN waterState === 'VERIFIED_NO_FEASIBLE_PLAN']`
  `[NL_SS_D25_05_033]` 储量、用量和剩余航程已经核对，但当前没有满足储备目标的可行方案。记录预计缺口，留待后续处理。
  - `[NL_SS_D25_05_034]` 〔实际预测；不可用方案 N/A〕
* `[WHEN waterState in ['VERIFIED_SINGLE_PLAN', 'VERIFIED_TWO_PLANS']（核对已完成，等待方案确认后才关闭 Core）]`
  - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_006]` 你把实际储量读数与现有航程资料并排放开，逐项划去重复计算的部分。桌上已经摆出有依据的核对结果，只差把执行方案定下来。
  - `[IF actor === 'SAM']` `[NL_SS_D25_05_007]` **Sam**：“我把用途分开记了。那批备用周转箱的用途和清洗计划也核过，能不能延后看这张单子。”
  - `[IF actor === 'MAREK']` `[NL_SS_D25_05_008]` **Marek**：“水舱读数和用水记录核过了。实测值和航程估算分开写，免得混在一起。”
  - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_009]` **Claire**：“清洁这笔预算重复加了。我找到原单，已经改过，这张才是核对后的。”
    `[NL_SS_D25_05_010]` 她在旧稿上划了一道清晰的标记，没有把它塞到新稿下面假装没有发生。
  - `[NL_SS_D25_05_011]`
    > **已确认可用储量**：{{waterConfirmedReserve}} | **已核对近期消耗**：{{waterRecentUsage}} | **剩余航程估算依据**：{{waterPassageBasis}} | **需重新核对的触发条件**：{{waterRecheckTriggers}}
  - [IF verified inputs] `[NL_SS_D25_05_034]` 正常预计抵达余量：{{normalArrivalReserve}}｜延期清洗预计余量：{{deferredArrivalReserve}}｜储备目标：{{arrivalReserveTarget}}
  - `[IF waterState === 'VERIFIED_SINGLE_PLAN'（仅存在唯一可行方案）]`
    `[NL_SS_D25_05_031]` 核对结果显示当前仅有一项可执行方案：{{waterSinglePlanSummary}}。
    - `[NL_SS_D25_05_032]` 确认该用水安排并签结归档（`waterState = 'RESOLVED'`）
  - `[IF waterState === 'VERIFIED_TWO_PLANS'（存在两个可行方案）]`
    - `[NL_SS_D25_05_012]` 保持原安排，按写明的条件复核。
      - `[IF actor === 'SAM']` `[NL_SS_D25_05_013]` **Sam**：“那就把用途写清楚。大家知道按什么用，比只说一句‘省着点’有用。”
      - `[IF actor === 'MAREK']` `[NL_SS_D25_05_014]` **Marek**：“行。条件变了就重算，不拿今天这张单子一直硬套到最后。”
      - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_015]` **Claire**：“我会把需要重新核对的条件清清楚楚写在结尾。”
      - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_016]` 你把正常用水安排与复核条件一并落进日志。
    - `[NL_SS_D25_05_017]` 这批备用周转箱清洗延后，标好待办。
      - `[IF actor === 'SAM']` `[NL_SS_D25_05_018]` **Sam**：“行。箱子单放着，别当成已经洗好的备用箱。交接时把待办带过去。”
      - `[IF actor === 'MAREK']` `[NL_SS_D25_05_019]` **Marek**：“只推迟这一批箱子。必要的饮用、卫生和安全用水照旧。”
      - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_020]` **Claire**：“我把暂缓范围和之后重新放开的触发条件分开记好。”
      - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_021]` 你在安排旁写清了暂缓范围，没有把它扩大成笼统禁令。

  - [IF one or two feasible plans] `[NL_SS_D25_05_035]` 暂不确认，保留核对成果。

#### 4) `25-D1` 近岸电台最新通告结算（P1-7 具体成果：`radioInsightFlags`）
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'SAM' && aliasVerified && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_023]` **Sam**：“电台上说的是‘旧棚屋’。我对了船上的地方资料，就是北岸作业点。不是新地点。” `[NL_SS_D25_05_024]` 他在原称呼旁注上正式海图名，没有删掉广播里的原话。
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'CLAIRE' && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_025]` **Claire**：“原通告到15:00；10:40收到的更新改到17:00。我留了原文，摘要按最新记录写。”
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'MAREK' && localMessageReceived]` `[NL_SS_D25_05_026]` **Marek**：“收到的记录里，跟本船有关的时段和作业范围都摘出来了。其他信息没展开。”
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'CAPTAIN' && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_027]` 你发现摘要仍沿用15:00的旧时段，将它改为10:40更新中的17:00，保留原始记录。
* [WHEN completed && actor-specific evidence guard fails] `[NL_SS_D25_05_036]` 目前只有已收到的原始记录；尚未核实的地名或时段仍留作待核。

* `[WHEN d25D1Status === 'UNASSIGNED']` `[NL_SS_D25_05_028]` 今天没有专人整理近岸地方通告，不生成额外地方线索；必要航行安全通告仍按常规流程正常接收。

- `[NL_D24_00_004]` 继续

---

### `SS-D25-06` · 16:30–17:30 ST · 下午工作结算 — 运营候选与条件性 Recovery（P1-8 修复）
`[仅开发注释：若今日未结算任何运营候选或 Recovery，跳过直进 SS-D25-07。P1-8 修复：Recovery 由 incident.executorId 发起（不默认全由 Captain 发起）；若涉事另一方正在冲突岗位工作且无合法会面窗口，不得强行召集，推迟至可行窗口并保留长期有效。]`

#### 1) Day 25 运营候选结算（`25-O1`–`25-O4`）
* **`25-O1` 沿途作业点资料整理**
  - `[NL_SS_OP_D25_O1_INTRO]` 派工前散落在多份记录里的沿途作业点信息需要汇总对照，绝不预支今天尚未完成的电台结果。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O1_CLA]` **Claire**：“来源、时段和适用海域全对清了，拿来做参考不会串台。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O1_SAM]` **Sam**：“把地方作业习惯和潮汐时段合在一起看，哪儿什么点有人忙活一下就清楚了。”
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O1_CAP]` 你把紧贴本船航线的几处作业点择出来汇成一页，其余沿岸背景没多铺陈。
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O1_MAR]` **Marek**：“有操作限制和净空要求的地方我都标红了，其余资料记的比较简略。”
* **`25-O2` 物资取用记录核对**
  - `[NL_SS_OP_D25_O2_INTRO]` 甲板器材挪了新位置，正式台账还没跟上，需要核对数量与实际取用点。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O2_CLA]` **Claire**：“实际位置、数量和台账现在全对上了。昨天已经同步过的那几栏没重做。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O2_SAM]` **Sam**：“按大家平时真会怎么拿东西顺手改了台账，翻开一眼就能找到。”
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O2_CAP]` 你把变动最大的几项主器材位置和数量更新进了台账，细节留待后续补充。
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O2_MAR]` **Marek**：“工具和维修器材对应的台账全对准了，非技术类的日用物资我只顺手勾了一下。”
* **`25-O3` 货物附件与标签整理**
  - `[NL_SS_OP_D25_O3_INTRO]` 清单里仍有部分货物附件与外箱标签未完全对应，需补齐归属记录，不拆开科研仪器箱。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O3_CLA]` **Claire**：“附件、标签和货箱编号逐项对上了。仪器内部情况保持未开箱记录。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O3_SAM]` **Sam**：“按卸货和用途把附件归了位，还写清了取用顺序，靠岸卸货时省得抓瞎。”
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O3_CAP]` 你按卸货优先级把要紧的附件和标签归了类，关联说明写得比较紧凑。
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O3_MAR]` **Marek**：“带接口和支架的技术附件我都核准归箱了，普通打包件归类粗了点。”
* **`25-O4` 备用维修物资定位（偏技术规格范围）**
  - `[NL_SS_OP_D25_O4_INTRO]` 针对仍未解决的维修需求，还有一批偏技术规格的备件需要核清可用与待确认项。
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O4_CLA]` **Claire**：“按清单逐条核对了标记和实际存放格，缺的规格也单独列出来了。”
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O4_MAR]` **Marek**：“尺寸、耐压等级和维修需求全对上号了，能直接顶用的放最前面，待确认的单独隔开。”
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O4_SAM]` **Sam**：“箱子和工具都搬到顺手的位置准备好了，有两件技术规格我没把握，留着标了待确认。”
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O4_CAP]` 你把清单上的主要备件位置找齐标出，详细技术参数留待开工核验。

#### 2) 条件性 Recovery 结算（事件驱动模板 · 动态执行者与在场门禁）
* **`R1` 把昨天的话说开**（`WHEN recoveryExecuted === 'R1' && incident.status === 'OPEN' && recoveryParticipantsAvailable`）
  - `[NL_SS_REC_R1_001]` 收班后的餐厅里，{{recoveryExecutor}} 和 {{recoveryPartner}} 把话落回那件事：{{incidentSummary}}。
  - `[NL_SS_REC_R1_002]` **{{recoveryPartner}}**：“我想把当时的情况说清楚。”
  - `[NL_SS_REC_R1_003]` 两人对照当时的记录，把仍有分歧的地方说清楚，并确认下一步的做法。
  - `[NL_SS_REC_R1_004]` **{{recoveryPartner}}**：“好。后面的活照常往下走。”
* **`R2` 换个角度听你说**（`WHEN recoveryExecuted === 'R2' && incident.status === 'OPEN' && recoveryParticipantsAvailable`）
  - `[IF executorIsThirdParty]` `[NL_SS_REC_R2_001]` 趁着交班后的空档，{{recoveryExecutor}} 找来 {{involvedActorA}} 与 {{involvedActorB}}，在海图桌旁把先前的争执摊开重看：{{incidentSummary}}。
  - `[IF executorIsThirdParty]` `[NL_SS_REC_R2_002]` **{{recoveryExecutor}}**：“先别急着辩对错。当时各自盯着的是哪一块，又以为对方在否定什么？”
  - `[IF executorIsInvolvedParty]` `[NL_SS_REC_R2_005]` 收班后，{{recoveryExecutor}} 找到 {{recoveryPartner}}，提起先前的分歧：{{incidentSummary}}。
  - `[IF executorIsInvolvedParty]` `[NL_SS_REC_R2_006]` **{{recoveryExecutor}}**：“我想听听你当时是怎么判断的，也把我那边的情况说清楚。”
  - `[NL_SS_REC_R2_003]` 他们对照当时的记录，分别说明自己的判断和需要澄清的地方，并确认下一步的做法。
  - `[NL_SS_REC_R2_004]` **{{involvedActorA}}**：“早这么说清就省事多了。下回遇上类似的事，先把各自的前提对一遍。”

- `[NL_D24_00_004]` 继续

---

### `SS-D25-07` · 傍晚 · 自由探索窗口 #3（餐厅 / 驾驶台，可一键跳过）
`[仅开发注释：可选窗口，0 派遣。P0-6 & P1-9 修复：Marek 傍晚对白严格按今日真实完工状态分流（全部已解 / 今日完工但另有逾期 / 今日未签结），绝不在未签结时宣称“今天这项做完了”！复用 NL_D25_07_001–002、004、006、008–013。]`

- `[NL_D25_07_001]` 餐厅 | 驾驶台
- `[NL_D25_07_002]` 写夜班航行日志

#### 热点 A · 餐厅 — 照片墙与和 Sam 聊两句
- `[IF samPresentInMessEvening && sharedFilmRemaining >= 6]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_001]` **Sam**：“昨天在 Cape Wren 那会儿聊起相机，这盒相纸现在还剩 {{sharedFilmRemaining}} 张，够留给北光站了。” / `[ELSE]` `[NL_D25_07_004]`
- `[IF samPresentInMessEvening && sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_002]` **Sam**：“昨天在灯塔边还说挑着拍，现在就剩 {{sharedFilmRemaining}} 张相纸了，最后得留一张给北光站。” / `[ELSE]` `[NL_D25_07_006]`
- `[IF samPresentInMessEvening && sharedFilmRemaining === 1]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_003]` **Sam**：“记得昨天在 Cape Wren 聊相纸吗？现在真就只剩最后一张了，留着拍北光站吧。” / `[ELSE]` `[NL_D25_07_008]`
- `[IF samPresentInMessEvening && sharedFilmRemaining === 0]` `[NL_D25_07_009]`

#### 热点 B · 餐厅 — Marek 傍晚过餐厅与甲板环境回响
* `[IF c23H2.resolved && c23Sc.resolved && marekPresentInMessEvening === true]`
  `[NL_SS_D25_07_004]` Marek 结束工作后经过餐厅，把红保温杯稳稳放在桌上，拉出椅子坐下。
  `[NL_SS_D25_07_005]` **Marek**：“今天没留半截维修。”
* `[ELSE IF marekDay25TaskResolved === true && hasOverdueCore === true && marekPresentInMessEvening === true]`
  `[NL_SS_D25_07_006]` Marek 擦干手从餐厅门口经过，手里拎着红保温杯，神色平静。
  `[NL_SS_D25_07_007]` **Marek**：“今天这项做完了。下一项还在日志上，明天接着来。”
* `[ELSE IF marekDay25TaskResolved === false && marekPresentInMessEvening === true（P0-6 修复：今日未签结）]`
  `[NL_SS_D25_07_010]` Marek 端着红保温杯经过餐厅，神色沉稳：“今天的进度都记在日志里了，没签结的部分明天接着收。”
* `[IF deckTidy.resolved && deckAccessState === 'OPTIMIZED_REACH']`
  `[NL_SS_D25_07_008]` 过道角落的备用缆扣和防水灯都挂在腾出来的钩子上，随手就能取下，不必翻箱倒柜。

#### 热点 C · 驾驶台 — 和准备接夜班的 Jonas 聊一会儿
`[NL_D25_07_010]` 夜灯亮了起来，Jonas 端着一杯刚泡好的热咖啡走上驾驶台，准备接夜班。
`[NL_D25_07_011]` **Jonas**：“快到点接班了。挺有意思的，每次离靠岸还剩两天，船上反而会静下来。连码头影儿还没见着，大伙儿心里就已经开始收拾行李了。”
- `[IF jonasKnowsThermosLeftTwice]` `[NL_D25_07_012]`
- `[ELSE IF marekLockState !== 'FREE']` `[NL_SS_D25_07_011]` “Marek 的红杯子倒是一直跟着他。活忙完了，才有空喝口热的。”
- `[IF jonasKnowsMorningTeaFiveMinutes]` `[NL_D25_07_013]`
- `[ELSE IF marekLockState === 'FREE']` `[NL_SS_D25_07_012]` “今天底舱没那么多旧活压着了。希望他能喝上口热茶。”
- `[NL_SS_D25_07_009]` **Jonas**：“同一段岸线，白天看全是山坡和树，到了夜里就只剩水声和几处零星灯火。你早点歇着吧，船长。”

---

### `SS-D25-08` · 夜间 · Captain's Log — Day 25 航行日结与 Day 26 交接
`[仅开发注释：必经场景。复用 NL_D25_08_011–012。]`

`[IF gullCutTransited]` `[NL_SS_D25_08_001]` Day 25 · 夜间 · Sherrard Sound — 水道趋于宽阔，两岸暗影平稳向船尾退去。Cormorant 保持向北航向，距离 Day 28 · 07:30 交付目标还有最后两天多。
`[ELSE]` `[NL_SS_D25_08_012]` Day 25 · 夜间 · Sherrard Sound — 船仍在 Gull Cut 外待航。实际位置与延误已记入日志，交付目标仍是 Day 28 · 07:30。
`[NL_SS_D25_08_002]` 底舱维修：{{d25WorkSummary}}
`[NL_SS_D25_08_003]` 甲板整理：{{d25DeckSummary}}
`[NL_SS_D25_08_004]` 淡水安排：{{d25WaterSummary}}
`[NL_SS_D25_08_005]` 近岸电台与沿途记录：{{d25RadioSummary}}
`[NL_SS_D25_08_006]` Gull Cut 航迹：{{d25GullCutSummary}}
- `[IF hasOverdueCore === true]` `[NL_SS_D25_08_007]` {{queuedCoreName}} 已进入逾期队列并带入 Day 26，须优先处理并承担后续运营影响。
- `[IF !deckTidy.resolved]` `[NL_SS_D25_08_008]` 甲板器材整理将于明天 Day 26 到期，须完成剩余范围。
- `[IF !waterPlan.resolved]` `[NL_SS_D25_08_009]` 淡水储量与剩余航程安排尚未齐备，须在 Day 27 到期前补全。
- `[IF pendingIncidents.some(i => i.status === 'OPEN')]` `[NL_SS_D25_08_010]` 船上仍有未收尾的人际或受挫记录留在待处理队列，可在后续合适时机安排沟通。
- `[IF allCurrentCoresCleared && !hasOpenRecovery && gullCutTransited]` `[NL_SS_D25_08_011]` 前两天的核心工作都已签结归档，明天可以轻装进入最后一段近岸航程。
`[IF gullCutTransited]` `[NL_D25_08_011]` 你合上日志本，关掉海图桌上的小灯。甲板下柴油机平稳地低鸣着，*Cormorant* 继续向北航行。
`[ELSE]` `[NL_SS_D25_08_013]` 你合上日志本，关掉海图桌上的小灯。Jonas 接过值守，船仍留在待航水域。
- `[IF gullCutTransited]` `[NL_D25_08_012]` 结束 Day 25，继续向北
- `[ELSE]` `[NL_SS_D25_08_014]` 结束 Day 25，进入 Day 26
