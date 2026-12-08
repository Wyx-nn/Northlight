# Terminology glossary (EN ⇄ 简体中文)

**There is no official style guide or glossary in the repository.** This glossary is DERIVED from the text as it stands, and nothing in it is a new rule. Use it to keep terms consistent. Where one English term already has several Chinese renderings, the table shows all of them with their counts; that is an editorial decision for the review, and nothing here decides it.

## Naming conventions stated in the source files

- Outer route Chinese file header (`content/route-outer.zh.js`): 名称按游戏已有写法统一（驾驶台、前甲板、2 号货舱、海底门、Cormorant 号、Meridian 岬、Northlight 研究站、第 N 天）。
- Inner route Chinese file header (`content/route-inner.zh.js`, generated): 驾驶台、前甲板、2 号货舱、海底门、Cormorant 号、第 N 天。
- Approved corrections of 2026-11-24 (`tools/route-outer/README.md`): the game's names (Wheelhouse as a place; spoken calls like "Bridge—Marek" stay; Foredeck; no Bridge Wing), "grey", typographic quotation marks, no stage directions or developer codes in player text.
- Ship time is written "ST" in English and "船时" in Chinese; days as "Day N" / "第 N 天".

## Key terms as used now

| EN | ZH as used (count) |
|---|---|
| Wheelhouse | 驾驶台 (41) |
| Foredeck | 前甲板 (7) |
| Mess | 餐厅 (7) |
| Hold 2 | 2 号货舱 (4) |
| Engine room | 轮机舱 (1) |
| Journal | 船长手记 (2) |
| Captain’s Journal | 船长手记 (1) |
| Records & Log | 记录与日志 (2) |
| Today’s Work | 今天的工作 (3) |
| Reserve | 预备 (3) |
| Off Duty | 休息中 (2) |
| Available | 可安排 (2) · 可获得 (1) |
| Photo wall | 照片墙 (8) |
| Coffee corner | 咖啡角 (3) |
| Sam | Sam (5) |
| Marek | Marek (5) |
| Claire | Claire (3) |
| Jonas | Jonas (3) |
| Captain | 船长 (1) |
| Northlight Ops | — (no exact label; see the copy files) |
| Sea-Chest Maintenance | 海底门维护 (4) |
| Outer Pelagic | Outer Pelagic 外海航线 (1) |
| Sherrard Sound | Sherrard Sound 内海航线 (1) |
| Point Meridian | Meridian 岬 (1) |
| Northlight | — (no exact label; see the copy files) |
| Gull Cut | Gull Cut (1) |
| Cape Wren | — (no exact label; see the copy files) |
| Continue | 继续 (4) |
| Back | 返回 (2) |
| Close | 关闭 (4) |

## Every short English label with more than one Chinese rendering

| EN | ZH renderings (count) |
|---|---|
| Available | 可安排 (2) · 可获得 (1) |
| Change | 修改 (1) · 变化 (1) |
| Changes | 变动 (1) · 调整次数 (1) |
| Crew | 每个人做的 (1) · 船员 (1) |
| From today’s work | 今天的工作意味着 (1) · 来自今天的工作 (1) |
| M/S Cormorant | Cormorant 号 (1) · M/S Cormorant (1) |
| Morning | 早晨 (5) · 上午 (1) |
| Not known | 还不知道 (2) · 不知道 (1) · 还不知道的 (1) |
| Not started | 没有开始 (1) · 尚未开始 (1) |
| Now | 现在 (1) · 当前 (1) |
| Open today’s assignment board (09:00) | 打开今天的派工板（09:00） (2) · 直接打开今日派工板（09:00） (1) |
| Progress | 进度 (1) · 航程进度 (1) |
| Still open | 还没做完 (1) · 仍未解决 (1) |
| Time | 时间 (1) · 停留时间 (1) |
| Time on the board | 停留时间 (1) · 在面板上的时间 (1) |

## Task names (board titles)

