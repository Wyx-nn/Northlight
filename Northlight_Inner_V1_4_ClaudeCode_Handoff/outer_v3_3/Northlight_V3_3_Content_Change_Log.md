# V3.3 内容冻结与变更清单

## 用户已确认（不得再暗中改写）
1. Day25 RECV 首轮选项 1 根据核实/粗略/无具体 ETA 三态变更玩家文案，选项语义和 A/B/C 谈判结算不变。
2. Marek 完成 Day25 已知 Hold2 工具加固后，两项旧 Core 全完使用用户选定 Gemini **A2** 原文；Sea-chest 未完使用 **B2** 原文；英文不再优化。
3. Day23 Sam 实际完成检查时创建 H2-01 箱位粉笔线；不能从 `inspected=true` 反推，也不把支架 6mm 当作货箱位移量。
4. Day24 Sam 在 D24-SWELL 或有有效位置记录的 Reserve 经过货舱时，能够在 10:30 发现位移，两种路径独立对白；Reserve 不免费完成 SWELL。
5. Day24 10:30 物理轻微位移是有前提的固定事件，发现与否独立；不新增随机事故或自动货物损坏。
6. Day25 Marek 真实进 Hold2 检查才可能延迟发现此前未观察的箱位变化，不能倒推移动时间。
7. 面向教授的叙事难度声明：Day22–23 tutorial，Day24–25 foundational novice with identifiable successful path，Day26–28 planned complex opportunity costs。

## 质量修正
- Gemini 14 条候选误译中，在正式英文 V3.3 中应用可匹配的语义与语气修正；Day25 无 ETA 电台对白按已确认的动态意图重新拟写，以免把交付点误作 ETA 时间窗。
- 统一 `d25.recvActor` 规则为大写 `CLAIRE`/`CAPTAIN`；Day25 Branch C 全部分支的已核实 ETA 必须通过 hasVerifiedEtaAt1130 门禁。

## 必须继续审批 / 不得自动上线
- DEC-02 具体粗略、核实 ETA 时间窗和生成方式；无批准数值时不得强称已核实窗口。
- DEC-05 Day24 Northern Star 06:30 具体读数及证据；无批准来源时跳过数值广播。
- Day26–28 外部承诺违反、双 Core 到期后的真实成本与最终结局，现阶段仅保留 handoff，不生成实际扣分或损坏。
- 新增的短对白是本次整理的制作定稿候选；Day23/Day25 被用户选择的语义及原文规则优先于任何自由润色。

## 注意
这份文件是**内容/状态接口冻结包**，不是仓库已落地的可运行分支；运行、存档恢复与迁移须经真实代码测试。
