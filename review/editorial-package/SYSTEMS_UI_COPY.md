# Systems & UI copy (interface, board, Journal, Save/Load, map, hints, photography UI)

Generated from `test/inner-v14-integration` @ `08d7784fa3` (repository Wyx-nn/Northlight). 744 strings. Every row is a record of `bilingual_editorial_catalog.json` (same `id`).

Interface text from code tables: `src/core/engine.js` (UI_EN) with Chinese in `content/*.zh.js` `ui`; board / Journal `src/gameplay/chart.text.js` with Chinese in `days.d23.ui`; `src/gameplay/dayflow.js` TXT (Day 24–25 board, results, Journal, photo wall; PROVISIONAL per docs); `src/ui/map.js`, `src/ui/coach.js`; Save/Load (`sv_*` in content/meta.js); the facilitator panel is included and flagged. Rows with an empty EN or ZH are listed in COVERAGE_REPORT.md.

Columns: condition = when the text is shown (`state:` selectors, flags, choice gates; empty = always in its place). Locked facts = numbers, times, ids and units in the EN text that must not change. Length = EN / ZH characters now.

## now

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.now` | now · now |  | Now | 现在 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 3/2 · short UI |

## memory

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.memory` | memory · memory |  | Memory | 回忆 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |
| `ui.memory_tag` | memory · memory |  | Memory · {where} | 回忆 · {where} |  |  | {where} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/12 · short UI |

## look

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.look` | look · look |  | Look around | 查看周围 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/4 · short UI |
| `ui.look_n` | look · look |  | Look around ×{n} | 查看周围 ×{n} |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/9 · short UI |

## sound

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.sound_on` | sound · sound |  | Sound on | 声音：开 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 8/4 · short UI |
| `ui.sound_off` | sound · sound |  | Sound off | 声音：关 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/4 · short UI |
| `ui.sound` | sound · sound |  | Sound | 声音 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |

## settings

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.settings` | settings · settings |  | Settings | 设置 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 8/2 · short UI |

## test

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.test_data` | test · test |  | Test data | 测试统计 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/4 · short UI |
| `ui.test_mode` | test · test |  | Test mode | 测试模式 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/4 · short UI |
| `ui.test_off_help` | test · test |  | Test mode adds “Test data” and “Decision trace” buttons: session counts, the event log, the hidden world, card timings, crew morale values and run comparison. Leave it off when a player is testing. Adding {code} to the page address also turns it on. | 测试模式会在顶部加上“测试统计”和“决策记录”两个按钮：本次游玩的计数、事件记录、隐藏的世界状态、卡牌时间、船员士气的数值和多次游玩的对比。玩家测试时请保持关闭。在网址末尾加上 {code} 也能打开测试模式。 |  |  | {code} |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 249/105 |
| `ui.test_on_help` | test · test |  | {n} events recorded in this session. The log lives only in this tab; copy it before reloading. | 本次已记录 {n} 条事件。记录只保存在当前页面里，刷新前请先复制。 |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 94/34 |
| `ui.test_data_btn` | test · test |  | Test data | 测试统计 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/4 · short UI |

## start

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.start_kicker` | start · start |  | Voyage Game · Day 23 prototype | Voyage Game · 第 23 天原型 |  |  |  | 23 | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 30/22 · short UI |
| `ui.start_title` | start · start |  | NORTHLIGHT:  | NORTHLIGHT： |  |  |  |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 12/11 · short UI |
| `ui.start_help` | start · start |  | Look around the ship, talk to the crew, then plan the day at the chart table. Click or tap things to look closer; click, tap or press Space to move dialogue on. | 先在船上四处看看、和船员聊聊，再到海图桌安排今天的工作。点击或轻触物品可以仔细查看；点击、轻触或按空格键推进对白。 |  |  |  |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 160/57 |
| `ui.start` | start · start |  | Meet Your Crew | 认识你的船员 |  |  |  |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 14/6 · short UI |
| `ui.start_from` | start · start |  | Start from | 从哪里开始 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/5 · short UI |
| `ui.start_from_help` | start · start |  | Facilitators only. Applies the next time Start is pressed (use Restart if a session is already running). | 仅供主持人使用。下次点击“开始”时生效（如果已经开始，请用“重新开始”）。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 104/37 |
| `ui.start_title_2` | start · start |  | THE FINAL PASSAGE | 最后航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 17/4 · short UI |
| `ui.start_when` | start · start |  | July 1998 | 1998 年 7 月 |  |  |  | 1998 | content/meta.js (ui) · c541290 | review status not recorded in the repository | 9/10 · short UI |
| `ui.start_sub` | start · start |  | You are the captain of the M/S Cormorant. | 你是 Cormorant 号的船长。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 41/18 · short UI |
| `ui.start_lead` | start · start |  | Three weeks into the voyage, the Cormorant is already far from home. Decisions made along the way still shape what lies ahead. | 航程已经过了三周，Cormorant 号早已远离母港。一路上作出的决定，仍在影响前面的路。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 126/45 |
| `ui.start_h_mission` | start · start |  | Your mission | 你的任务 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 12/4 · short UI |
| `ui.start_mission` | start · start |  | Your story begins on Day 22 of the voyage. Your mission is to deliver medical and scientific supplies to Northlight Research Station by Day 28, 07:30 ST. | 故事从航程第 22 天开始。你的任务是在第 28 天船时 07:30 前，将医疗与科研物资送达 Northlight 研究站。 |  |  |  | 22 & 28 & 07:30 ST | content/meta.js (ui) · c541290 | review status not recorded in the repository | 153/63 |
| `ui.start_h_stakes` | start · start |  | What’s at stake | 你要权衡 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 15/4 · short UI |
| `ui.start_stakes` | start · start |  | With a small crew and uncertain seas ahead, every choice trades off: | 前路海况莫测、人手有限，你的每次抉择都要在这三者之间取舍： |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 68/29 |
| `ui.start_t_schedule` | start · start |  | Schedule | 航期 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 8/2 · short UI |
| `ui.start_t_morale` | start · start |  | Crew morale | 船员士气 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 11/4 · short UI |
| `ui.start_t_cargo` | start · start |  | Cargo safety | 货物安全 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 12/4 · short UI |

## rotate

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.rotate_tip` | rotate · rotate |  | Tip: turn your phone sideways for a larger view | 提示：把手机横过来，画面会更大 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 47/15 · short UI |

## history

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.history` | history · history |  | History | 对话记录 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 7/4 · short UI |
| `ui.history_title` | history · history |  | Dialogue so far | 对话记录 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 15/4 · short UI |
| `ui.history_empty` | history · history |  | Nothing has been said yet. | 还没有对话。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 26/6 · short UI |

## auto

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.auto` | auto · auto |  | Auto | 自动播放 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/4 · short UI |
| `ui.auto_advance` | auto · auto |  | Auto-advance | 自动播放 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 12/4 · short UI |
| `ui.auto_n` | auto · auto |  | {n} automatic | {n} 句自动推进 |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 13/9 · short UI |

## continue

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.continue` | continue · continue |  | Continue ▸ | 继续 ▸ |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/4 · short UI |

## placeholder

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.placeholder` | placeholder · placeholder |  | Placeholder | 占位内容 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/4 · short UI |

## close

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.close` | close · close |  | Close | 关闭 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |

## back

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.back` | back · back |  | Back | 返回 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/2 · short UI |
| `ui.back_btn` | back · back |  | Back button | 返回按钮 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/4 · short UI |

## you

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.you_said` | you · you |  | You: “{t}” | 你：“{t}” |  |  | {t} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/7 · short UI |
| `ui.you` | you · you |  | You | 你 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 3/1 · short UI |

## your

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.your_reply` | your · your |  | Your reply | 你的回答 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/4 · short UI |

## choose

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.choose_reply` | choose · choose |  | Choose a reply. | 请选择回答。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 15/6 · short UI |
| `ui.choose_hint` | choose · choose |  | Choose a reply. Number keys work too. | 选一个回答。也可以按数字键。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 37/14 · short UI |

## language

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.language` | language · language |  | Language | 语言 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 8/2 · short UI |

## text

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.text_speed` | text · text |  | Text speed | 文字速度 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/4 · short UI |

## slow

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.slow` | slow · slow |  | Slow | 慢 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/1 · short UI |

## normal

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.normal` | normal · normal |  | Normal | 中 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/1 · short UI |

## fast

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.fast` | fast · fast |  | Fast | 快 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/1 · short UI |

## instant

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.instant` | instant · instant |  | Instant | 即时 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 7/2 · short UI |

## off

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.off` | off · off |  | Off | 关 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 3/1 · short UI |

## on

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.on` | on · on |  | On | 开 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 2/1 · short UI |

## outlines

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.outlines` | outlines · outlines |  | Hotspot outlines | 交互描边 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/4 · short UI |

## breathing

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.breathing` | breathing · breathing |  | Breathing | 呼吸 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/2 · short UI |

## static

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.static` | static · static |  | Static | 静态 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |

## fullscreen

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.fullscreen` | fullscreen · fullscreen |  | Fullscreen | 全屏 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 10/2 · short UI |
| `ui.fullscreen_enter` | fullscreen · fullscreen |  | Enter fullscreen | 进入全屏 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/4 · short UI |
| `ui.fullscreen_exit` | fullscreen · fullscreen |  | Exit fullscreen | 退出全屏 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 15/4 · short UI |
| `ui.fullscreen_unavailable` | fullscreen · fullscreen |  | Fullscreen is unavailable in this view. Try opening the game in a browser tab. | 当前窗口无法使用全屏。可以在浏览器标签页中打开游戏后重试。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 78/29 |
| `ui.fullscreen_failed` | fullscreen · fullscreen |  | The browser could not change fullscreen mode. | 浏览器未能切换全屏模式。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 45/12 · short UI |

## facilitator

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.facilitator` | facilitator · facilitator |  | Facilitator tools | 测试工具（主持人用） |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 17/10 · short UI |

## copy

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.copy_log` | copy · copy |  | Copy log (JSON) | 复制完整记录 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 15/6 · short UI |
| `ui.copy_blocked` | copy · copy |  | Copying was blocked here. Select the text below and copy it. | 这里无法直接复制。请选中下面的文字后手动复制。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 60/23 |

## recent

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.recent_events` | recent · recent |  | Recent events | 最近事件 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 13/4 · short UI |

## restart

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.restart` | restart · restart |  | Restart | 重新开始 |  |  |  |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 7/4 · short UI |

## copied

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.copied` | copied · copied |  | Copied | 已复制 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/3 · short UI |

## sum

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.sum_title` | sum · sum |  | Test data | 测试统计 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/4 · short UI |
| `ui.sum_finished` | sum · sum |  | Session finished (end of the Day 23 slice). | 本次游玩已完成（第 23 天切片结束）。 |  |  |  | 23 | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 43/20 · short UI |
| `ui.sum_running` | sum · sum |  | Session still in progress. | 本次游玩仍在进行中。 |  |  |  |  | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 26/10 · short UI |
| `ui.sum_note` | sum · sum |  | These counts describe what this player did. They are not a measure of learning, and opening more hotspots is not a better result. | 这些数字只描述这位玩家做了什么，不代表学到了多少；打开更多热点也不等于结果更好。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 129/40 |

## playtime

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.playtime` | playtime · playtime |  | Total playtime | 游玩时长 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 14/4 · short UI |

## target

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.target` | target · target |  | design target: prologue 2–4 min | 设计目标：序章 2–4 分钟 |  |  |  | 2 & 4 min | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 31/14 · short UI |

## required

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.required` | required · required |  | Required interactions | 主线交互次数 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 21/6 · short UI |

## design

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.design_min` | design · design |  | design minimum {n} | 设计最少 {n} 次 |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 18/10 · short UI |

## optional

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.optional` | optional · optional |  | Optional hotspots | 可选探索热点 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 17/6 · short UI |

## none

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.none_opened` | none · none |  | None opened | 未打开 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/3 · short UI |

## dialogue

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.dialogue` | dialogue · dialogue |  | Dialogue | 对白 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 8/2 · short UI |

## lines

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.lines_adv` | lines · lines |  | {n} lines advanced | 推进 {n} 句 |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 18/8 · short UI |

## early

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.early` | early · early |  | {n} finished early | {n} 句提前显示完整 |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 18/11 · short UI |

## median

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.median` | median · median |  | median {s} s on screen | 每句停留中位数 {s} 秒 |  |  | {s} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 22/13 · short UI |

## reply

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.reply` | reply · reply |  | Reply chosen | 选择的回答 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 12/5 · short UI |