| id | EN | ZH | source |
|---|---|---|---|
| `prompts.outer_d24_card_h2_inspect_t` | Hold 2: Inspect & Secure | 2 号货舱：检查与加固 | content/route-outer.js |
| `prompts.outer_d24_card_h2_secure_t` | Hold 2: Tool-Secure Support Frame | 2 号货舱：支架工具加固 | content/route-outer.js |
| `prompts.outer_d24_card_sc_t` | Sea-Chest Maintenance | 海底门维护 | content/route-outer.js |
| `prompts.outer_d24_card_eta_t` | Reconcile Passage & Arrival Estimate | 核对航程进度与预计到达时间 | content/route-outer.js |
| `prompts.outer_d24_card_swell_t` | Compare Offshore Swell Observations (Today Only) | 比对外海涌浪观测（仅今日） | content/route-outer.js |
| `prompts.outer_d25_card_recv_t` | Northlight Station Receiving Coordination (11:30 Radio Window) | Northlight 研究站接收协调（11:30 电台窗口） | content/route-outer.js |
| `prompts.outer_d25_card_eta_t` | Reconcile Passage & Arrival Estimate (Day 2 Carry-Forward) | 核对航程进度与预计到达时间（第 2 天继承） | content/route-outer.js |
| `prompts.inner_card_h2_inspect_t` | Hold 2: Inspect & Secure | 2 号货舱：检查与加固 | content/route-inner.js |
| `prompts.inner_card_h2_secure_t` | Hold 2: Tool-Secure Support Frame | 2 号货舱：支架工具加固 | content/route-inner.js |
| `prompts.inner_card_sc_t` | Sea-Chest Maintenance | 海底门维护 | content/route-inner.js |
| `prompts.inner_card_deck24_t` | Non-Essential Deck Gear Stowing | 甲板非必要器材整理 | content/route-inner.js |
| `prompts.inner_card_shore_t` | Shoreline & Local Visibility Log | 岸线与局部能见度记录 | content/route-inner.js |
| `prompts.inner_card_o24_1_t` | Coastal Observation Gear Check | 近岸观察器材检查 | content/route-inner.js |
| `prompts.inner_card_o24_2_t` | Spare Maintenance Supplies Locator | 备用维修物资定位 | content/route-inner.js |
| `prompts.inner_card_o24_3_t` | Handover Log Timestamp Audit | 交接记录时间核对 | content/route-inner.js |
| `prompts.inner_card_o24_4_t` | Designated Small-Items Moisture Stowing | 指定小件防潮整理 | content/route-inner.js |
| `prompts.inner_card_deck25_t` | Deck Gear Stowing Wrap-Up | 甲板整理收尾 | content/route-inner.js |
| `prompts.inner_card_water_t` | Freshwater Reserves & Passage Plan | 淡水储量与剩余航程安排 | content/route-inner.js |
| `prompts.inner_card_radio_t` | Latest Coastal Radio Notices | 近岸电台最新通告 | content/route-inner.js |
| `prompts.inner_card_o25_1_t` | Route Work-Zone Notes Compilation | 沿途作业点资料整理 | content/route-inner.js |
| `prompts.inner_card_o25_2_t` | Supply Access Ledger Sync | 物资取用记录核对 | content/route-inner.js |
| `prompts.inner_card_o25_3_t` | Cargo Accessories & Tagging | 货物附件与标签整理 | content/route-inner.js |
| `prompts.inner_card_o25_4_t` | Technical Spare Supplies Locator | 备用维修物资定位 | content/route-inner.js |
| `days.d23.tasks[MF_RADIO].title` | Radio: call ships offshore | 电台：联系外海船只 | content/day23.js |
| `days.d23.tasks[HOLD2].title` | Hold 2 inspection and securing | 2 号货舱检查与加固 | content/day23.js |
| `days.d23.tasks[SEA_CHEST].title` | Sea-chest maintenance | 海底门维护 | content/day23.js |
| `days.d23.tasks[WX_LOG].title` | Local weather log | 本地天气记录 | content/day23.js |
