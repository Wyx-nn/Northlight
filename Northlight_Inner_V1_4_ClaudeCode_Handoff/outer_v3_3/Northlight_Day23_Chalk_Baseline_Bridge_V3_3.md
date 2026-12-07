# Day 23 → Day 24 · Sam H2-01 粉笔基线桥接（批准规则）

## 最小内容补丁：仅在 Sam 实际检查 Hold 2 成功结算时显示

中文（Sam）：
> “我也在甲板上标了 H2-01 现在的位置。之后要是动了，至少有个对照。”

English (Sam):
> "I marked H2-01's position on the deck, too. At least we'll have something to compare it to if it shifts."

不可把这句加到 Marek-only 检查、Sam 未执行、仅 Captain 协助、派遣但未结算、legacy 没有 provenance 的 Day23 记录。尽量嵌入已有检查结算反馈或既有 Evidence 结果的相邻行；不要重做 Day23 settlement。

## 一致的证据来源

- 仅当 Day23 `INSPECT_SUPPORTS` stage `DONE` 且 `performers.includes('SAM')`，其对应成功执行事件实际落库时，创建一次 `EV_D23_H2_CRATE_REFERENCE`。
- `object='H2-01 crate floor position'`，`sourceEvidenceId` 指向实际 Day23 检查/附加证据 ID，`markedBy='SAM'`，`markedDay=23`；不是 6mm 维修松动。
- 只记录**标线的存在和位置参照**，不要虚构测量到的移动距离或坐标。
- Day24 10:30 位移状态基于真实基线可追溯，且只有 Sam 合理在场时才报告。
- 对现有真实 Day23 合法存档：必须通过证据版本迁移或单次确定性补录，在可核实 Sam stage performer 的情况下提供 provenance；绝不对未知存档凭状态猜测。
- 后续如在 11:30/12:00/Day25 才发现位移，仍不得声称 Day24 10:30 玩家已经知道。

**Code handoff**：见 `Northlight_D24_D25_Event_Selectors_V3_3.mjs`（纯参考接口）及 `Northlight_V3_3_Integration_Contract.md`（实际状态适配）。
