# Northlight — 更新后的术语统一表（TERMINOLOGY_GLOSSARY_V2）

**依据**：以原 `TERMINOLOGY_GLOSSARY.md`、`content/route-outer.zh.js`、`content/route-inner.zh.js` 及 2026-11-24 已批准命名规范为基准，解决全部 15 组短标签中译不统一问题，并统一 Debrief 与正片之间的术语。

## 1. 核心世界观与场所/物件术语（正式统一标准）

| 英文标准 (EN) | 简体中文标准 (ZH) | 备注 / 规范来源 |
|---|---|---|
| Wheelhouse | 驾驶台 | 地点名称统一用 Wheelhouse；对讲机口头呼叫保留 `"Bridge—Marek"`；禁用 `"Bridge Wing"` / `"翼桥"` |
| Foredeck | 前甲板 | 统一 |
| Mess | 餐厅 | 统一 |
| Hold 2 | 2 号货舱 | 按 `route-outer.zh.js` 与 `route-inner.zh.js` 统一为阿拉伯数字 + 空格 |
| Engine room | 轮机舱 | 统一 |
| Sea-chest / Sea-Chest Maintenance | 海底门 / 海底门维护 | 全库统一用“海底门”（正片与 Debrief 均已统一） |
| Captain’s Journal / Journal | 船长手记 | 修正 `dayflow.jw_ro` 原误用“航海日志”为“船长手记” |
| Records & Log | 记录与日志 | 统一 |
| Today’s Work | 今天的工作 | 统一 |
| Reserve | 预备 | 统一 |
| Off Duty | 休息中 | 统一 |
| Photo wall | 照片墙 | 统一 |
| Coffee corner | 咖啡角 | 统一 |
| M/S Cormorant | Cormorant 号 | 中文正文统一用 `Cormorant 号`；英文保持 `M/S Cormorant` / `Cormorant` |
| Point Meridian | Meridian 岬 | 统一 |
| Outer Pelagic | Outer Pelagic 外海航线 | 统一 |
| Sherrard Sound | Sherrard Sound 内海航线 | 统一 |
| Northlight Research Station / Northlight Ops | Northlight 研究站 / Northlight 研究站调度 | 统一 |
| Gull Cut / Cape Wren | Gull Cut / Cape Wren 灯塔 | 英文专名不强译 |
| Day N / HH:MM ST | 第 N 天 / 船时 HH:MM | 统一空格与时间格式 |
| OBSERVED / ESTIMATED / UNKNOWN | 观察到 / 估计 / 未知 | 修正 `notes.outer_d24_sam_cargo_note.text` 原“不知道”为“未知” |
| Normal plan / Wider reserve margin | 常规方案 / 宽余量方案 | 统一 `prompts.inner_val_water_*` 与 Debrief `DB.I04.*` 叫法 |

## 2. 15 组多译法短标签统一建议（对照原 Glossary）

| 英文短标签 (EN) | 原多译法 | 建议统一中文 (ZH) | 适用语境区分 |
|---|---|---|---|
| Available | 可安排 (2) · 可获得 (1) | 船员状态：`可安排`；信息状态：`可获得` | 语义不同，按语境二选一固定 |
| Change | 修改 (1) · 变化 (1) | 操作按钮：`修改`；状态记录：`变化` | 按动/名词性固定 |
| Changes | 变动 (1) · 调整次数 (1) | 统计计数：`调整次数` | 与 `Swaps` 保持一致 |
| Crew | 每个人做的 (1) · 船员 (1) | `船员` | 统一 |
| From today’s work | 今天的工作意味着 (1) · 来自今天的工作 (1) | `来自今天的工作` | 更克制简洁 |
| M/S Cormorant | Cormorant 号 (1) · M/S Cormorant (1) | `Cormorant 号` | 与脚本文件头一致 |
| Morning | 早晨 (5) · 上午 (1) | 时段标签：`早晨`；09:00–12:00 班次：`上午` | 按时间锚点区分 |
| Not known | 还不知道 (2) · 不知道 (1) · 还不知道的 (1) | `尚不清楚` / `未知` | 列表标签统一用 `未知` |
| Not started | 没有开始 (1) · 尚未开始 (1) | `尚未开始` | 书面更统一 |
| Now | 现在 (1) · 当前 (1) | 状态标签：`当前` | 与时间轴一致 |
| Open today’s assignment board (09:00) | 打开今天的派工板（09:00） (2) · 直接打开今日派工板（09:00） (1) | `打开今天的派工板（09:00）` | 统一 |
| Progress | 进度 (1) · 航程进度 (1) | `航程进度` | 更清晰 |
| Still open | 还没做完 (1) · 仍未解决 (1) | 任务状态：`仍未解决` | 与核心状态一致 |
| Time | 时间 (1) · 停留时间 (1) | 面板耗时统计：`停留时间`；时刻：`时间` | 按指标含义区分 |
| Time on the board | 停留时间 (1) · 在面板上的时间 (1) | `面板停留时间` | 简洁明了 |