## hints

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.hints` | hints · hints |  | Hints | 提示 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |
| `hints.look` | hints · hints |  | Look Around shows what you can examine here. | 「查看周围」会标出这里能查看的东西。 |  |  |  |  | src/ui/coach.js · 824fa9d | review status not recorded in the repository | 44/18 · short UI |
| `hints.records` | hints · hints |  | Saved. Find it again in Journal → Records & Log. | 已保存。之后可在「船长手记 → 记录与日志」里再看。 |  |  |  |  | src/ui/coach.js · 824fa9d | review status not recorded in the repository | 48/26 · short UI |
| `hints.map` | hints · hints |  | The two routes are on the Map. | 两条航线可以在「航海图」里对比。 |  |  |  |  | src/ui/coach.js · 824fa9d | review status not recorded in the repository | 30/16 · short UI |
| `hints.tips` | hints · hints |  | Show tutorial tips again | 重新显示教程提示 |  |  |  |  | src/ui/coach.js · 824fa9d | review status not recorded in the repository | 24/8 · short UI |
| `hints.tips_done` | hints · hints |  | Tips will show again | 提示会重新出现 |  |  |  |  | src/ui/coach.js · 824fa9d | review status not recorded in the repository | 20/7 · short UI |

## nudge

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.nudge_n` | nudge · nudge |  | idle nudges ×{n} | 闲置提示 ×{n} |  |  | {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/9 · short UI |

## empty

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.empty_clicks` | empty · empty |  | Clicks on empty spots | 空白处点击 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 21/5 · short UI |

## lang

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.lang_used` | lang · lang |  | Language used | 使用语言 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 13/4 · short UI |

## scene

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.scene` | scene · scene |  | Scene | 场景 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |

## time

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.time` | time · time |  | Time | 停留时间 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/4 · short UI |

## not

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.not_started` | not · not |  | Not started | 尚未开始 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/4 · short UI |
| `ui.not_shown` | not · not |  | (not shown) | （未显示） |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/5 · short UI |

## g

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.g_pause` | g · g |  | Pause | 暂停 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |
| `ui.g_resume` | g · g |  | Resume | 继续 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |
| `ui.g_replay` | g · g |  | Replay | 重播 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |
| `ui.g_skip` | g · g |  | Skip | 跳过 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 4/2 · short UI |
| `ui.g_progress` | g · g |  | {i} / {n} | {i} / {n} |  |  | {i} & {n} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/9 · short UI |

## hide

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.hide_subtitles` | hide · hide |  | Hide subtitles | 隐藏字幕 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 14/4 · short UI |

## next

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.next_line` | next · next |  | Next line | 下一句 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 9/3 · short UI |

## hud

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.hud_map` | hud · hud |  | Map | 航海图 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 3/3 · short UI |
| `ui.hud_voyage` | hud · hud |  | Voyage | 航程 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |
| `ui.hud_cargo` | hud · hud |  | Cargo | 货物 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 5/2 · short UI |

## tl

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.tl_day` | tl · tl |  | Day {d} | 第 {d} 天 |  |  | {d} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 7/7 · short UI |
| `ui.tl_due` | tl · tl |  | Day 28, 07:30 ST | 第 28 天 07:30（船时） |  |  |  | 28 & 07:30 ST | content/meta.js (ui override) · c541290 | review status not recorded in the repository | 16/16 · short UI |
| `ui.tl_label` | tl · tl |  | {day} of the voyage. Delivery deadline: {due}. This shows time passed, not distance travelled. | 航程{day}。交付期限：{due}。这里表示已经过去的时间，不是已经走过的距离。 |  |  | {day} & {due} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 94/41 |

## k

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.k_talk` | k · k |  | Conversation | 对话 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 12/2 · short UI |
| `ui.k_inspect` | k · k |  | Opens a document | 打开一份文件 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 16/6 · short UI |
| `ui.k_leave` | k · k |  | Ends the conversation | 结束对话 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 21/4 · short UI |

## hp

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.hp_v_title` | hp · hp |  | Voyage | 航程 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/2 · short UI |
| `ui.hp_v_deadline` | hp · hp |  | Delivery deadline | 交付期限 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 17/4 · short UI |
| `ui.hp_v_morale` | hp · hp |  | Crew morale | 船员士气 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 11/4 · short UI |
| `ui.hp_v_journal` | hp · hp |  | Reports on the ship and the cargo are in the Captain’s Journal. | 船和货物的报告都在船长手记里。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 63/15 |
| `ui.hp_m_title` | hp · hp |  | Map | 航海图 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 3/3 · short UI |
| `ui.hp_m_body` | hp · hp |  | The navigation chart is not in this version yet. Opening it will never commit a route. | 这个版本还没有航海图。打开它不会锁定航线。 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 86/21 |
| `ui.hp_close` | hp · hp |  | Close | 关闭 |  |  |  |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 5/2 · short UI |
| `ui.hp_v_fixed` | hp · hp |  |  | 固定 |  |  |  |  | content/*.zh.js (ui) · 5a94b20 | review status not recorded in the repository | 0/2 · short UI |

## clock

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.clock_fmt` | clock · clock |  | {t} ST | 船时 {t} |  |  | {t} |  | src/core/engine.js (UI_EN) · 73d0a27 | review status not recorded in the repository | 6/6 · short UI |

## morale

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.morale_label` | morale · morale |  | Crew morale | 船员士气 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 11/4 · short UI |
| `ui.morale_same` | morale · morale |  | Crew morale: about where it was at the start | 船员士气：和开始时差不多 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 44/12 · short UI |
| `ui.morale_up` | morale · morale |  | Crew morale: higher than at the start | 船员士气：比开始时高 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 37/10 · short UI |
| `ui.morale_down` | morale · morale |  | Crew morale: lower than at the start | 船员士气：比开始时低 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 36/10 · short UI |
| `ui.morale_cohesive` | morale · morale |  | Cohesive | 齐心 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 8/2 · short UI |
| `ui.morale_strained` | morale · morale |  | Strained | 紧张 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 8/2 · short UI |
| `ui.morale_divided` | morale · morale |  | Divided | 分裂 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 7/2 · short UI |
| `ui.morale_tip_same` | morale · morale |  | About where it was at the start. | 和开始时差不多。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 32/8 · short UI |
| `ui.morale_tip_up` | morale · morale |  | Higher than at the start. | 比开始时高。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 25/6 · short UI |
| `ui.morale_tip_down` | morale · morale |  | Lower than at the start. | 比开始时低。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 24/6 · short UI |

## cargo

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.cargo_partial` | cargo · cargo |  | Partially checked | 部分已检查 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 17/5 · short UI |
| `ui.cargo_checked` | cargo · cargo |  | Checked | 已检查 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 7/3 · short UI |
| `ui.cargo_problem` | cargo · cargo |  | Problem found | 发现问题 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 13/4 · short UI |
| `ui.cargo_tip_partial` | cargo · cargo |  | Not every hold has been checked recently. What the crew has checked is written up in the Captain’s Journal. | 不是每个货舱最近都检查过。船员查过的情况都记在船长手记里。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 107/29 |
| `ui.cargo_hold2` | cargo · cargo |  | Hold 2: {t} | 2 号货舱：{t} |  |  | {t} | 2 | content/meta.js (ui) · c541290 | review status not recorded in the repository | 11/9 · short UI |

## Save / Load

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.sv_sum_kicker` | sv · Save / Load |  | Saved voyage | 已保存的航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 12/6 · short UI |
| `ui.sv_sum_day` | sv · Save / Load |  | Day {d} | 第 {d} 天 |  |  | {d} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 7/7 · short UI |
| `ui.sv_sum_time` | sv · Save / Load |  | {t} ST | 船时 {t} |  |  | {t} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 6/6 · short UI |
| `ui.sv_sum_route` | sv · Save / Load |  | Route: {r} | 航线：{r} |  |  | {r} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 10/6 · short UI |
| `ui.sv_sum_saved` | sv · Save / Load |  | Last saved {date}, {time} | 上次保存：{date} {time} |  |  | {date} & {time} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 25/18 · short UI |
| `ui.sv_btn_continue` | sv · Save / Load |  | Continue Voyage | 继续航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 15/4 · short UI |
| `ui.sv_btn_new` | sv · Save / Load |  | New Game | 开始新航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 8/5 · short UI |
| `ui.sv_btn_continuing` | sv · Save / Load |  | Opening your voyage… | 正在打开航程… |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 20/7 · short UI |
| `ui.sv_ng_title` | sv · Save / Load |  | Start a new voyage? | 开始新航程？ |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 19/6 · short UI |
| `ui.sv_ng_body` | sv · Save / Load |  | Your saved voyage will be replaced. This cannot be undone. | 已保存的航程会被替换，无法恢复。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 58/16 · short UI |
| `ui.sv_ng_body_what` | sv · Save / Load |  | Replaces: Day {d} · {t} ST · last saved {date}, {time} | 将被替换：第 {d} 天 · 船时 {t} · 上次保存 {date} {time} |  |  | {d} & {t} & {date} & {time} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 54/42 · short UI |
| `ui.sv_ng_body_cannot` | sv · Save / Load |  | This version of Northlight cannot safely restore the existing save. Starting a new voyage will replace it, and it will no longer be available to continue. | 当前版本的 Northlight 无法安全恢复这份存档。开始新航程将替换原有存档，之后将无法继续原来的航程。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 154/54 |
| `ui.sv_ng_body_kept` | sv · Save / Load |  | Before it is replaced, a copy of the existing save is set aside on this device. If the copy cannot be made, nothing is replaced. The copy cannot be opened from the game. | 替换之前，会先在本设备上保留一份原有存档的副本。如果副本没能保留，就不会替换任何内容。这份副本无法在游戏里打开。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 169/56 |
| `ui.sv_ng_cancel` | sv · Save / Load |  | Cancel | 取消 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 6/2 · short UI |
| `ui.sv_ng_go` | sv · Save / Load |  | Replace and start new | 替换并开始新航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 21/8 · short UI |
| `ui.sv_ng_kept_failed_h` | sv · Save / Load |  | Nothing was replaced | 没有替换任何内容 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 20/8 · short UI |
| `ui.sv_ng_kept_failed` | sv · Save / Load |  | A copy of the existing save could not be set aside on this device, so the save was left exactly as it was. | 没能在本设备上保留原有存档的副本，所以存档原样未动。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 106/26 |
| `ui.sv_ng_notwritten_h` | sv · Save / Load |  | The new voyage was not started | 新航程没有开始 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 30/7 · short UI |
| `ui.sv_ng_notwritten` | sv · Save / Load |  | Nothing was replaced. You can try again. | 没有替换任何内容。你可以再试一次。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 40/17 · short UI |
| `ui.sv_ng_changed_h` | sv · Save / Load |  | This save has changed | 这份存档已经变了 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 21/8 · short UI |
| `ui.sv_ng_changed` | sv · Save / Load |  | The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current start screen. | 这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入，查看当前的开始页。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 139/55 |
| `ui.sv_btn_reload` | sv · Save / Load |  | Reload | 重新载入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 6/4 · short UI |
| `ui.sv_rec_h` | sv · Save / Load |  | The latest save point could not be loaded | 最近的保存点无法载入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 41/10 · short UI |
| `ui.sv_rec_p` | sv · Save / Load |  | An earlier save point of the same voyage is available. Progress made after it is not included in the recovered save. | 同一段航程里较早的一个保存点可以使用。在它之后的进度不包含在这份恢复出来的存档里。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 116/41 |
| `ui.sv_bad_h` | sv · Save / Load |  | This saved voyage cannot be continued | 这段已保存的航程无法继续 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 37/12 · short UI |
| `ui.sv_bad_damaged` | sv · Save / Load |  | This version of Northlight cannot safely restore the save on this device: the save data is damaged. | 当前版本的 Northlight 无法安全恢复本设备上的存档：存档数据已损坏。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 99/39 |
| `ui.sv_bad_head` | sv · Save / Load |  | Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded. | 本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 163/55 |
| `ui.sv_bad_newer` | sv · Save / Load |  | This voyage was saved by a newer version of Northlight. This version cannot restore it. | 这段航程是由更新版本的 Northlight 保存的，当前版本无法恢复。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 87/36 |
| `ui.sv_bad_invalid` | sv · Save / Load |  | The save did not pass this version’s checks, so it was not restored. | 这份存档没有通过当前版本的检查，因此没有恢复。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 68/23 |
| `ui.sv_bad_content` | sv · Save / Load |  | The save refers to something this version of the game does not have, so it was not restored. | 这份存档用到了当前版本里没有的内容，因此没有恢复。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 92/25 |
| `ui.sv_bad_refused` | sv · Save / Load |  | Continue Voyage did not work: the save could not be restored. You are back at the start. | “继续航程”没有成功：这份存档无法恢复。现在回到了开始页。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 88/29 |
| `ui.sv_bad_kept` | sv · Save / Load |  | The existing save has not been deleted or changed. | 原有存档没有被删除，也没有被改动。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 50/17 · short UI |
| `ui.sv_btn_nosave` | sv · Save / Load |  | Play Without Saving | 不保存进度，直接游玩 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 19/10 · short UI |
| `ui.sv_bad_choice_new` | sv · Save / Load |  | New Game replaces the existing save, after you confirm. | “开始新航程”会在你确认之后替换原有存档。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 55/21 · short UI |
| `ui.sv_bad_choice_keep` | sv · Save / Load |  | Play Without Saving keeps the existing save. Progress in that session is not saved. | “不保存进度，直接游玩”会保留原有存档；这次游玩的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 83/32 |
| `ui.sv_nostore_h` | sv · Save / Load |  | Progress cannot be saved right now | 现在无法保存进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 34/8 · short UI |
| `ui.sv_nostore_p` | sv · Save / Load |  | This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed. | 当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 157/48 |
| `ui.sv_set_progress` | sv · Save / Load |  | Progress | 航程进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 8/4 · short UI |
| `ui.sv_set_save` | sv · Save / Load |  | Save Game | 保存进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 9/4 · short UI |
| `ui.sv_set_auto` | sv · Save / Load |  | The game will try to save automatically at the next available checkpoint. | 游戏将在下一个可保存的时机尝试自动保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 73/20 |
| `ui.sv_st_saved` | sv · Save / Load |  | Saved | 已保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 5/3 · short UI |
| `ui.sv_st_last` | sv · Save / Load |  | Last saved: Day {d} · {t} ST · {when} | 上次保存：第 {d} 天 · 船时 {t} · {when} |  |  | {d} & {t} & {when} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 37/30 · short UI |
| `ui.sv_st_unsaved` | sv · Save / Load |  | Not saved yet | 尚未保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 13/4 · short UI |
| `ui.sv_st_changed` | sv · Save / Load |  | Changes since the last save | 上次保存后有新的进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 27/10 · short UI |
| `ui.sv_st_failed` | sv · Save / Load |  | Progress not saved | 进度未保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 18/5 · short UI |
| `ui.sv_st_failed_p` | sv · Save / Load |  | The last save did not succeed. Your earlier save is still there. | 最近一次保存没有成功。之前的存档仍然保留。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 64/21 |
| `ui.sv_st_failed_full` | sv · Save / Load |  | The browser reported that it has no room left for the save. | 浏览器报告已经没有空间存放存档。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 59/16 · short UI |
| `ui.sv_st_failed_keep` | sv · Save / Load |  | The save on this device could not be checked, so nothing was written over it. Reloading returns to the start screen and whatever save can still be restored; progress since then is lost. | 无法确认本设备上的存档是否完好，因此没有覆盖它。重新载入会回到开始页，以及当时仍能恢复的存档；在那之后的进度会丢失。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 185/58 |
| `ui.sv_st_retry` | sv · Save / Load |  | Try again | 再试一次 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 9/4 · short UI |
| `ui.sv_st_off` | sv · Save / Load |  | Not saving | 未在保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 10/4 · short UI |
| `ui.sv_st_off_store` | sv · Save / Load |  | This browser is not letting the game store anything. Progress on this page is not saved. | 当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 88/28 |
| `ui.sv_st_off_refused` | sv · Save / Load |  | You chose to play without saving. The existing save is kept as it was; progress on this page is not saved. | 你选择了不保存进度直接游玩。原有存档保持原样；这个页面上的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 106/36 |
| `ui.sv_st_stale` | sv · Save / Load |  | Saving has stopped | 已停止保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 18/5 · short UI |
| `ui.sv_ind_saved` | sv · Save / Load |  | Saved | 已保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 5/3 · short UI |
| `ui.sv_ind_saved_manual` | sv · Save / Load |  | Progress saved | 进度已保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 14/5 · short UI |
| `ui.sv_ind_pending` | sv · Save / Load |  | Will try to save at the next checkpoint | 将在下一个可保存的时机尝试保存 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 39/15 · short UI |
| `ui.sv_ind_continue` | sv · Save / Load |  | Continuing from Day {d} · {t} ST | 从第 {d} 天 · 船时 {t} 继续 |  |  | {d} & {t} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 32/20 · short UI |
| `ui.sv_why_busy` | sv · Save / Load |  | Wait until the current scene or interaction finishes. | 请等待当前场景或互动结束。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 53/13 · short UI |
| `ui.sv_why_talk` | sv · Save / Load |  | Wait until the conversation finishes. | 请等待对话结束。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 37/8 · short UI |
| `ui.sv_why_sheet` | sv · Save / Load |  | Finish or close the current interaction first. | 请先完成或关闭当前操作。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 46/12 · short UI |
| `ui.sv_why_board` | sv · Save / Load |  | Unconfirmed plans are not saved. | 尚未确认的计划不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 32/12 · short UI |
| `ui.sv_why_replay` | sv · Save / Load |  | Finish the current part of the replay first. | 请先完成回放的当前部分。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 44/12 · short UI |
| `ui.sv_why_endcard` | sv · Save / Load |  | The day has ended. Manual saving is unavailable at this point. | 当天的航程已结束，当前无法手动保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 62/18 |
| `ui.sv_why_other` | sv · Save / Load |  | Manual saving is unavailable at this point. | 当前无法手动保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 43/9 · short UI |
| `ui.sv_stale_p` | sv · Save / Load |  | This page can no longer save: the saved voyage was advanced or replaced in another tab or window. | 这个页面不能再保存：已保存的航程已在另一个标签页或窗口里被推进或替换。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 97/35 |
| `ui.sv_stale_reload` | sv · Save / Load |  | Reload and lose unsaved progress | 重新载入，放弃未保存的进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 32/13 · short UI |
| `ui.sv_stale_reload_p` | sv · Save / Load |  | Reloading returns to the start screen and the saved voyage available there. It does not guarantee that the other page’s voyage can be restored. Unsaved progress from this page will be lost. | 重新载入会回到开始页，以及那里可用的已保存航程。这并不保证另一个页面上的航程一定能恢复。这个页面上未保存的进度将会丢失。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 189/60 |
| `ui.sv_ngu_h` | sv · Save / Load |  | The new voyage could not be confirmed | 无法确认新航程是否已经建立 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 37/13 · short UI |
| `ui.sv_ngu_p` | sv · Save / Load |  | You confirmed a new voyage. The game tried to replace the saved voyage but could not read back whether that happened: the earlier save may still be there, or the new voyage may already have replaced it. | 你已确认开始新航程。游戏尝试替换已保存的航程，但没能读回结果：之前的存档可能还在，也可能已经被新航程替换。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 202/53 |
| `ui.sv_ngu_p2` | sv · Save / Load |  | Check and Finish Request continues that same request: it confirms the new voyage if it is already in place, or finishes replacing the save if it is not. Nothing else is saved until then. | “核对并完成请求”会继续同一次请求：如果新航程已经建立，就予以确认；如果还没有，就完成替换。在此之前不会保存任何其他内容。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 186/61 |
| `ui.sv_ngu_check` | sv · Save / Load |  | Check and Finish Request | 核对并完成请求 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 24/7 · short UI |
| `ui.sv_ngu_still` | sv · Save / Load |  | It still could not be checked. Try again in a moment. | 仍然无法核对。请稍后再试。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 53/13 · short UI |
| `ui.sv_pt_label` | sv · Save / Load |  | Formal timed playtest | 正式计时试玩 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 21/6 · short UI |
| `ui.sv_pt_state_off` | sv · Save / Load |  | off in this tab | 本标签页未开启 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 15/7 · short UI |
| `ui.sv_pt_state_on` | sv · Save / Load |  | on in this tab | 本标签页已开启 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 14/7 · short UI |
| `ui.sv_pt_turn_on` | sv · Save / Load |  | Turn on and reload | 开启并重新载入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 18/7 · short UI |
| `ui.sv_pt_turn_off` | sv · Save / Load |  | Turn off and reload | 关闭并重新载入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 19/7 · short UI |
| `ui.sv_pt_help` | sv · Save / Load |  | For this tab only. The page reloads: do this before the participant starts. While it is on, voyage progress is not saved, Continue Voyage is not offered, and a saved voyage on this device is not read or changed. Research collection (the session log and the run record) stays on. The participant code does not turn it on. | 仅对本标签页有效。页面会重新载入，请在参与者开始之前操作。开启期间不保存航程进度，不提供“继续航程”，本设备上已保存的航程不会被读取或改动。研究数据采集（游玩日志和游玩记录）保持开启。参与者编号不会开启此模式。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 320/105 |
| `ui.sv_pt_note` | sv · Save / Load |  | Formal timed playtest · this tab only. Voyage progress is not saved and Continue Voyage is off; research collection stays on. A saved voyage on this device is not read or changed. | 正式计时试玩 · 仅限本标签页。不保存航程进度，“继续航程”已关闭；研究数据采集保持开启。本设备上已保存的航程不会被读取或改动。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 179/64 |
| `ui.sv_pt_set` | sv · Save / Load |  | Formal timed playtest: voyage progress is not saved in this session. Research collection stays on. | 正式计时试玩：本次游玩不保存航程进度。研究数据采集保持开启。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 98/30 |
| `ui.sv_rr_label` | sv · Save / Load |  | Run record | 游玩记录 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 10/4 · short UI |
| `ui.sv_rr_none` | sv · Save / Load |  | none owed | 无待写记录 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 9/5 · short UI |
| `ui.sv_rr_written` | sv · Save / Load |  | written | 已写入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 7/3 · short UI |
| `ui.sv_rr_pending` | sv · Save / Load |  | waiting for the save that owes it | 等待对应的存档发布 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 33/9 · short UI |
| `ui.sv_rr_pending_plain` | sv · Save / Load |  | not written yet | 尚未写入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 15/4 · short UI |
| `ui.sv_rr_failed` | sv · Save / Load |  | not written | 未写入 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 11/3 · short UI |
| `ui.sv_rr_note` | sv · Save / Load |  | The player’s save is not affected. | 玩家的存档不受影响。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 34/10 · short UI |
| `ui.sv_rr_note_nosave` | sv · Save / Load |  | The player’s save is not involved: this session does not save voyage progress. | 与玩家存档无关：本次游玩不保存航程进度。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 78/20 |
| `ui.sv_bad_kept_refused` | sv · Save / Load |  | The save is still on this device. It has not been deleted. | 存档仍在本设备上，没有被删除。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 58/15 · short UI |
| `ui.sv_bad_foreign` | sv · Save / Load |  | The save data on this device does not belong to the voyage recorded as current, so it was not loaded. | 本设备上的存档数据不属于记录为“当前”的那段航程，因此没有载入。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 101/32 |
| `ui.sv_boot_h` | sv · Save / Load |  | Saved progress is unavailable | 无法使用已保存的进度 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 29/10 · short UI |
| `ui.sv_boot_p` | sv · Save / Load |  | The game could not check this device for a saved voyage. You can still play; progress on this page is not saved. | 游戏没能检查本设备上是否有已保存的航程。你仍然可以游玩；这个页面上的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 112/41 |
| `ui.sv_ng_unread` | sv · Save / Load |  | The save on this device could not be read just now, so nothing was replaced. You can try again. | 刚才无法读取本设备上的存档，所以没有替换任何内容。你可以再试一次。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 95/33 |
| `ui.sv_ng_starting` | sv · Save / Load |  | Starting a new voyage… | 正在开始新航程… |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 22/8 · short UI |
| `ui.sv_st_last_ok` | sv · Save / Load |  | Last save successful | 上次保存成功 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 20/6 · short UI |
| `ui.sv_st_last_plain` | sv · Save / Load |  | Last saved: {when} | 上次保存：{when} |  |  | {when} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 18/11 · short UI |
| `ui.sv_st_last_day` | sv · Save / Load |  | Last saved: Day {d} · {when} | 上次保存：第 {d} 天 · {when} |  |  | {d} & {when} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 28/21 · short UI |
| `ui.sv_ng_body_what_day` | sv · Save / Load |  | Replaces: Day {d} · last saved {date}, {time} | 将被替换：第 {d} 天 · 上次保存 {date} {time} |  |  | {d} & {date} & {time} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 45/33 · short UI |
| `ui.sv_ind_continue_day` | sv · Save / Load |  | Continuing from Day {d} | 从第 {d} 天继续 |  |  | {d} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 23/10 · short UI |
| `ui.sv_when_today` | sv · Save / Load |  | Today, {time} | 今天 {time} |  |  | {time} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 13/9 · short UI |
| `ui.sv_when_date` | sv · Save / Load |  | {date}, {time} | {date} {time} |  |  | {date} & {time} |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 14/13 · short UI |
| `ui.sv_st_failed_p0` | sv · Save / Load |  | The last save did not succeed. | 最近一次保存没有成功。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 30/11 · short UI |
| `ui.sv_st_unverified` | sv · Save / Load |  | The game could not confirm whether the last save was written. It checks again the next time it saves. | 游戏无法确认最近一次保存是否已经写入。下次保存时会再次核对。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 101/30 |
| `ui.sv_st_unconfirmed` | sv · Save / Load |  | Save not confirmed | 保存尚未确认 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 18/6 · short UI |
| `ui.sv_st_off_plain` | sv · Save / Load |  | Progress on this page is not saved. | 这个页面上的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 35/13 · short UI |
| `ui.sv_st_off_other` | sv · Save / Load |  | A saved voyage appeared on this device after this page opened, in another tab or window. So that it is not overwritten, progress on this page is not saved. | 这个页面打开之后，本设备上出现了另一段已保存的航程（来自其他标签页或窗口）。为了不覆盖它，这个页面上的进度不会保存。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 155/58 |
| `ui.sv_st_off_test` | sv · Save / Load |  | Test mode is on. While it is on, this page writes no save. | 测试模式已开启。开启期间，这个页面不会写入存档。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 58/24 · short UI |
| `ui.sv_ind_continue_plain` | sv · Save / Load |  | Continuing your voyage | 正在继续航程 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 22/6 · short UI |
| `ui.sv_pt_locked` | sv · Save / Load |  | This can only be changed before play starts. | 只能在开始游玩之前更改。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 44/12 · short UI |
| `ui.sv_pt_busy` | sv · Save / Load |  | Finish the request on the start screen first. | 请先在开始页完成该请求。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 45/12 · short UI |
| `ui.sv_pt_wait` | sv · Save / Load |  | Another start-screen action is under way. | 开始页上有操作正在进行。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 41/12 · short UI |
| `ui.sv_pt_unconfirmed` | sv · Save / Load |  | This tab could not confirm that the mode is off, so the page was not reloaded. Closing this tab ends the mode. | 本标签页无法确认该模式已关闭，因此没有重新载入页面。关闭本标签页即可结束该模式。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 110/40 |
| `ui.sv_pt_failed` | sv · Save / Load |  | The mode could not be changed in this tab. | 没能在本标签页更改此模式。 |  |  |  |  | content/meta.js (ui) · c541290 | review status not recorded in the repository | 42/13 · short UI |

## board/journal

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `board.btn_journal` | board/journal · board/journal |  | Journal | 船长手记 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/4 · short UI |
| `board.btn_trace` | board/journal · board/journal |  | Decision trace | 决策记录 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.doc` | board/journal · board/journal |  | Document | 文件 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.close` | board/journal · board/journal |  | Close | 关闭 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.toast_saved` | board/journal · board/journal |  | Run saved for comparison | 本次游玩已保存，可用于对比 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/13 · short UI |
| `board.from_briefing` | board/journal · board/journal |  | From the morning briefing | 来自晨间简报 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/6 · short UI |
| `board.from_work` | board/journal · board/journal |  | From today’s work | 来自今天的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/7 · short UI |
| `board.found_aboard` | board/journal · board/journal |  | Found aboard | 在船上发现 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/5 · short UI |
| `board.found_Wheelhouse` | board/journal · board/journal |  | Found in the wheelhouse | 在驾驶台发现 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 23/6 · short UI |
| `board.found_Foredeck` | board/journal · board/journal |  | Found on the foredeck | 在前甲板发现 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/6 · short UI |
| `board.when_plan` | board/journal · board/journal |  | Day 23 · before 09:00 ST | 第 23 天 · 船时 09:00 之前 |  |  |  | 23 & 09:00 ST | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/20 · short UI |
| `board.when_mid` | board/journal · board/journal |  | Day 23 · 14:00 ST | 第 23 天 · 船时 14:00 |  |  |  | 23 & 14:00 ST | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/17 · short UI |
| `board.when_end` | board/journal · board/journal |  | Day 23 · 17:30 ST | 第 23 天 · 船时 17:30 |  |  |  | 23 & 17:30 ST | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/17 · short UI |
| `board.h_plan` | board/journal · board/journal |  | Today’s Work | 今天的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/5 · short UI |
| `board.sub_plan` | board/journal · board/journal |  | At most one primary task each. Who you send shapes what gets done. | 每人最多一项主要任务。派谁去，会影响能完成什么。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 66/24 |
| `board.h_mid` | board/journal · board/journal |  | 14:00 report | 14:00 报告 |  |  |  | 14:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/8 · short UI |
| `board.sub_mid` | board/journal · board/journal |  | What has happened since nine. | 九点以后发生了什么。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 29/10 · short UI |
| `board.h_end` | board/journal · board/journal |  | Task outcomes | 任务结果 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.sub_end` | board/journal · board/journal |  | Where things stand before Point Meridian. | 到达 Meridian 岬之前的情况。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 41/19 · short UI |
| `board.st_PENDING` | board/journal · board/journal |  | Pending | 未开始 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/3 · short UI |
| `board.st_IN_PROGRESS` | board/journal · board/journal |  | In progress | 进行中 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/3 · short UI |
| `board.st_COMPLETED` | board/journal · board/journal |  | Completed | 已完成 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.st_INTERRUPTED` | board/journal · board/journal |  | Interrupted | 已中断 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/3 · short UI |
| `board.assigned` | board/journal · board/journal |  | Assigned | 已安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.unassigned` | board/journal · board/journal |  | Unassigned | 未安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/3 · short UI |
| `board.will_interrupt` | board/journal · board/journal |  | If confirmed: interrupted | 确认后：将被中断 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/8 · short UI |
| `board.take_off` | board/journal · board/journal |  | Take {name} off this task | 把 {name} 从这项任务撤下 |  |  | {name} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/16 · short UI |
| `board.slot_on` | board/journal · board/journal |  | {name} on {task} | {name} 负责{task} |  |  | {name} & {task} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/15 · short UI |
| `board.slot_assign` | board/journal · board/journal |  | Assign to {task}, place {n} | 安排到{task}，第 {n} 个位置 |  |  | {task} & {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/19 · short UI |
| `board.swap_hint` | board/journal · board/journal |  | Marek can take this place | Marek 可以接替这个位置 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/14 · short UI |
| `board.swap_aria` | board/journal · board/journal |  | Move Marek into the Captain’s place in Hold 2 | 让 Marek 接替船长在 2 号货舱的位置 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 45/22 · short UI |
| `board.add` | board/journal · board/journal |  | + Assign | + 安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/4 · short UI |
| `board.empty` | board/journal · board/journal |  | Empty | 空 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/1 · short UI |
| `board.empty_if` | board/journal · board/journal |  | Empty if confirmed | 确认后空出 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/5 · short UI |
| `board.confirmed` | board/journal · board/journal |  | Result | 结果 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.crew_1` | board/journal · board/journal |  | 1 crew | 1 人 |  |  |  | 1 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/3 · short UI |
| `board.crew_n` | board/journal · board/journal |  | 1–{n} crew | 1–{n} 人 |  |  | {n} | 1 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/7 · short UI |
| `board.if_none` | board/journal · board/journal |  | If nobody goes: {text} | 没人去的话：{text} |  |  | {text} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/12 · short UI |
| `board.role_can` | board/journal · board/journal |  | can do | 可以做 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/3 · short UI |
| `board.free` | board/journal · board/journal |  | Available | 可安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.routine` | board/journal · board/journal |  | Reserve | 预备 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/2 · short UI |
| `board.at_task` | board/journal · board/journal |  | → {task} | → {task} |  |  | {task} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/8 · short UI |
| `board.done_today` | board/journal · board/journal |  | Done today · {task} | 今天已完成 · {task} |  |  | {task} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/14 · short UI |
| `board.tray` | board/journal · board/journal |  | Notes and evidence | 笔记与证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/5 · short UI |
| `board.tray_empty` | board/journal · board/journal |  | Nothing noted yet. Your briefing notes and the documents you read aboard are kept here and in the Journal. | 还没有记录。简报笔记和你在船上读过的文件会放在这里，也会收进船长手记。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 106/35 |
| `board.assigned_n` | board/journal · board/journal |  | {a} of {n} crew assigned | 已安排 {a}/{n} 位船员 |  |  | {a} & {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/15 · short UI |
| `board.none_one` | board/journal · board/journal |  |  · 1 task with nobody on it |  · 有 1 项任务没人负责 |  |  |  | 1 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/14 · short UI |
| `board.none_many` | board/journal · board/journal |  |  · {n} tasks with nobody on them |  · 有 {n} 项任务没人负责 |  |  | {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 32/16 · short UI |
| `board.run` | board/journal · board/journal |  | Start the Day’s Work | 开始今天的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/7 · short UI |
| `board.undo` | board/journal · board/journal |  | Undo | 撤销 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.keep` | board/journal · board/journal |  | Keep Current Plan | 保持原计划 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/5 · short UI |
| `board.confirm` | board/journal · board/journal |  | Confirm Reassignment | 确认改派 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/4 · short UI |
| `board.continue` | board/journal · board/journal |  | Continue | 继续 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.how_capt` | board/journal · board/journal |  | Drag Marek onto your place in Hold 2 (or tap Marek, then that place), or keep the current plan. | 把 Marek 拖到你在 2 号货舱的位置上（或先点 Marek，再点那个位置），也可以保持原计划。 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 95/50 |
| `board.how_free` | board/journal · board/journal |  | Drag Marek to Hold 2 (or tap Marek, then the empty place), or keep the current plan. | 把 Marek 拖到 2 号货舱（或先点 Marek，再点空位），也可以保持原计划。 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 84/42 |
| `board.commitment` | board/journal · board/journal |  | Commitment: {text} | 约定：{text} |  |  | {text} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/9 · short UI |
| `board.rules` | board/journal · board/journal |  | Rules | 规则 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.journal` | board/journal · board/journal |  | Journal | 船长手记 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/4 · short UI |
| `board.trace` | board/journal · board/journal |  | Trace | 记录 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.tasks` | board/journal · board/journal |  | Tasks | 任务 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.crew_cards` | board/journal · board/journal |  | Crew cards | 船员卡 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/3 · short UI |
| `board.cant_go` | board/journal · board/journal |  | That card can’t go there. | 这张卡不能放在这里。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/10 · short UI |
| `board.only_marek` | board/journal · board/journal |  | Only Marek can be moved now. | 现在只能调动 Marek。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 28/13 · short UI |
| `board.only_hold2` | board/journal · board/journal |  | Marek can only be moved to Hold 2. | Marek 只能调到 2 号货舱。 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 34/17 · short UI |
| `board.sam_stays` | board/journal · board/journal |  | Sam stays in Hold 2. | Sam 留在 2 号货舱。 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/13 · short UI |
| `board.daily_limit` | board/journal · board/journal |  | Each crew member takes one primary task a day. A completed task doesn’t return the card. | 每位船员每天只做一件主要工作。任务做完了，卡也不会回来。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 88/28 |
| `board.pick_first` | board/journal · board/journal |  | Pick a crew card first, then a place on a task. You can also drag the card. | 先选一张船员卡，再选任务上的位置。也可以直接拖动船员卡。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 75/28 |
| `board.rules_title` | board/journal · board/journal |  | Assigning Your Crew | 怎样安排船员 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/6 · short UI |
| `board.who_can` | board/journal · board/journal |  | Who can do what | 谁能做什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/5 · short UI |
| `board.task` | board/journal · board/journal |  | Task | 任务 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.rg_s1_h` | board/journal · board/journal |  | Assign crew | 安排船员 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/4 · short UI |
| `board.rg_s1` | board/journal · board/journal |  | Drag a crew card onto a task. Some tasks need two people. | 把船员卡拖到任务上。有些任务需要两个人。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 57/20 · short UI |
| `board.rg_s2_h` | board/journal · board/journal |  | Choose your priorities | 定下今天的重点 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/7 · short UI |
| `board.rg_s2` | board/journal · board/journal |  | Each person can take one main task today. You don’t have to assign every task. | 每个人今天只能做一件主要工作。不必每个任务都派人。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 78/25 |
| `board.rg_s3_h` | board/journal · board/journal |  | Start the day’s work | 开始今天的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/7 · short UI |
| `board.rg_s3` | board/journal · board/journal |  | When you’re ready, select Start the Day’s Work. | 准备好了，就点“开始今天的工作”。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 47/17 · short UI |
| `board.rg_more` | board/journal · board/journal |  | More about work assignments | 更多派工说明 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/6 · short UI |
| `board.rg_m1` | board/journal · board/journal |  | Finishing early doesn’t give someone another main task. | 提前做完，并不能再接一件主要工作。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 55/17 · short UI |
| `board.rg_m2` | board/journal · board/journal |  | If work is interrupted, completed stages are kept. | 工作被打断时，已经完成的阶段会保留。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 50/18 · short UI |
| `board.rg_m3` | board/journal · board/journal |  | Assignments can change only when an in-game event allows it. | 只有游戏中出现相应情况时，才能调整安排。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 60/20 |
| `board.rg_m4` | board/journal · board/journal |  | Unassigned crew continue their routine duties. | 没有任务的船员照常做日常值班。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 46/15 · short UI |
| `board.db_done` | board/journal · board/journal |  | What was done | 做了什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.db_crew` | board/journal · board/journal |  | Crew contributions | 每个人做的 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/5 · short UI |
| `board.db_follow` | board/journal · board/journal |  | Follow-up plan | 后续安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.assign_hint` | board/journal · board/journal |  | Drag a crew card onto a task, or select a card and then a task slot. | 把船员卡拖到任务上；也可以先点船员卡，再点任务上的位置。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 68/28 |
| `board.cant_task` | board/journal · board/journal |  | {name} can’t do this task. | {name}做不了这项任务。 |  |  | {name} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 26/14 · short UI |
| `board.cant_task_you` | board/journal · board/journal |  | You can’t do this task. | 你做不了这项任务。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 23/9 · short UI |
| `board.confirm_title` | board/journal · board/journal |  | Start the day’s work? | 开始今天的工作？ |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/8 · short UI |
| `board.nobody_then` | board/journal · board/journal |  | Nobody. {text} | 没有人。{text} |  |  | {text} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/10 · short UI |
| `board.routine_only` | board/journal · board/journal |  | In reserve: {names}. | 预备：{names}。 |  |  | {names} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/11 · short UI |
| `board.confirm_help` | board/journal · board/journal |  | Once work starts, the crew get on with it. Assignments change only if something important comes up. | 一开工，船员就按安排干活。只有出现重要情况，才会调整安排。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 99/29 |
| `board.back_chart` | board/journal · board/journal |  | Back to the chart | 回到海图桌 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/5 · short UI |
| `board.journal_title` | board/journal · board/journal |  | Records & Log | 记录与日志 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/5 · short UI |
| `board.journal_empty` | board/journal · board/journal |  | Nothing yet. Your briefing notes and the documents you read aboard are kept here. | 还没有记录。简报笔记和你在船上读过的文件会放在这里。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 81/26 |
| `board.results` | board/journal · board/journal |  | Confirmed results | 已确认的结果 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/6 · short UI |
| `board.task_status` | board/journal · board/journal |  | Task status | 任务状态 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/4 · short UI |
| `board.commitments` | board/journal · board/journal |  | Commitments | 约定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/2 · short UI |
| `board.changes` | board/journal · board/journal |  | Changes | 变动 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/2 · short UI |
| `board.change_moved` | board/journal · board/journal |  | 14:10 · Marek moved from {from} to {to}. | 14:10 · Marek 从{from}调到{to}。 |  |  | {from} & {to} | 14:10 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 40/28 · short UI |
| `board.change_moved_capt` | board/journal · board/journal |  | 14:10 · Marek moved from {from} to {to}; you returned to bridge duties. | 14:10 · Marek 从{from}调到{to}；你回到驾驶台做日常值班。 |  |  | {from} & {to} | 14:10 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 71/40 |
| `board.change_kept` | board/journal · board/journal |  | 14:10 · Kept the plan after the Hold 2 report. | 14:10 · 收到 2 号货舱的报告后，保持了原计划。 |  |  |  | 14:10 & 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 46/28 · short UI |
| `board.change_extra` | board/journal · board/journal |  | 14:10 · Marek assigned to Hold 2 (late assignment). | 14:10 · 补派 Marek 去 2 号货舱。 |  |  |  | 14:10 & 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 51/25 · short UI |
| `board.change_extra_capt` | board/journal · board/journal |  | 14:10 · Marek assigned to Hold 2 in your place (late assignment); you returned to bridge duties. | 14:10 · 补派 Marek 接替你去 2 号货舱；你回到驾驶台做日常值班。 |  |  |  | 14:10 & 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 96/40 |
| `board.change_extra_kept` | board/journal · board/journal |  | 14:10 · Marek was not sent to Hold 2; the support was left as Sam had it. | 14:10 · 没有派 Marek 去 2 号货舱；支架保持 Sam 处理后的样子。 |  |  |  | 14:10 & 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 73/42 |
| `board.kind_MEMORY` | board/journal · board/journal |  | Memory | 回忆 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.kind_EVIDENCE` | board/journal · board/journal |  | Evidence | 证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.earlier_today` | board/journal · board/journal |  | Earlier today | 今天早些时候 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/6 · short UI |
| `board.tab_work` | board/journal · board/journal |  | Today’s Work | 今天的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/5 · short UI |
| `board.tab_records` | board/journal · board/journal |  | Records & Log | 记录与日志 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/5 · short UI |
| `board.hand_note` | board/journal · board/journal |  | Work starts at 09:00. Point Meridian at 18:00. | 09:00 开工。18:00 到 Meridian 岬。 |  |  |  | 09:00 & 18:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 46/28 · short UI |
| `board.crew_h` | board/journal · board/journal |  | The crew | 船员 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.crew_sub` | board/journal · board/journal |  | Choose what matters today. | 想清楚今天什么最要紧。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 26/11 · short UI |
| `board.crew_end` | board/journal · board/journal |  | What each of you did today. | 每个人今天做了什么。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/10 · short UI |
| `board.you` | board/journal · board/journal |  | You | 你 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 3/1 · short UI |
| `board.st_assigned` | board/journal · board/journal |  | Assigned · {short} | 已安排 · {short} |  |  | {short} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/13 · short UI |
| `board.off_duty` | board/journal · board/journal |  | Off Duty | 休息中 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.off_line` | board/journal · board/journal |  | asleep after the night watch | 值完夜班在睡觉 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 28/7 · short UI |
| `board.routine_pre` | board/journal · board/journal |  | Unassigned crew continue their routine duties. | 没有任务的船员照常做日常值班。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 46/15 · short UI |
| `board.routine_post` | board/journal · board/journal |  | Assignments change only if something important comes up. | 只有出现重要情况，才会调整安排。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 56/16 · short UI |
| `board.room_one` | board/journal · board/journal |  | Room for one more | 还能再加一人 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/6 · short UI |
| `board.no_one_yet` | board/journal · board/journal |  | No one on this yet. | 还没有人去。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/6 · short UI |
| `board.tag_role` | board/journal · board/journal |  | {name}: {role} | {name}：{role} |  |  | {name} & {role} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/13 · short UI |
| `board.tag_cant` | board/journal · board/journal |  | can’t do this | 做不了 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/3 · short UI |
| `board.tag_lead` | board/journal · board/journal |  | needs Sam or Marek first | 先要有 Sam 或 Marek |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/15 · short UI |
| `board.tag_replaces` | board/journal · board/journal |  | replaces {occupant} | 替下 {occupant} |  |  | {occupant} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/13 · short UI |
| `board.tag_moves` | board/journal · board/journal |  | moves from {short} | 从{short}调过来 |  |  | {short} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/11 · short UI |
| `board.drop_here` | board/journal · board/journal |  | Drop {name} here | 把 {name} 放到这里 |  |  | {name} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/13 · short UI |
| `board.rg_open` | board/journal · board/journal |  | Still open at 14:00 | 14:00 还没做完的工作 |  |  |  | 14:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/13 · short UI |
| `board.rg_done` | board/journal · board/journal |  | Finished this morning | 上午已经完成的工作 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/9 · short UI |
| `board.rs_found` | board/journal · board/journal |  | What was found | 发现了什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/5 · short UI |
| `board.rs_done` | board/journal · board/journal |  | What was done | 做了什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.rs_open` | board/journal · board/journal |  | Still open | 还没做完 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/4 · short UI |
| `board.rs_crew` | board/journal · board/journal |  | Crew | 每个人做的 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/5 · short UI |
| `board.ev_card` | board/journal · board/journal |  | Evidence card | 证据卡 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/3 · short UI |
| `board.draft_tag` | board/journal · board/journal |  | not confirmed | 尚未确认 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.grab_move` | board/journal · board/journal |  | Drag {name} to move them | 拖动 {name} 来调动 |  |  | {name} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/13 · short UI |
| `board.grab_back` | board/journal · board/journal |  | Drag {name} back to keep the plan | 把 {name} 拖回去即维持原计划 |  |  | {name} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 33/18 · short UI |
| `board.put_back` | board/journal · board/journal |  | Put {name} back on {task} | 把 {name} 放回{task} |  |  | {name} & {task} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/17 · short UI |
| `board.rev_back_hint` | board/journal · board/journal |  | Not confirmed yet. Drag {name} back to {short} to keep the plan. | 尚未确认。把 {name} 拖回{short}即可维持原计划。 |  |  | {name} & {short} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 64/31 |
| `board.st_moving` | board/journal · board/journal |  | Moving to {short} · not confirmed | 改去{short} · 尚未确认 |  |  | {short} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 33/16 · short UI |
| `board.recs_h` | board/journal · board/journal |  | Available records | 可查阅的记录 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/6 · short UI |
| `board.recs_note` | board/journal · board/journal |  | Opening a record leaves this board as it is. Nothing is confirmed until you choose below. | 打开记录不会改动这里的安排。在下面做出选择之前，什么都不会确认。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 89/32 |
| `board.cons_h` | board/journal · board/journal |  | Decision consequences | 两种选择的结果 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/7 · short UI |
| `board.jr_sub` | board/journal · board/journal |  | Select a record on the left to review its details and evidence. | 选择左侧记录，查看详细内容及相关证据。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 63/19 |
| `board.jr_filter` | board/journal · board/journal |  | Filter by subject | 按主题筛选 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/5 · short UI |
| `board.jr_pick` | board/journal · board/journal |  | Pick a record on the left. | 在左边选一条记录。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 26/9 · short UI |
| `board.jr_none_cat` | board/journal · board/journal |  | Nothing under {category} yet. | 「{category}」下还没有记录。 |  |  | {category} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 29/19 · short UI |
| `board.jr_view` | board/journal · board/journal |  | Show as | 显示方式 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/4 · short UI |
| `board.jr_view_list` | board/journal · board/journal |  | List | 列表 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.jr_view_cards` | board/journal · board/journal |  | Evidence cards | 证据卡 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/3 · short UI |
| `board.jr_cards_none` | board/journal · board/journal |  | No evidence cards here yet. | 这里还没有证据卡。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/9 · short UI |
| `board.jr_enlarge` | board/journal · board/journal |  | Enlarge card | 放大卡片 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/4 · short UI |
| `board.jr_plain` | board/journal · board/journal |  | Evidence card | 证据卡 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/3 · short UI |
| `board.jr_says` | board/journal · board/journal |  | What it says | 上面写了什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/6 · short UI |
| `board.jr_attached` | board/journal · board/journal |  | Attached | 附件 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.jr_updated` | board/journal · board/journal |  | updated {time} | {time} 更新 |  |  | {time} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/9 · short UI |
| `board.card_stamp` | board/journal · board/journal |  | In the Journal | 已收进手记 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/5 · short UI |
| `board.cat_all` | board/journal · board/journal |  | All | 全部 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 3/2 · short UI |
| `board.cat_weather` | board/journal · board/journal |  | Weather | 天气 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/2 · short UI |
| `board.cat_crew` | board/journal · board/journal |  | Crew | 船员 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.cat_cargo` | board/journal · board/journal |  | Cargo | 货物 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.cat_route` | board/journal · board/journal |  | Route | 航线 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.cat_eng` | board/journal · board/journal |  | Engineering | 轮机 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/2 · short UI |
| `board.cat_briefing` | board/journal · board/journal |  | Briefing | 简报 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.also_cat` | board/journal · board/journal |  | Also: {cat} | 相关：{cat} |  |  | {cat} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/8 · short UI |
| `board.rk_EVIDENCE` | board/journal · board/journal |  | Evidence | 证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.rk_MEMORY` | board/journal · board/journal |  | Memory | 回忆 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.rk_REPORT` | board/journal · board/journal |  | Work report | 工作报告 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/4 · short UI |
| `board.rk_COMMIT` | board/journal · board/journal |  | Commitment | 约定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/2 · short UI |
| `board.rk_DECISION` | board/journal · board/journal |  | Decision | 决定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.grp_d23` | board/journal · board/journal |  | Day 23 · today | 第 23 天 · 今天 |  |  |  | 23 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/11 · short UI |
| `board.grp_prologue` | board/journal · board/journal |  | Day 22 · looking back | 第 22 天 · 回顾 |  |  |  | 22 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/11 · short UI |
| `board.rec_start` | board/journal · board/journal |  | Work started | 开工 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/2 · short UI |
| `board.rec_report` | board/journal · board/journal |  | {short}: {status} | {short}：{status} |  |  | {short} & {status} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/16 · short UI |
| `board.rec_route` | board/journal · board/journal |  | Route chosen: {route} | 选定航线：{route} |  |  | {route} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/12 · short UI |
| `board.rec_commit_radio` | board/journal · board/journal |  | Radio check-in, Day 24 06:30 | 电台联络 · 第 24 天 06:30 |  |  |  | 24 & 06:30 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 28/19 · short UI |
| `board.fx_line` | board/journal · board/journal |  | {name}: {from} → {to} | {name}：{from} → {to} |  |  | {name} & {from} & {to} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/20 · short UI |
| `board.on_it` | board/journal · board/journal |  | On it: {names}. | 负责：{names}。 |  |  | {names} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/11 · short UI |
| `board.on_it_until` | board/journal · board/journal |  | ({name} until {time}.) | （{name}做到 {time}。） |  |  | {name} & {time} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/18 · short UI |
| `board.rep_times_mid` | board/journal · board/journal |  | Reported 14:00 | 14:00 报告 |  |  |  | 14:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/8 · short UI |
| `board.rep_times_end` | board/journal · board/journal |  | Reported 14:00 · confirmed 17:30 | 14:00 报告 · 17:30 确认 |  |  |  | 14:00 & 17:30 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 32/19 · short UI |
| `board.so_unknown` | board/journal · board/journal |  | Not known | 还不知道 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/4 · short UI |
| `board.so_unresolved` | board/journal · board/journal |  | Unresolved | 仍未解决 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/4 · short UI |
| `board.so_follow` | board/journal · board/journal |  | Follow-up due {when} | 待跟进 {when} |  |  | {when} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/10 · short UI |
| `board.so_resolved` | board/journal · board/journal |  | Resolved | 已解决 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.so_none` | board/journal · board/journal |  | No outstanding concerns recorded. | 目前没有记录在案的待处理事项。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 33/15 · short UI |
| `board.so_h2_pre` | board/journal · board/journal |  | Not checked since Day 16. | 第 16 天以后没有检查过。 |  |  |  | 16 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/14 · short UI |
| `board.so_h2_on` | board/journal · board/journal |  | Being inspected today. | 今天正在检查。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/7 · short UI |
| `board.so_eng_pre` | board/journal · board/journal |  | Seawater filter overdue; cooling flow not checked. | 海水滤网该清洗了；冷却水流量还没有检查。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 50/20 · short UI |
| `board.so_when_pm` | board/journal · board/journal |  | this afternoon | 今天下午 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.so_when_radio` | board/journal · board/journal |  | Day 24, 06:30 ST | 第 24 天，船时 06:30 |  |  |  | 24 & 06:30 ST | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/15 · short UI |
| `board.so_radio` | board/journal · board/journal |  | Radio check-in | 电台联络 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.so_route_h` | board/journal · board/journal |  | Route | 航线 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.so_route` | board/journal · board/journal |  | Choose the route at Point Meridian. | 在 Meridian 岬选定航线。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 35/17 · short UI |
| `board.go_work` | board/journal · board/journal |  | Go to Today’s work | 去「今天的工作」 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/8 · short UI |
| `board.work_ro` | board/journal · board/journal |  | Crew are assigned at the chart table. | 派工在海图桌上进行。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 37/10 · short UI |
| `board.lg_ink` | board/journal · board/journal |  | Ink: on the record | 墨水：已记录 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/6 · short UI |
| `board.lg_clip` | board/journal · board/journal |  | Clipped: evidence | 夹着的：证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/6 · short UI |
| `board.lg_open` | board/journal · board/journal |  | Still open | 仍未解决 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/4 · short UI |
| `board.lg_unknown` | board/journal · board/journal |  | Not known | 还不知道 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/4 · short UI |
| `board.lg_pencil` | board/journal · board/journal |  | Pencil: your own read | 铅笔：你自己的判断 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/9 · short UI |
| `board.read_h` | board/journal · board/journal |  | My current read | 我现在的判断 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/6 · short UI |
| `board.read_none` | board/journal · board/journal |  | Nothing in pencil yet. | 还没有写下判断。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/8 · short UI |
| `board.read_what` | board/journal · board/journal |  | Record what you currently think matters. You can note a different concern each time and revise your read as new information comes in; earlier versions stay listed below. | 记下你现在认为重要的事。每次可以写不同的担心；有了新信息，随时回来改。以前写过的会留在下面。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 169/46 |
| `board.read_write` | board/journal · board/journal |  | Write in pencil | 用铅笔写 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/4 · short UI |
| `board.read_change` | board/journal · board/journal |  | Change | 修改 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.read_pencil` | board/journal · board/journal |  | In pencil, {time}. Yours to change. | 铅笔，{time}。随时可以改。 |  |  | {time} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 35/16 · short UI |
| `board.read_based` | board/journal · board/journal |  | based on {titles} | 依据：{titles} |  |  | {titles} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/11 · short UI |
| `board.read_then` | board/journal · board/journal |  | Your read then, copied in ink: | 当时的判断，用墨水抄下： |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 30/12 · short UI |
| `board.read_fmt` | board/journal · board/journal |  | {worry}. {attention}. | {worry}。{attention}。 |  |  | {worry} & {attention} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/20 · short UI |
| `board.read_back` | board/journal · board/journal |  | Back to {title} | 回到「{title}」 |  |  | {title} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/11 · short UI |
| `board.read_help` | board/journal · board/journal |  | Record what you currently think matters. You can make notes about different events and revisit your interpretation as new information becomes available. It is a note to yourself: it doesn’t change what happens aboard. | 记下你现在认为重要的事。你可以就不同的事情做笔记，有了新信息再回来修改自己的判断。这是写给自己的，不会改变船上发生的事。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 217/60 |
| `board.read_q1h` | board/journal · board/journal |  | Pick the one thing on your mind right now. You can pick a different one next time. | 选一件你此刻最在意的事。下次可以换一件。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 82/20 |
| `board.read_q2h` | board/journal · board/journal |  | How urgent it feels to you. “Not sure yet” is a fair answer. | 你觉得它有多紧迫。「还说不准」也是合理的回答。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 60/23 |
| `board.read_hist` | board/journal · board/journal |  | Earlier reads | 之前的判断 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/5 · short UI |
| `board.read_q1` | board/journal · board/journal |  | What worries you most? | 现在最让你担心的是什么？ |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/12 · short UI |
| `board.read_q2` | board/journal · board/journal |  | How much attention does it need right now? | 它现在需要多少关注？ |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 42/10 · short UI |
| `board.read_q3` | board/journal · board/journal |  | Based on | 依据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.read_q3s` | board/journal · board/journal |  | optional, from what you have collected | 可不填，从你已有的证据里选 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 38/13 · short UI |
| `board.read_q4` | board/journal · board/journal |  | In your own words | 用自己的话 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/5 · short UI |
| `board.read_q4s` | board/journal · board/journal |  | optional, a line or two | 可不填，一两行 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 23/7 · short UI |
| `board.read_q4need` | board/journal · board/journal |  | a line, so the note says what you mean | 写一行，说明你指的是什么 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 38/12 · short UI |
| `board.read_nocards` | board/journal · board/journal |  | Nothing collected yet. | 还没有收集到证据。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/9 · short UI |
| `board.read_save` | board/journal · board/journal |  | Save in pencil | 用铅笔记下 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/5 · short UI |
| `board.read_cancel` | board/journal · board/journal |  | Cancel | 取消 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.read_hint` | board/journal · board/journal |  | Pick what worries you and how much attention it needs. | 先选一件担心的事，和它需要多少关注。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 54/18 · short UI |
| `board.read_saved` | board/journal · board/journal |  | Saved in pencil. | 已用铅笔记下。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/7 · short UI |
| `board.read_foot` | board/journal · board/journal |  | When you make a decision, the read standing at that moment is copied beside it in ink. | 你做决定的时候，当时的判断会用墨水抄在那条决定旁边。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 86/26 |
| `board.rw_hold2` | board/journal · board/journal |  | Hold 2 supports | 2 号货舱支架 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/7 · short UI |
| `board.rw_weather` | board/journal · board/journal |  | Tomorrow’s weather | 明天的天气 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/5 · short UI |
| `board.rw_knock` | board/journal · board/journal |  | Knocking from forward at night | 夜里前部的敲击声 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 30/8 · short UI |
| `board.rw_engine` | board/journal · board/journal |  | Engine cooling | 主机冷却 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.rw_delivery` | board/journal · board/journal |  | Delivery time | 交货时间 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.rw_instr` | board/journal · board/journal |  | Instruments in the crates | 货箱里的仪器 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 25/6 · short UI |
| `board.rw_else` | board/journal · board/journal |  | Something else… | 别的…… |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/4 · short UI |
| `board.ra_watch` | board/journal · board/journal |  | Worth watching | 值得留意 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.ra_soon` | board/journal · board/journal |  | Needs attention soon | 需要尽快关注 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/6 · short UI |
| `board.ra_wait` | board/journal · board/journal |  | Can wait for now | 可以先放一放 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/6 · short UI |
| `board.ra_unsure` | board/journal · board/journal |  | Not sure yet | 还说不准 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/4 · short UI |
| `board.trace_title` | board/journal · board/journal |  | Decision trace | 决策记录 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.trace_help` | board/journal · board/journal |  | Facilitator view. Read it as what this player had in front of them, not as a score. A good outcome is not evidence of a good decision. | 主持人视图。把它看作这位玩家当时掌握了哪些信息，而不是分数。结果好，并不能证明决策好。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 134/43 |
| `board.world_h` | board/journal · board/journal |  | This run’s world | 本次游玩的世界 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/7 · short UI |
| `board.hold2` | board/journal · board/journal |  | Hold 2 | 2 号货舱 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/5 · short UI |
| `board.set_by_hand` | board/journal · board/journal |  | set by hand | 手动设定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/4 · short UI |
| `board.from_seed` | board/journal · board/journal |  | from seed, roll {roll} vs {chance} | 由种子决定，掷值 {roll}，阈值 {chance} |  |  | {roll} & {chance} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 34/27 · short UI |
| `board.seed` | board/journal · board/journal |  | Seed | 种子 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.fixed` | board/journal · board/journal |  | (fixed) | （固定） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/4 · short UI |
| `board.knocking` | board/journal · board/journal |  | Knocking | 敲击声 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.knock_same` | board/journal · board/journal |  | reported the same way in every world | 在每个世界里的描述都一样 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 36/12 · short UI |
| `board.concerns_h` | board/journal · board/journal |  | Known concerns, and what was looked into before assignment | 已知问题，以及分配前查看了哪些内容 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 58/17 · short UI |
| `board.concerns_help` | board/journal · board/journal |  | The spoken briefing names some concerns; all six are in the Captain’s briefing notes ({a} of {n} spoken this run). This table shows only the extra evidence they chose to look at. ● read, and reopened at the chart · ○ read or heard · – not looked into. | 简报里只口头提到其中几项；六项问题都写在船长的简报笔记里（本次口头提到 {a}/{n} 项）。这张表只显示他们主动去查看的额外证据。● 读过，并在海图桌上重新打开 · ○ 读过或听过 · – 没有查看。 |  |  | {a} & {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 251/101 |
| `board.th_concern` | board/journal · board/journal |  | Concern raised at the briefing | 简报中提出的问题 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 30/8 · short UI |
| `board.th_further` | board/journal · board/journal |  | Further evidence | 进一步的证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/6 · short UI |
| `board.th_related` | board/journal · board/journal |  | Related tasks at 09:00 | 09:00 相关任务 |  |  |  | 09:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/10 · short UI |
| `board.no_further` | board/journal · board/journal |  | No further evidence in this slice | 本切片中没有进一步的证据 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 33/12 · short UI |
| `board.no_task` | board/journal · board/journal |  | No task of its own | 没有对应的任务 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/7 · short UI |
| `board.notes_reopened` | board/journal · board/journal |  | Briefing notes reopened at the chart | 在海图桌上重新打开简报笔记 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 36/13 · short UI |
| `board.atmosphere` | board/journal · board/journal |  | Atmosphere | 氛围细节 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/4 · short UI |
| `board.prio_h` | board/journal · board/journal |  | How the work was prioritised | 工作的优先次序 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 28/7 · short UI |
| `board.order` | board/journal · board/journal |  | Order assigned | 分配顺序 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.planning` | board/journal · board/journal |  | Planning time | 规划用时 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/4 · short UI |
| `board.secs` | board/journal · board/journal |  | {n} s | {n} 秒 |  |  | {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/5 · short UI |
| `board.changes_n` | board/journal · board/journal |  | Changes | 调整次数 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/4 · short UI |
| `board.refused` | board/journal · board/journal |  | Refused drops | 被拒绝的放置 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/6 · short UI |
| `board.before_h` | board/journal · board/journal |  | Looked into before each task was given its final crew | 每项任务定下最终人选之前查看过的内容 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 53/18 · short UI |
| `board.nothing_beyond` | board/journal · board/journal |  | nothing beyond the briefing | 除简报外没有查看其他内容 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 27/12 · short UI |
| `board.unassigned_l` | board/journal · board/journal |  | Unassigned | 未安排 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/3 · short UI |
| `board.routine_l` | board/journal · board/journal |  | In reserve (routine duties only) | 预备（只做日常值班） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 32/10 · short UI |
| `board.when_route` | board/journal · board/journal |  | Day 23 · 18:00 ST | 第 23 天 · 船时 18:00 |  |  |  | 23 & 18:00 ST | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/17 · short UI |
| `board.route_l` | board/journal · board/journal |  | Route at 18:00 | 18:00 的航线 |  |  |  | 18:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/9 · short UI |
| `board.route_none` | board/journal · board/journal |  | Not chosen yet | 尚未选择 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.results_h` | board/journal · board/journal |  | Assignments and results | 安排与结果 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 23/5 · short UI |
| `board.th_0900` | board/journal · board/journal |  | Crew at 09:00 | 09:00 的人选 |  |  |  | 09:00 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/9 · short UI |
| `board.revision` | board/journal · board/journal |  | Revision | 调整 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.rev_kept` | board/journal · board/journal |  | Offered · kept the plan | 已提供 · 保持原计划 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 23/11 · short UI |
| `board.rev_moved` | board/journal · board/journal |  | Offered · moved Marek | 已提供 · 调动了 Marek |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/15 · short UI |
| `board.rev_replaced` | board/journal · board/journal |  |  (replaced Captain) | （替下船长） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/6 · short UI |
| `board.rev_undecided` | board/journal · board/journal |  | Offered · undecided | 已提供 · 尚未决定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 19/10 · short UI |
| `board.rev_not` | board/journal · board/journal |  | Not offered · {reason} | 未提供 · {reason} |  |  | {reason} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 22/14 · short UI |
| `board.rev_notyet` | board/journal · board/journal |  | Not reached yet | 尚未到这一步 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/6 · short UI |
| `board.hold2_result` | board/journal · board/journal |  | Hold 2 result | 2 号货舱结果 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/7 · short UI |
| `board.rev_extra_yes` | board/journal · board/journal |  | Offered (extra work, Marek free) · asked Marek | 已提供（额外工作，Marek 空闲）· 请了 Marek |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 46/28 · short UI |
| `board.rev_extra_no` | board/journal · board/journal |  | Offered (extra work, Marek free) · not asked | 已提供（额外工作，Marek 空闲）· 没有请 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 44/23 · short UI |
| `board.compare_h` | board/journal · board/journal |  | Compare runs | 对比多次游玩 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/6 · short UI |
| `board.compare_help` | board/journal · board/journal |  | Runs grouped by hidden world, so the same world can be compared across different investigation and assignment. Marks per concern, in order: {legend}. Saved in this browser when a run reaches the end. | 按隐藏世界分组，方便在同一个世界里比较不同的调查和安排。每项问题的标记依次为：{legend}。游玩到结尾时保存在这个浏览器里。 |  |  | {legend} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 199/64 |
| `board.th_run` | board/journal · board/journal |  | Run | 游玩 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 3/2 · short UI |
| `board.th_h2crew` | board/journal · board/journal |  | Hold 2 crew | 2 号货舱人选 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/7 · short UI |
| `board.th_marek` | board/journal · board/journal |  | Marek | Marek |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/5 · short UI |
| `board.th_first` | board/journal · board/journal |  | First task | 第一项任务 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/5 · short UI |
| `board.th_h2end` | board/journal · board/journal |  | Hold 2 at 17:30 | 17:30 的 2 号货舱 |  |  |  | 2 & 17:30 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 15/13 · short UI |
| `board.cmp_knock` | board/journal · board/journal |  | Knocking | 敲击声 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.cmp_cargo` | board/journal · board/journal |  | Hold 2 | 2 号货舱 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/5 · short UI |
| `board.cmp_weather` | board/journal · board/journal |  | Weather | 天气 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/2 · short UI |
| `board.cmp_engine` | board/journal · board/journal |  | Engine | 主机 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.runs_1` | board/journal · board/journal |  | {n} run | {n} 次 |  |  | {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/5 · short UI |
| `board.runs_n` | board/journal · board/journal |  | {n} runs | {n} 次 |  |  | {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/5 · short UI |
| `board.no_runs` | board/journal · board/journal |  | No finished runs yet. | 还没有完成的游玩。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/9 · short UI |
| `board.copy` | board/journal · board/journal |  | Copy runs and this log (JSON) | 复制全部游玩和本次记录（JSON） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 29/17 · short UI |
| `board.copied` | board/journal · board/journal |  | Copied | 已复制 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/3 · short UI |
| `board.clear` | board/journal · board/journal |  | Clear saved runs | 清除已保存的游玩 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/8 · short UI |
| `board.next_h` | board/journal · board/journal |  | Next run’s world | 下一次游玩的世界 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/8 · short UI |
| `board.world_l` | board/journal · board/journal |  | World | 世界 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.new_seed` | board/journal · board/journal |  | New random seed each run | 每次使用新的随机种子 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/10 · short UI |
| `board.fixed_seed` | board/journal · board/journal |  | Fixed seed | 固定种子 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/4 · short UI |
| `board.hold2_state` | board/journal · board/journal |  | Hold 2 state | 2 号货舱状态 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/7 · short UI |
| `board.seed_opt` | board/journal · board/journal |  | From the seed | 由种子决定 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 13/5 · short UI |
| `board.replay` | board/journal · board/journal |  | Replay this world | 重玩这个世界 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/6 · short UI |
| `board.apply` | board/journal · board/journal |  | Save and restart | 保存并重新开始 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/7 · short UI |
| `board.short_MF_RADIO` | board/journal · board/journal |  | Radio | 电台 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.short_HOLD2` | board/journal · board/journal |  | Hold 2 | 2 号货舱 |  |  |  | 2 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/5 · short UI |
| `board.short_SEA_CHEST` | board/journal · board/journal |  | Sea chest | 海底门 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.short_WX_LOG` | board/journal · board/journal |  | Weather | 天气 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/2 · short UI |
| `board.task_crew` | board/journal · board/journal |  | {task}: {crew} | {task}：{crew} |  |  | {task} & {crew} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/13 · short UI |
| `board.back_explore` | board/journal · board/journal |  | ← Back to the wheelhouse | ← 回到驾驶台 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 24/7 · short UI |
| `board.visits` | board/journal · board/journal |  | Chart table visits | 进入海图桌次数 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 18/7 · short UI |
| `board.chart_time` | board/journal · board/journal |  | Time at the chart | 在海图桌的时间 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/7 · short UI |
| `board.after_first` | board/journal · board/journal |  | Looked into after first seeing the tasks | 第一次看过任务后又去查看的内容 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 40/15 · short UI |
| `board.cards_h` | board/journal · board/journal |  | Cards: available, obtained, first viewed | 卡牌：可获得、已获得、首次查看 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 40/15 · short UI |
| `board.cards_help` | board/journal · board/journal |  | Seconds from the start of the session. “Available” is when the player could first have found the card; “first viewed” is the first time they opened it in the Journal. Never shown to players. | 单位是从本次游玩开始算起的秒数。“可获得”是玩家最早能找到这张卡的时刻；“首次查看”是第一次在船长手记里打开它的时刻。玩家看不到这一栏。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 190/68 |
| `board.th_card` | board/journal · board/journal |  | Card | 卡牌 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.th_type` | board/journal · board/journal |  | Type | 类型 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.th_avail` | board/journal · board/journal |  | Available | 可获得 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.th_obt` | board/journal · board/journal |  | Obtained | 已获得 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.th_view` | board/journal · board/journal |  | First viewed | 首次查看 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/4 · short UI |
| `board.in_memory` | board/journal · board/journal |  | (in a memory: remembered time) | （回忆中：回忆里的时间） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 30/12 · short UI |
| `board.wx_h` | board/journal · board/journal |  | 17:45 weather picture | 17:45 天气情况 |  |  |  | 17:45 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/10 · short UI |
| `board.wx_help` | board/journal · board/journal |  | Opens by itself at 17:45 with Claire’s notes beside each piece of evidence; details are optional. Opening a detail, a word note or the comparison changes nothing in the story, and it is not evidence that the player understood or weighed it. Never shown to players. | 17:45 自动打开，每份资料旁边都有 Claire 的说明；细节可看可不看。打开细节、词语说明或对照都不会改变故事，也不能说明玩家看懂了或权衡过。玩家看不到这一栏。 |  |  |  | 17:45 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 264/83 |
| `board.wx_sources` | board/journal · board/journal |  | Sources on the board | 面板上的来源 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 20/6 · short UI |
| `board.wx_opened` | board/journal · board/journal |  | Shown | 显示次数 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/4 · short UI |
| `board.wx_inspected` | board/journal · board/journal |  | Details opened | 打开过的细节 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/6 · short UI |
| `board.wx_terms` | board/journal · board/journal |  | Word notes opened | 打开过的词语说明 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/8 · short UI |
| `board.wx_compared` | board/journal · board/journal |  | Compared | 对照过 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/3 · short UI |
| `board.wx_time` | board/journal · board/journal |  | Time on the board | 停留时间 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/4 · short UI |
| `board.docs_h` | board/journal · board/journal |  | Documents examined in the inspector | 在检查视图里看过的文件 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 35/11 · short UI |
| `board.docs_help` | board/journal · board/journal |  | Five separate records, never merged: the document is in the room (available), the player opened it in the inspector, the lines they examined, the card was collected, and the card was opened later in the Journal. Examining a line does not show how the player interpreted it. Never shown to players. | 五件事分开记录，从不合并：文件在房间里（可获得）、玩家在检查视图里打开了它、看过哪几行、卡已收进手记、之后在手记里打开过卡。看过某一行不说明玩家怎样理解它。玩家看不到这一栏。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 297/87 |
| `board.th_doc` | board/journal · board/journal |  | Document | 文件 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/2 · short UI |
| `board.th_env` | board/journal · board/journal |  | In the room | 在房间里 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/4 · short UI |
| `board.th_insp` | board/journal · board/journal |  | Inspected | 检查过 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.th_lines` | board/journal · board/journal |  | Lines examined | 看过的行 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.th_col` | board/journal · board/journal |  | Card collected | 卡已获得 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/4 · short UI |
| `board.th_jr` | board/journal · board/journal |  | Opened in the Journal | 在手记里打开 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/6 · short UI |
| `board.times` | board/journal · board/journal |  | {n}× | {n} 次 |  |  | {n} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/5 · short UI |
| `board.d22_h` | board/journal · board/journal |  | Day 22 evening · tape player |  |  |  |  | 22 | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 28/0 · short UI |
| `board.d22_crew` | board/journal · board/journal |  | Assigned |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 8/0 · short UI |
| `board.d22_placements` | board/journal · board/journal |  | Placements |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 10/0 · short UI |
| `board.d22_swaps` | board/journal · board/journal |  | Swaps |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/0 · short UI |
| `board.d22_refused` | board/journal · board/journal |  | Refused |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 7/0 · short UI |
| `board.d22_world` | board/journal · board/journal |  | World |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/0 · short UI |
| `board.d22_known` | board/journal · board/journal |  | Known aboard |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/0 · short UI |
| `board.d22_belt` | board/journal · board/journal |  | drive belt {v} |  |  |  | {v} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 14/0 · short UI |
| `board.d22_housing` | board/journal · board/journal |  | housing {v} |  |  |  | {v} |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 11/0 · short UI |
| `board.d22_notyet` | board/journal · board/journal |  | Turn not run yet |  |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/0 · short UI |
| `board.morale_h` | board/journal · board/journal |  | Crew morale · facilitator view | 船员士气 · 主持人视图 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 30/12 · short UI |
| `board.morale_help` | board/journal · board/journal |  | Provisional scale for the prototype (the spec has not set range or step sizes). Players see only the bar in the top bar, with no numbers. | 原型使用的暂定刻度（规格尚未规定范围和每次变化幅度）。玩家只在顶栏看到一条没有数字的进度条。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 137/46 |
| `board.rp_trace_h` | board/journal · board/journal |  | Prologue · guided replay (tutorial, not a decision) | 序章 · 引导重演（教程，不是决策） |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 51/18 · short UI |
| `board.rp_trace_done` | board/journal · board/journal |  | Completed | 已完成 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 9/3 · short UI |
| `board.rp_trace_time` | board/journal · board/journal |  | Time on the board | 在面板上的时间 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 17/7 · short UI |
| `board.rp_trace_redirects` | board/journal · board/journal |  | Redirected drops | 被引导回正确步骤的次数 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 16/11 · short UI |
| `board.morale_now` | board/journal · board/journal |  | Now | 当前 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 3/2 · short UI |
| `board.morale_start` | board/journal · board/journal |  | Start | 起始 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.morale_range` | board/journal · board/journal |  | Range | 范围 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.th_event` | board/journal · board/journal |  | Event | 事件 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 5/2 · short UI |
| `board.th_change` | board/journal · board/journal |  | Change | 变化 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 6/2 · short UI |
| `board.th_when` | board/journal · board/journal |  | When | 时间 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 4/2 · short UI |
| `board.morale_none` | board/journal · board/journal |  | No morale events yet. | 还没有士气事件。 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 21/8 · short UI |
| `board.toast_kept` | board/journal · board/journal |  |  | 已收进船长手记 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/7 · short UI |
| `board.toast_briefing` | board/journal · board/journal |  |  | 简报笔记已收进船长手记 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/11 · short UI |
| `board.new` | board/journal · board/journal |  |  | 新 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/1 · short UI |
| `board.ev_opened` | board/journal · board/journal |  |  | 已看过 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/3 · short UI |
| `board.yes` | board/journal · board/journal |  |  | 是 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/1 · short UI |
| `board.no` | board/journal · board/journal |  |  | 否 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/1 · short UI |
| `board.none` | board/journal · board/journal |  |  | 无 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/1 · short UI |
| `board.moved` | board/journal · board/journal |  |  | 已调动 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/3 · short UI |
| `board.kept` | board/journal · board/journal |  |  | 保持 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/2 · short UI |
| `board.rev_none` | board/journal · board/journal |  |  | 无 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/1 · short UI |
| `board.routine_short` | board/journal · board/journal |  |  | 日常值班 |  |  |  |  | content/day23.zh.js (days.d23.ui) · 223d04b | review status not recorded in the repository | 0/4 · short UI |

## Day recap / review

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `board.read_preview` | board/journal · Day recap / review |  | It will read | 会写成 |  |  |  |  | src/gameplay/chart.text.js · 9363727 | review status not recorded in the repository | 12/3 · short UI |

## dayflow

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dayflow.tab` | dayflow · dayflow |  | Today’s Work | 今天的工作 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 12/5 · short UI |
| `dayflow.crew_h` | dayflow · dayflow |  | The crew | 船员 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 8/2 · short UI |
| `dayflow.free` | dayflow · dayflow |  | Available | 可安排 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 9/3 · short UI |
| `dayflow.reserve` | dayflow · dayflow |  | Reserve | 预备 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 7/2 · short UI |
| `dayflow.add` | dayflow · dayflow |  | + Assign | + 安排 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 8/4 · short UI |
| `dayflow.off_duty` | dayflow · dayflow |  | Off Duty | 休息中 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 8/3 · short UI |
| `dayflow.off_line` | dayflow · dayflow |  | asleep after the night watch | 值完夜班在睡觉 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 28/7 · short UI |
| `dayflow.take_off` | dayflow · dayflow |  | Take {name} off this task | 把 {name} 从这项任务撤下 |  |  | {name} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 25/16 · short UI |
| `dayflow.at_task` | dayflow · dayflow |  | → {task} | → {task} |  |  | {task} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 8/8 · short UI |
| `dayflow.no_one` | dayflow · dayflow |  | No one on this yet. | 还没有人去。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 19/6 · short UI |
| `dayflow.room` | dayflow · dayflow |  | Room for one more. | 还可以再去一个人。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 18/9 · short UI |
| `dayflow.locked` | dayflow · dayflow |  | Mandatory today | 今天必须安排 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 15/6 · short UI |
| `dayflow.choose` | dayflow · dayflow |  | Choose one | 请选一项 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/4 · short UI |
| `dayflow.sel` | dayflow · dayflow |  | Now choose a task for {name}. | 现在给 {name} 选一项任务。 |  |  | {name} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 29/17 · short UI |
| `dayflow.results_h` | dayflow · dayflow |  | Work results | 工作结果 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 12/4 · short UI |
| `dayflow.nothing` | dayflow · dayflow |  | No work was assigned today. | 今天没有安排工作。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 27/9 · short UI |
| `dayflow.records_h` | dayflow · dayflow |  | Records | 记录 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 7/2 · short UI |
| `dayflow.jw_h` | dayflow · dayflow |  | Today’s Work · Day {n} | 今天的工作 · 第 {n} 天 |  |  | {n} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 22/15 · short UI |
| `dayflow.jw_pre` | dayflow · dayflow |  | Not dispatched yet. The day’s plan is made at the chart table. | 还没有派工。当天的安排在海图桌上做。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 62/18 |
| `dayflow.jw_sent` | dayflow · dayflow |  | Dispatched at {time}. The assignments are confirmed. | {time} 已派工。安排已确认。 |  |  | {time} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 52/17 · short UI |
| `dayflow.jw_done` | dayflow · dayflow |  | Dispatched at {time}. The day’s results are filed. | {time} 已派工。当天的结果已归档。 |  |  | {time} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 50/20 · short UI |
| `dayflow.jw_prog` | dayflow · dayflow |  | in progress | 进行中 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 11/3 · short UI |
| `dayflow.jw_none` | dayflow · dayflow |  | not assigned today | 今天没有安排人 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 18/7 · short UI |
| `dayflow.jw_open` | dayflow · dayflow |  | not planned yet | 尚未安排 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 15/4 · short UI |
| `dayflow.jw_crew` | dayflow · dayflow |  | Crew today | 今天的船员 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/5 · short UI |
| `dayflow.jw_ro` | dayflow · dayflow |  | For reading only: the plan is not changed from the Journal. | 仅供查看：在航海日志里不能改动安排。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 59/18 · short UI |
| `dayflow.jw_no_task` | dayflow · dayflow |  | no primary task | 没有主要任务 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 15/6 · short UI |
| `dayflow.jr_day` | dayflow · dayflow |  | Day {n} | 第 {n} 天 |  |  | {n} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 7/7 · short UI |
| `dayflow.jr_dispatch` | dayflow · dayflow |  | Today’s work confirmed | 当天工作已确认 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 22/7 · short UI |
| `dayflow.jr_reserve` | dayflow · dayflow |  | Reserve | 预备 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 7/2 · short UI |
| `dayflow.jr_nobody` | dayflow · dayflow |  | Nobody | 无人 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 6/2 · short UI |
| `dayflow.jr_arr_SAM_RESERVE_PASSAGE` | dayflow · dayflow |  | Asked while in Reserve: pass the Hold 2 companionway this morning (not an assignment) | 留作预备时受托：上午经过一趟 2 号货舱通道（不是派工） |  |  |  | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 85/28 |
| `dayflow.jr_filed` | dayflow · dayflow |  | Filed {time} · {name} | {time} 归档 · {name} |  |  | {time} & {name} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 21/18 · short UI |
| `dayflow.jr_passage_SWELL_NEAR_H2` | dayflow · dayflow |  | seen during the swell watch near Hold 2 | 在 2 号货舱附近记录涌浪时看到 |  |  |  | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 39/16 · short UI |
| `dayflow.jr_passage_RESERVE_PASSAGE` | dayflow · dayflow |  | seen while passing the Hold 2 companionway, as asked | 按安排经过 2 号货舱通道时看到 |  |  |  | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 52/16 · short UI |
| `dayflow.jr_passage_H2_TOOL_WORK` | dayflow · dayflow |  | seen during tool work in Hold 2 | 在 2 号货舱做工具加固时看到 |  |  |  | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 31/15 · short UI |
| `dayflow.jr_passage_NIGHT_WATCH` | dayflow · dayflow |  | reported at the morning handover; seen from the wheelhouse on the night watch, about {at} | 早晨交班时报告；夜间值班时在驾驶台看到，约 {at} |  |  | {at} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 89/26 |
| `dayflow.jr_noon_KEEP` | dayflow · dayflow |  | Noon: the plan is kept | 正午：维持原计划 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 22/8 · short UI |
| `dayflow.jr_noon_REASSIGN` | dayflow · dayflow |  | Noon: Marek reassigned to Hold 2 | 正午：改派 Marek 去 2 号货舱 |  |  |  | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 32/19 · short UI |
| `dayflow.jr_noon_keep_l` | dayflow · dayflow |  | Marek stays on the sea-chest. | Marek 继续做海底门。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 29/13 · short UI |
| `dayflow.jr_noon_re_l` | dayflow · dayflow |  | Marek leaves the sea-chest after the filter stage (signed {a}) and goes to Hold 2 ({b}). | Marek 做完滤网阶段（{a} 签字）后离开海底门，去 2 号货舱（{b}）。 |  |  | {a} & {b} | 2 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 88/40 |
| `dayflow.jr_noon_basis` | dayflow · dayflow |  | Decided on | 依据 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/2 · short UI |
| `dayflow.jr_out_OPEN` | dayflow · dayflow |  | still open | 仍未完成 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/4 · short UI |
| `dayflow.jr_by` | dayflow · dayflow |  | Done by | 执行 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 7/2 · short UI |
| `dayflow.jr_radio` | dayflow · dayflow |  | Northlight Station · 11:30 radio window | Northlight 研究站 · 11:30 通联窗口 |  |  |  | 11:30 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 39/27 · short UI |
| `dayflow.jr_operator` | dayflow · dayflow |  | On the radio | 通话人 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 12/3 · short UI |
| `dayflow.jr_eta_at` | dayflow · dayflow |  | Arrival estimate at the call | 通话时的到港估算 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 28/8 · short UI |
| `dayflow.jr_eta_STARTED_0900` | dayflow · dayflow |  | Review started at 09:00, not finished at the call | 09:00 开始核对，通话时还没做完 |  |  |  | 09:00 | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 49/18 · short UI |
| `dayflow.jr_eta_NOT_STARTED` | dayflow · dayflow |  | Passage not reviewed | 航程尚未核对 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 20/6 · short UI |
| `dayflow.jr_made_by` | dayflow · dayflow |  | Promised by | 承诺人 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 11/3 · short UI |
| `dayflow.jr_pending` | dayflow · dayflow |  | Open | 未了 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 4/2 · short UI |
| `dayflow.jr_lock` | dayflow · dayflow |  | Mandatory assignment | 强制派工 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 20/4 · short UI |
| `dayflow.NOT_QUALIFIED` | dayflow · dayflow |  | {name} is not qualified for this work. | {name} 做不了这项工作。 |  |  | {name} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 38/15 · short UI |
| `dayflow.CAPACITY_EXCEEDED` | dayflow · dayflow |  | This task has no place left. | 这项任务没有空位了。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 28/10 · short UI |
| `dayflow.NEEDS_ONE_OF_UNMET` | dayflow · dayflow |  | This team cannot start the work: it needs {who}. | 这几个人开不了工：需要 {who}。 |  |  | {who} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 48/18 · short UI |
| `dayflow.SPECIALIST_REQUIRED` | dayflow · dayflow |  | The work that is left here needs {who}. | 剩下的工作需要 {who}。 |  |  | {who} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 39/14 · short UI |
| `dayflow.PRIMARY_ASSIGNMENT_USED` | dayflow · dayflow |  | {name} already has today’s primary task. | {name} 今天已经有主要任务了。 |  |  | {name} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 40/18 · short UI |
| `dayflow.MANDATORY_ASSIGNMENT_REQUIRED` | dayflow · dayflow |  | Marek’s place on this task is fixed today. | Marek 今天必须留在这项任务上。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 42/18 · short UI |
| `dayflow.MANDATORY_CHOICE_REQUIRED` | dayflow · dayflow |  | Choose which task Marek takes first. | 请先选 Marek 今天做哪一项。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 36/17 · short UI |
| `dayflow.REFUSED` | dayflow · dayflow |  | That assignment is not possible. | 不能这样安排。 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 32/7 · short UI |

## Photography & camera

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dayflow.wall_h` | dayflow · Photography & camera |  | Photo wall | 照片墙 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/3 · short UI |
| `dayflow.wall_left` | dayflow · Photography & camera |  | Film left: {n} of {of} | 相纸还剩 {n} 张（共 {of} 张） |  |  | {n} & {of} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 22/20 · short UI |
| `dayflow.wall_sheet` | dayflow · Photography & camera |  | Sheet {n} | 第 {n} 张 |  |  | {n} |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 9/7 · short UI |
| `dayflow.wall_close` | dayflow · Photography & camera |  | Back | 返回 |  |  |  |  | src/gameplay/dayflow.js · fa9bd50 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 4/2 · short UI |

## map

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `map.title` | map · map |  | Schematic Navigation Chart | 示意航海图 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 26/5 · short UI |
| `map.sub` | map · map |  | M/S Cormorant · not to scale · no distances | M/S Cormorant · 不按比例 · 不表示距离 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 43/28 · short UI |
| `map.close` | map · map |  | Close | 关闭 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 5/2 · short UI |
| `map.pick` | map · map |  | Select a route to see what is known about it. | 点击一条航线，查看目前掌握的信息。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 45/17 · short UI |
| `map.compare` | map · map |  | You can compare routes here. The final decision comes at Point Meridian. | 这里可以比较航线。正式选路要到 Meridian 岬时才决定。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 72/31 |
| `map.place` | map · map |  | Place | 地点 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 5/2 · short UI |
| `map.route` | map · map |  | Route | 航线 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 5/2 · short UI |
| `map.terskel` | map · map |  | Terskel Cove | Terskel 海湾 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 12/10 · short UI |
| `map.terskel_1` | map · map |  | Anchorage on Day 11. | 第 11 天的锚地。 |  |  |  | 11 | src/ui/map.js · c084ac7 | review status not recorded in the repository | 20/10 · short UI |
| `map.terskel_2` | map · map |  | You stopped here for about five hours to secure the clinic cargo and seal the vent. | 你在这里停了大约五小时，加固医疗物资并封好通风口。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 83/25 |
| `map.pm_1` | map · map |  | The two routes to Northlight divide here. | 去 Northlight 的两条航线在这里分开。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 41/24 · short UI |
| `map.pm_2` | map · map |  | Reached on Day 23 at 18:00 ST. The route is chosen there. | 第 23 天船时 18:00 到达，在那里选定航线。 |  |  |  | 23 & 18:00 ST | src/ui/map.js · c084ac7 | review status not recorded in the repository | 57/26 · short UI |
| `map.pm_3` | map · map |  | Route committed here on Day 23 at 18:00 ST: {route}. | 第 23 天船时 18:00 在这里确定了航线：{route}。 |  |  | {route} | 23 & 18:00 ST | src/ui/map.js · c084ac7 | review status not recorded in the repository | 52/32 · short UI |
| `map.ns_1` | map · map |  | Destination. Medical and scientific supplies are due Day 28, 07:30 ST. | 目的地。医疗与科研物资须在第 28 天 07:30（船时）前送达。 |  |  |  | 28 & 07:30 ST | src/ui/map.js · c084ac7 | review status not recorded in the repository | 70/33 |
| `map.known` | map · map |  | What is known | 目前掌握的信息 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 13/7 · short UI |
| `map.later` | map · map |  | The crew will go over both routes at the Day 23 briefing. | 第 23 天的晨会上，船员会一起过一遍两条航线。 |  |  |  | 23 | src/ui/map.js · c084ac7 | review status not recorded in the repository | 57/24 · short UI |
| `map.time` | map · map |  | Sailing time | 航行时间 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 12/4 · short UI |
| `map.undecided` | map · map |  | Not decided. This is only a preview: the route is chosen at Point Meridian. | 尚未决定。这里只是预览，正式选路要到 Meridian 岬。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 75/30 |
| `map.committed` | map · map |  | Committed · Day 23, 18:00 ST | 已确定 · 第 23 天船时 18:00 |  |  |  | 23 & 18:00 ST | src/ui/map.js · c084ac7 | review status not recorded in the repository | 28/20 · short UI |
| `map.not_taken` | map · map |  | Not taken | 未选 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 9/2 · short UI |
| `map.ship` | map · map |  | M/S Cormorant | M/S Cormorant |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 13/13 · short UI |
| `map.at_terskel` | map · map |  | Day 11 · at anchor, Terskel Cove | 第 11 天 · 在 Terskel 海湾锚泊 |  |  |  | 11 | src/ui/map.js · c084ac7 | review status not recorded in the repository | 32/23 · short UI |
| `map.leg` | map · map |  | {day} · on passage to Point Meridian | {day} · 驶往 Meridian 岬途中 |  |  | {day} |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 36/23 · short UI |
| `map.at_pm` | map · map |  | Day 23 · at Point Meridian | 第 23 天 · 在 Meridian 岬 |  |  |  | 23 | src/ui/map.js · c084ac7 | review status not recorded in the repository | 26/21 · short UI |
| `map.on_route` | map · map |  | {day} · on the {route} | {day} · 在{route}上 |  |  | {day} & {route} |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 22/17 · short UI |
| `map.leg_note` | map · map |  | Marked on the leg, not at an exact position. | 只标在这一段航程上，不代表准确位置。 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 44/18 · short UI |
| `map.from` | map · map |  | from Day 1 | 自第 1 天 |  |  |  | 1 | src/ui/map.js · c084ac7 | review status not recorded in the repository | 10/6 · short UI |
| `map.go_decide` | map · map |  | Back to the route decision | 回到选航线的页面 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 26/8 · short UI |
| `map.legend_c` | map · map |  | committed route | 已确定的航线 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 15/6 · short UI |
| `map.legend_p` | map · map |  | possible route | 可选航线 |  |  |  |  | src/ui/map.js · c084ac7 | review status not recorded in the repository | 14/4 · short UI |

## Facilitator playtest panel (not shown to players in a normal game)

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `facilitator.h` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Playtest data | 试玩数据 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 13/4 · short UI |
| `facilitator.code` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Participant code | 玩家编号 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 16/4 · short UI |
| `facilitator.set` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Set | 设定 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 3/2 · short UI |
| `facilitator.session` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Session | 会话 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 7/2 · short UI |
| `facilitator.status` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Status | 状态 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 6/2 · short UI |
| `facilitator.events` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Events | 事件数 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 6/3 · short UI |
| `facilitator.saved` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Last checkpoint | 上次存档 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 15/4 · short UI |
| `facilitator.never` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | not yet | 尚未存档 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 7/4 · short UI |
| `facilitator.fail` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | STORAGE FAILED: download or copy this session before closing the page | 存储失败：关闭页面前请先下载或复制这次会话 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 69/21 |
| `facilitator.dl` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Download this session (JSON) | 下载这次会话（JSON） |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 28/12 · short UI |
| `facilitator.dla` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Download all saved sessions (JSON) | 下载全部已存会话（JSON） |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 34/14 · short UI |
| `facilitator.cp` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Copy this session | 复制这次会话 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 17/6 · short UI |
| `facilitator.fresh` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | New participant session | 开始新玩家的会话 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 23/8 · short UI |
| `facilitator.done` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Exported {id} · {n} events | 已导出 {id} · {n} 个事件 |  |  | {id} & {n} |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 26/18 · short UI |
| `facilitator.all` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Exported {k} sessions · {n} events | 已导出 {k} 个会话 · {n} 个事件 |  |  | {k} & {n} |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 34/21 · short UI |
| `facilitator.copied` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Copied {id} · {n} events | 已复制 {id} · {n} 个事件 |  |  | {id} & {n} |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 24/18 · short UI |
| `facilitator.blocked` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | This page cannot start a download here. Use Copy this session, or open the game as a local file. | 这个页面在这里无法发起下载。请用「复制这次会话」，或把游戏作为本地文件打开。 |  |  |  |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 96/38 |
| `facilitator.stored` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | {k} saved session(s) on this device | 这台设备上已存 {k} 个会话 |  |  | {k} |  | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 35/15 · short UI |
| `facilitator.hint` | facilitator · Facilitator playtest panel (not shown to players in a normal game) |  | Anonymous code only (P01, P02 …). No names. | 只填匿名编号（P01、P02…），不要填姓名。 |  |  |  | P01 & P02 | src/playtest/telemetry.js · c1bca66 | review status not recorded in the repository | 43/23 · short UI |

## card

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ui.card_MEMORY` | card · card |  |  | 回忆卡 |  |  |  |  | content/*.zh.js (ui) · 5a94b20 | review status not recorded in the repository | 0/3 · short UI |
| `ui.card_EVIDENCE` | card · card |  |  | 证据卡 |  |  |  |  | content/*.zh.js (ui) · 5a94b20 | review status not recorded in the repository | 0/3 · short UI |
| `ui.card_recorded` | card · card |  |  | 已收进手记 |  |  |  |  | content/*.zh.js (ui) · 5a94b20 | review status not recorded in the repository | 0/5 · short UI |

