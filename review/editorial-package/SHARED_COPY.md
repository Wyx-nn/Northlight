# Shared voyage copy · Day 22–23 (prologue, Day 23, galley, characters, day configuration)

Generated from `test/inner-v14-integration` @ `08d7784fa3` (repository Wyx-nn/Northlight). 865 strings. Every row is a record of `bilingual_editorial_catalog.json` (same `id`).

Columns: condition = when the text is shown (`state:` selectors, flags, choice gates; empty = always in its place). Locked facts = numbers, times, ids and units in the EN text that must not change. Length = EN / ZH characters now.

## opening

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `opening#0` · 🎙 voice NL-SAM-001 | opening · opening | Sam | Don’t touch the wheel. I filled the mug way too high. | 别碰舵轮。我把杯子倒得太满了。 |  | ▸ Ow. Nine-tenths of a coffee for the Captain.… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 53/15 |
| `opening#1` · 🎙 voice NL-SAM-002 | opening · opening | Sam | Ow. Nine-tenths of a coffee for the Captain. | 嘶，烫！船长，九成满的一杯咖啡。 |  | …Don’t touch the wheel. I filled the mug way too high. ▸ Did he drop it on the stairs again?… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 44/16 |
| `opening#2` · 🎙 voice NL-MAREK-001 | opening · opening | Marek (zh: Marek（传声管）) | Did he drop it on the stairs again? | 他又把咖啡洒在楼梯上了？ |  | …Ow. Nine-tenths of a coffee for the Captain. ▸ That was one morning, Sam.… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 35/12 |
| `opening#3` · 🎙 voice NL-CLAIRE-001 | opening · opening | Claire | That was one morning, Sam. | Sam，就那一回。 |  | …Did he drop it on the stairs again? ▸ Eight o’clock watch is yours, Captain. The log’s open.… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 26/9 |
| `opening#4` · 🎙 voice NL-CLAIRE-002 | opening · opening | Claire | Eight o’clock watch is yours, Captain. The log’s open. | 船长，八点的班交给你了。日志已经翻开了。 |  | …That was one morning, Sam. ▸  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 54/20 |

## logbook_sam

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `logbook_sam#0` | logbook_sam · logbook_sam | Sam | Eleven days ago already? I honestly thought you’d tell me I was worrying over nothing. | 已经过去十一天了？我那时候还以为，你会觉得我是在瞎操心呢。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 86/29 |

## hold_intro

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `hold_intro#0` · 🎙 voice NL-SAM-004 | hold_intro · hold_intro | Sam | Crate Four was at forty-five percent yesterday. It’s seventy now. Nothing inside is wet yet, but Dr. Vance told me those sensors can’t sit in damp air for days. | 昨天 4 号货箱的湿度还是 45%，现在已经到 70% 了。里面的东西还没受潮，不过 Vance 博士说过，那些传感器不能在潮湿的环境里放太久。 |  | ▸ Hull’s fine. The colder water’s making the walls sweat, and … |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 160/72 |

## Photography & camera

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `hold_intro#1` · 🎙 voice NL-MAREK-002 | hold_intro · Photography & camera | Marek | Hull’s fine. The colder water’s making the walls sweat, and that vent’s letting in a little spray. | 船壳没问题。海水变冷了，舱壁就开始凝结水汽。那个通风口也有点渗水。 |  | … Vance told me those sensors can’t sit in damp air for days. ▸  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 98/33 |
| `d23_photo_morning_watch#0.take` | d23_photo_morning_watch · Photography & camera | Captain (player choice) / 船长（玩家选项） | Take a Photo (Shared film left: {{sharedFilmRemaining}}) | 拍一张留念（共用相纸余 {{sharedFilmRemaining}} 张） | state:canphoto.photo_d23_morning_watch | ▸ Out of Film (Take a moment to look)… | {{sharedFilmRemaining}} |  | content/day23.js · 223d04b | review status not recorded in the repository | 56/38 · short UI |
| `d23_photo_morning_watch#0.no_film` | d23_photo_morning_watch · Photography & camera | Captain (player choice) / 船长（玩家选项） | Out of Film (Take a moment to look) | 相纸已用完（静静看一会儿） | state:film=0 & !state:photo.photo_d23_morning_watch | …Take a Photo (Shared film left: {{sharedFilmRemaining}}) ▸ Skip Photo, Return to Deck… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/13 · short UI |
| `d23_photo_morning_watch#0.skip` | d23_photo_morning_watch · Photography & camera | Captain (player choice) / 船长（玩家选项） | Skip Photo, Return to Deck | 先不拍，返回甲板 |  | …Out of Film (Take a moment to look) ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/8 · short UI |
| `ask_sam#0.camera` | ask_sam · Photography & camera | Captain (player choice) / 船长（玩家选项） | About your camera… | 说说你的相机…… | !state:photoday.23 | …I can’t tell you which from up here. ▸ I’ve brought the instant camera along, Captain. We’ve got te… |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 18/8 · short UI |
| `ask_sam#0.camera.0` | ask_sam · Photography & camera | Sam | I’ve brought the instant camera along, Captain. We’ve got ten sheets for the rest of the voyage, and we’re sharing them. | 船长，我把即时成像相机带来了。剩下的航程我们一共有十张相纸，一起用。 | after choosing "camera" | …About your camera… ▸ If you see something worth keeping, look for a chance to tak… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 120/34 |
| `ask_sam#0.camera.1` | ask_sam · Photography & camera | Sam | If you see something worth keeping, look for a chance to take a photograph. One picture, one sheet. | 要是看到什么值得留念的，就拍张照片吧。每张照片用掉一张相纸。 | after choosing "camera" | …n sheets for the rest of the voyage, and we’re sharing them. ▸ We can put the photographs up in the mess. It’ll be nice to … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 99/30 |
| `ask_sam#0.camera.2` | ask_sam · Photography & camera | Sam | We can put the photographs up in the mess. It’ll be nice to have something to remember this voyage by. | 拍好的照片可以贴在餐厅里。等这趟航程结束，也能留下一些回忆。 | after choosing "camera" | …k for a chance to take a photograph. One picture, one sheet. ▸ How much film is left?… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 102/30 |
| `ask_sam#0.camera_left` | ask_sam · Photography & camera | Captain (player choice) / 船长（玩家选项） | How much film is left? | 相纸还剩多少？ | state:photoday.23 | … It’ll be nice to have something to remember this voyage by. ▸ {{sharedFilmRemaining}} of the ten sheets left, Captain. One… |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 22/7 · short UI |
| `ask_sam#0.camera_left.0` | ask_sam · Photography & camera | Sam | {{sharedFilmRemaining}} of the ten sheets left, Captain. One picture, one sheet. | 船长，十张相纸还剩 {{sharedFilmRemaining}} 张。每张照片用掉一张。 | after choosing "camera_left" | …How much film is left? ▸ Leave it for now… | {{sharedFilmRemaining}} |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 80/45 |
| `scenes.d22_wheelhouse.hotspots.camera` | d22_wheelhouse · Photography & camera |  | Sam’s instant camera | Sam 的即时成像相机 |  |  |  |  | content/prologue.js · f6e8a03 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 20/11 · short UI |
| `scenes.d22_wheelhouse_return.hotspots.camera` | d22_wheelhouse_return · Photography & camera |  | Sam’s instant camera | Sam 的即时成像相机 |  |  |  |  | content/prologue.js · f6e8a03 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 20/11 · short UI |
| `scenes.d23_bridge.hotspots.camera` | d23_bridge · Photography & camera |  | Sam’s camera | Sam 的相机 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/7 · short UI |
| `scenes.d23_mess.hotspots.d23_wall` | d23_mess · Photography & camera |  | Photo wall | 照片墙 |  |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/3 · short UI |
| `scenes.d23_deck.hotspots.d23_spot_morning_watch` | d23_deck · Photography & camera |  | Photograph · The Morning Watch | 拍照 · 清晨的甲板 | !state:photo.photo_d23_morning_watch |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 30/10 · short UI |
| `notes.EV_P_CRATE04.text` | EV_P_CRATE04 · Photography & camera |  | Crate 04: 45% on Day 10, 70% on Day 11. Nothing inside wet yet.<br>Sam: Dr. Vance said the sensors can’t sit in damp air for days.<br>Marek: hull sound. The colder sea is making the walls sweat, and the vent lets in a little spray. | 4 号货箱：第 10 天 45%，第 11 天 70%。箱内还没有受潮。<br>Sam：Vance 博士说过，那些传感器不能在潮湿的空气里放好几天。<br>Marek：船壳没问题。海水变冷，舱壁在凝结水汽；通风口也渗进来一点海水。 |  |  |  | 04 & 45% & 10 & 70% & 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 225/109 |
| `notes.EV_P_OPTIONS.text` | EV_P_OPTIONS · Photography & camera |  | Stay on course: Keep our schedule buffer, put a temporary cover under the vent, and check the crates each shift. Two days to the next sheltered stop—a patch might not hold.<br>Stop at Terskel Cove: Calm water to move the crates off the cold wall and seal the vent. Costs ~5 hours, extra fuel, and good sailing weather.<br>Context: Mild forecast, tight time margin, no spare clinic supplies. | 继续原航线：保住航期余量，在通风口下做临时遮挡，每次换班检查货箱。两天后才有避风停靠点——临时遮挡未必撑得住。<br>停靠 Terskel 海湾：水面平静，可把货箱移离冷舱壁并封好通风口。代价是约 5 小时、额外燃油和一段好天气。<br>当时情况：预报尚可，时间余量不多，没有备用的医疗物资。 |  |  |  | 5 h | content/prologue.js · f6e8a03 | review status not recorded in the repository | 384/140 |
| `notes.NOTE_CAMERA.heading` | NOTE_CAMERA · Photography & camera |  | Sam’s camera | Sam 的相机 |  |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 12/7 |
| `notes.NOTE_CAMERA.text` | NOTE_CAMERA · Photography & camera |  | SAM — NO MORE SEAGULLS.<br>Sam’s instant camera, kept by the radio. | SAM——不许再拍海鸥了。<br>Sam 的即时成像相机，就放在电台旁边。 |  |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 64/34 |
| `inspects.camera.title` | camera · Photography & camera |  | Sam’s instant camera | Sam 的即时成像相机 |  |  |  |  | content/prologue.js · f6e8a03 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 20/11 |
| `inspects.camera.alt` | camera · Photography & camera |  | Masking tape on the back reads: SAM — NO MORE SEAGULLS. | 相机背面的胶带上写着：SAM——不许再拍海鸥了。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 55/24 |
| `inspects.camera.lines[0].text` | camera · Photography & camera |  | I want to keep one for the day we reach Northlight Research Station. | 我想留一张，等我们到 Northlight 研究站那天再拍。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 68/30 |
| `prompts.d23_photo_photo_d23_morning_watch` | d23_photo_photo_d23_morning_watch · Photography & camera |  | The Morning Watch | 清晨的甲板 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/5 · short UI |
| `prompts.d23_wall_empty` | d23_wall_empty · Photography & camera |  | The board holds only a few empty pushpins and an old routing note. | 软木板上只留着几枚空图钉与一张旧航线备忘条。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 66/22 |
| `days.d23.atmosphere.NOTE_CAMERA` | days.d23 briefing · Photography & camera |  | Sam’s camera | Sam 的相机 |  |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 12/7 · short UI |
| `days.d23.atmosphere.ask_sam:camera` | days.d23 briefing · Photography & camera |  | Sam on the shared camera | Sam 谈共用相机 |  |  |  |  | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 24/9 · short UI |
| `days.prologue.tasks[PROTECT_CARGO].desc` | days · Photography & camera |  | In calm water at anchor: check the crates, move them away from the cold wall and secure them, and seal the vent that has been letting in spray. | 在平静的锚地：检查货箱，把货箱从冰冷的舱壁边移开并固定好，再把一直渗进海水的通风口封好。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 143/44 |
| `days.prologue.tasks[PROTECT_CARGO].cardDesc` | days · Photography & camera |  | Check the crates, move them off the cold wall, secure them, seal the vent. | 检查货箱，从冰冷的舱壁边移开并固定，封好通风口。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 74/24 |
| `days.prologue.ui.snap_sum` | days · Photography & camera |  | You stopped to move the clinic crates away from the cold wall and seal the vent before crossing open water. | 你决定停船，把诊所物资箱从冷壁旁挪开，封好通风口，再驶入开阔海面。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 107/33 |
| `days.prologue.ui.snap_o2` | days · Photography & camera |  | Move the crates away from the cold wall and seal the vent in sheltered water. Costs about five hours, extra fuel and good sailing weather. | 在平静水域把货箱从冷壁旁挪开，封好通风口。代价是约五小时、额外燃油，以及一段好天气。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 138/42 |
| `days.prologue.text.res_crates` | days · Photography & camera |  | Crates moved away from the cold wall and secured. | 货箱已从冰冷的舱壁边移开并固定好。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 49/17 |

## reflection

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `reflection#0` · 🎙 voice NL-MAREK-003 | reflection · reflection | Marek | Day eleven? Still think we’d have made that crossing. Sea was mild enough in the end. | 第十一天？我还是觉得当时能直接开过去。后来海上也没起什么大浪。 |  | ▸ Maybe. But that strip was already turning pink.… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 85/31 |
| `reflection#1` · 🎙 voice NL-SAM-005 | reflection · reflection | Sam | Maybe. But that strip was already turning pink. | 也许吧。不过那张试纸当时已经开始变粉红了。 |  | …e’d have made that crossing. Sea was mild enough in the end. ▸ We had some room in the schedule. Northlight had no spare cl… |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 47/21 |
| `reflection#2` · 🎙 voice NL-CLAIRE-003 | reflection · reflection | Claire | We had some room in the schedule. Northlight had no spare clinic supplies. | 航期上还有一点余量。Northlight 可没有备用的医疗物资。 |  | …Maybe. But that strip was already turning pink. ▸  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 74/32 |

## watch_change

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `watch_change#0` | watch_change · watch_change | Jonas | Twenty-one hundred, Captain. I’ll leave the night-watch log on the chart table before breakfast. | 二十一点了，船长。早饭前我会把夜班值班日志放在海图桌上。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 96/28 |

## briefing

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `briefing#0` · 🎙 voice NL-CLAIRE-005 | briefing · briefing | Claire | Morning, Captain. We reach Point Meridian at six, and that’s where we choose our route. | 早，船长。今晚六点到 Meridian 岬，到那里就得定航线。 |  | ▸ The open-sea route is faster, but it leaves us more exposed … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 87/31 |
| `briefing#1` · 🎙 voice NL-CLAIRE-006 | briefing · briefing | Claire | The open-sea route is faster, but it leaves us more exposed to heavy seas. Sherrard Sound is sheltered, but fog could slow us. And there’s more work than hands today. | 走外海更快，但遇上大浪没有遮挡；走 Sherrard 海峡避风，不过起雾会拖慢我们。另外，今天活儿多，人手不够。 |  | …Point Meridian at six, and that’s where we choose our route. ▸ Jonas heard knocking from somewhere forward, below deck, las… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 166/56 |
| `briefing#2` · 🎙 voice NL-SAM-007 | briefing · briefing | Sam | Jonas heard knocking from somewhere forward, below deck, last night. I’d like Hold 2 checked. | Jonas 昨晚听到前面有敲击声。我想查一下 2 号货舱。 |  | …t fog could slow us. And there’s more work than hands today. ▸ The seawater intake’s overdue, too. It’s on the work board.… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 93/29 |
| `briefing#3` · 🎙 voice NL-MAREK-004 | briefing · briefing | Marek | The seawater intake’s overdue, too. It’s on the work board. | 海水进水口的检查也拖着没做。已经列在今天的工作里了。 |  | …re forward, below deck, last night. I’d like Hold 2 checked. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 59/26 |

## ask_claire

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ask_claire#0.night` | ask_claire · ask_claire | Captain (player choice) / 船长（玩家选项） | Did you hear the knocking last night? | 昨晚的敲击声你听到了吗？ |  | ▸ No, I was asleep aft. Jonas wrote it up properly, though. Th… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 37/12 · short UI |
| `ask_claire#0.night.0` | ask_claire · ask_claire | Claire | No, I was asleep aft. Jonas wrote it up properly, though. The night log is on the chart table. | 没有，我在船尾睡觉。不过 Jonas 记得很仔细，夜班值班日志就在海图桌上。 | after choosing "night" | …Did you hear the knocking last night? ▸ How sure are we about this weather?… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 94/38 |
| `ask_claire#0.weather` | ask_claire · ask_claire | Captain (player choice) / 船长（玩家选项） | How sure are we about this weather? | 这次的天气，我们有多大把握？ |  | …it up properly, though. The night log is on the chart table. ▸ Not very. The pressure is falling slowly, and Buoy 44-North … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/14 · short UI |
| `ask_claire#0.weather.0` | ask_claire · ask_claire | Claire | Not very. The pressure is falling slowly, and Buoy 44-North has been silent since yesterday. Until someone out there reports, it’s an old forecast and a feeling. | 不太有把握。气压在慢慢往下掉，44-North 号浮标从昨天起就没动静了。在外面有人报告之前，我们手里只有一份过时的预报和一种感觉。 | after choosing "weather" | …How sure are we about this weather? ▸ Is that weather fax by the radio any use?… |  | 44 | content/day23.js · 223d04b | review status not recorded in the repository | 161/66 |
| `ask_claire#0.fax` | ask_claire · ask_claire | Captain (player choice) / 船长（玩家选项） | Is that weather fax by the radio any use? | 电台旁那张气象传真有用吗？ | d23_fax_viewed | …meone out there reports, it’s an old forecast and a feeling. ▸ That one’s for Haldor South. It isn’t the sea area we’re in,… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 41/13 · short UI |
| `ask_claire#0.fax.0` | ask_claire · ask_claire | Claire | That one’s for Haldor South. It isn’t the sea area we’re in, and the warning ran out on Day 21. | 那张是 Haldor 南部海区的，不是我们现在所在的海区，而且警报第 21 天就过期了。 | after choosing "fax" | …Is that weather fax by the radio any use? ▸ Old forecasts still show you how a system was moving. Just d… |  | 21 | content/day23.js · 223d04b | review status not recorded in the repository | 95/44 |
| `ask_claire#0.fax.1` | ask_claire · ask_claire | Claire | Old forecasts still show you how a system was moving. Just don’t read it as today’s weather. | 旧预报能看出坏天气之前往哪儿走，别拿它当今天的天气就行。 | after choosing "fax" | …’t the sea area we’re in, and the warning ran out on Day 21. ▸ How is Jonas getting on?… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 92/28 |
| `ask_claire#0.jonas` | ask_claire · ask_claire | Captain (player choice) / 船长（玩家选项） | How is Jonas getting on? | Jonas 最近怎么样？ |  | … a system was moving. Just don’t read it as today’s weather. ▸ Fine. He says the night watch is the only time anyone lets h… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/12 · short UI |
| `ask_claire#0.jonas.0` | ask_claire · ask_claire | Claire | Fine. He says the night watch is the only time anyone lets him finish a sentence. | 挺好的。他说只有值夜班的时候，才没人打断他说话。 | after choosing "jonas" | …How is Jonas getting on? ▸ Leave it for now… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 81/24 |
| `ask_claire#0.leave` | ask_claire · ask_claire | Captain (player choice) / 船长（玩家选项） | Leave it for now | 先不聊了 |  | …ht watch is the only time anyone lets him finish a sentence. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/4 · short UI |

## go_plan

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `go_plan#0.now` | go_plan · go_plan | Captain (player choice) / 船长（玩家选项） | Lay out the day’s work now. | 现在就安排今天的工作。 |  | ▸ You spread the chart. It’s nearly nine.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 27/11 · short UI |
| `go_plan#0.now.0` | go_plan · go_plan | Narration / 旁白 | You spread the chart. It’s nearly nine. | 你把海图摊开。快九点了。 | after choosing "now" | …Lay out the day’s work now. ▸ Not yet. Look around first.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/12 |
| `go_plan#0.later` | go_plan · go_plan | Captain (player choice) / 船长（玩家选项） | Not yet. Look around first. | 先不急，我再四处看看。 |  | …You spread the chart. It’s nearly nine. ▸ There’s still a little time before nine.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 27/11 · short UI |
| `go_plan#0.later.0` | go_plan · go_plan | Narration / 旁白 | There’s still a little time before nine. | 离九点还有一点时间。 | after choosing "later" | …Not yet. Look around first. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/10 |

## obs_horizon

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `obs_horizon#0` | obs_horizon · obs_horizon | Narration / 旁白 | Grey water all the way to the horizon. Nothing out there says what tomorrow will bring. | 灰色的海一直铺到天边。眼前看不出明天会怎样。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 87/22 |

## obs_h2_racks

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `obs_h2_racks#0` | obs_h2_racks · obs_h2_racks | Narration / 旁白 | Instrument crates are strapped to racks on both sides of the aisle. | 过道两侧的仪器箱都用绑带固定在货架上。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 67/19 |

## obs_h2_supports

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `obs_h2_supports#0` | obs_h2_supports · obs_h2_supports | Narration / 旁白 | The supports and fittings are all here. A glance won’t tell you how secure they are. | 支架和固定件都在这儿。牢不牢靠，光看一眼还说不准。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 84/25 |

## obs_h2_pouch

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `obs_h2_pouch#0` | obs_h2_pouch · obs_h2_pouch | Narration / 旁白 | A pouch for the hold’s paperwork. The inspection record hangs up at the hatch. | 放货舱文件的袋子。检查记录挂在上面的舱口。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 78/21 |

## obs_thermos

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `obs_thermos#0` | obs_thermos · obs_thermos | Narration / 旁白 | Marek’s thermos sits beside his mug. | Marek 的保温壶放在杯子旁边。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 36/17 |

## ask_sam

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ask_sam#0.hold2` | ask_sam · ask_sam | Captain (player choice) / 船长（玩家选项） | What’s worrying you about Hold 2? | 2 号货舱，你担心的是什么？ |  | ▸ Rack three is the heavy one. Spectrometer housings. If anyth… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 33/14 · short UI |
| `ask_sam#0.hold2.0` | ask_sam · ask_sam | Sam | Rack three is the heavy one. Spectrometer housings. If anything’s going to shift, it’ll be that. | 3 号货架最重，放的是光谱仪外壳。要是有什么东西会移位，就是它。 | after choosing "hold2" | …What’s worrying you about Hold 2? ▸ The inspection record is on the hatch. I haven’t been down s… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 96/32 |
| `ask_sam#0.hold2.1` | ask_sam · ask_sam | Sam | The inspection record is on the hatch. I haven’t been down since Day 16. | 检查记录挂在舱口上。第 16 天以后我就没下去过。 | after choosing "hold2" | …meter housings. If anything’s going to shift, it’ll be that. ▸ What do you make of Jonas’s knocking?… |  | 16 | content/day23.js · 223d04b | review status not recorded in the repository | 72/25 |
| `ask_sam#0.knock` | ask_sam · ask_sam | Captain (player choice) / 船长（玩家选项） | What do you make of Jonas’s knocking? | Jonas 说的敲击声，你怎么看？ |  | …on record is on the hatch. I haven’t been down since Day 16. ▸ Forward and below deck? That’s either my racks or the anchor… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 37/17 · short UI |
| `ask_sam#0.knock.0` | ask_sam · ask_sam | Sam | Forward and below deck? That’s either my racks or the anchor chain. The chain locker is right in front of Hold 2. | 前面、甲板下面？那要么是我的货架，要么是锚链。锚链舱就在 2 号货舱正前方。 | after choosing "knock" | …What do you make of Jonas’s knocking? ▸ I can’t tell you which from up here.… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 113/38 |
| `ask_sam#0.knock.1` | ask_sam · ask_sam | Sam | I can’t tell you which from up here. | 在上面我说不准是哪一个。 | after choosing "knock" | … anchor chain. The chain locker is right in front of Hold 2. ▸ About your camera…… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 36/12 |
| `ask_sam#0.leave` | ask_sam · ask_sam | Captain (player choice) / 船长（玩家选项） | Leave it for now | 先不聊了 |  | …g}} of the ten sheets left, Captain. One picture, one sheet. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/4 · short UI |

## ask_marek

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ask_marek#0.strainers` | ask_marek · ask_marek | Captain (player choice) / 船长（玩家选项） | How long will the engine work take? | 主机的活儿要多久？ |  | ▸ The filter takes the morning if it isn’t too fouled. Checkin… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/9 · short UI |
| `ask_marek#0.strainers.0` | ask_marek · ask_marek | Marek | The filter takes the morning if it isn’t too fouled. Checking the cooling flow takes the afternoon. | 滤网不太脏的话，一上午。检查冷却水流量要一下午。 | after choosing "strainers" | …How long will the engine work take? ▸ Hold 2 is Sam’s business until something needs a spanner. Th… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 99/24 |
| `ask_marek#0.strainers.1` | ask_marek · ask_marek | Marek | Hold 2 is Sam’s business until something needs a spanner. Then it’s mine. | 2 号货舱是 Sam 的事。等到需要扳手的时候，才轮到我。 | after choosing "strainers" | …t too fouled. Checking the cooling flow takes the afternoon. ▸ Did you hear the knocking?… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 73/29 |
| `ask_marek#0.knock` | ask_marek · ask_marek | Captain (player choice) / 船长（玩家选项） | Did you hear the knocking? | 你听到敲击声了吗？ |  | …’s business until something needs a spanner. Then it’s mine. ▸ Not a thing. The engine room is louder than anything up forw… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 · short UI |
| `ask_marek#0.knock.0` | ask_marek · ask_marek | Marek | Not a thing. The engine room is louder than anything up forward. | 什么都没听见。机舱比前面任何地方都吵。 | after choosing "knock" | …Did you hear the knocking? ▸ On a long swell the anchor chain does that in its locker. Ha… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 64/19 |
| `ask_marek#0.knock.1` | ask_marek · ask_marek | Marek | On a long swell the anchor chain does that in its locker. Has done since Day 3. | 遇上长涌，锚链在锚链舱里就会这么响。从第 3 天起一直这样。 | after choosing "knock" | …a thing. The engine room is louder than anything up forward. ▸ Could be something else. Jonas isn’t one to make things up.… |  | 3 | content/day23.js · 223d04b | review status not recorded in the repository | 79/30 |
| `ask_marek#0.knock.2` | ask_marek · ask_marek | Marek | Could be something else. Jonas isn’t one to make things up. | 也可能是别的东西。Jonas 不是会瞎编的人。 | after choosing "knock" | … anchor chain does that in its locker. Has done since Day 3. ▸ I see the peach can is empty.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 59/23 |
| `ask_marek#0.peaches` | ask_marek · ask_marek | Captain (player choice) / 船长（玩家选项） | I see the peach can is empty. | 黄桃罐头已经空了啊。 |  | …Could be something else. Jonas isn’t one to make things up. ▸ Sixty-two north at twenty hundred. Empty by twenty thirty. S… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/10 · short UI |
| `ask_marek#0.peaches.0` | ask_marek · ask_marek | Marek | Sixty-two north at twenty hundred. Empty by twenty thirty. Some traditions you keep. | 二十点整过的北纬 62 度，二十点半就吃光了。有些传统得守着。 | after choosing "peaches" | …I see the peach can is empty. ▸ Leave it for now… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 84/31 |
| `ask_marek#0.leave` | ask_marek · ask_marek | Captain (player choice) / 船长（玩家选项） | Leave it for now | 先不聊了 |  | …y hundred. Empty by twenty thirty. Some traditions you keep. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/4 · short UI |

## mid_h2_unchecked

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_h2_unchecked#0` | mid_h2_unchecked · mid_h2_unchecked | Narration / 旁白 | Sam stops by the chart table. | Sam 在海图桌旁停下脚步。 |  | ▸ We haven’t properly checked the supports in Hold 2. I can’t … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/14 |
| `mid_h2_unchecked#1` | mid_h2_unchecked · mid_h2_unchecked | Sam | We haven’t properly checked the supports in Hold 2. I can’t tell you whether they’re loose. | 2 号货舱的支架我们还没好好检查过。我说不准它们有没有松。 |  | …Sam stops by the chart table. ▸  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 91/29 |

## mid_hold2_slack

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_hold2_slack#0` | mid_hold2_slack · mid_hold2_slack | Narration / 旁白 | Sam comes up the ladder two steps at a time. | Sam 两步并作一步爬上梯子。 |  | ▸ Captain, I found a six-millimetre gap in one of the cargo su… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/15 |
| `mid_hold2_slack#1` · 🎙 voice NL-SAM-013 | mid_hold2_slack · mid_hold2_slack | Sam | Captain, I found a six-millimetre gap in one of the cargo supports in Hold 2. It shifts from side to side when the ship rolls. | 船长，我在 2 号货舱发现一个货物支架有 6 毫米的间隙。船一摇晃，它就左右挪动。 |  | …Sam comes up the ladder two steps at a time. ▸ I can check the equipment, but Marek’s the one for heavy rep… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 126/41 |
| `mid_hold2_slack#2` | mid_hold2_slack · mid_hold2_slack | Sam | I can check the equipment, but Marek’s the one for heavy repairs. Without him, I can’t fully secure that support. | 检查设备我在行，但重活得靠 Marek。没有他，我没法把那个支架完全固定好。 |  | … in Hold 2. It shifts from side to side when the ship rolls. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/38 |

## d23_h2_chalk

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `d23_h2_chalk#0` · src NL_D23_BRIDGE_H2_CHALK_001 | d23_h2_chalk · d23_h2_chalk | Sam | I marked H2-01’s position on the deck, too. At least we’ll have something to compare it to if it shifts. | 我也在甲板上标了 H2-01 现在的位置。之后要是动了，至少有个对照。 |  |  |  | H2-01 | content/day23.js · 223d04b | review status not recorded in the repository | 104/35 |

## mid_hold2_slack_capt

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_hold2_slack_capt#0` | mid_hold2_slack_capt · mid_hold2_slack_capt | Narration / 旁白 | 13:50, Hold 2. Sam runs the torch along rack 3 and stops at one of its supports. | 13:50，2 号货舱。Sam 用手电筒沿着 3 号货架照过去，停在其中一个支架上。 |  | ▸ There. A six-millimetre gap. It shifts from side to side eve… |  | 13:50 & 2 & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 80/42 |
| `mid_hold2_slack_capt#1` · 🎙 voice NL-SAM-015 | mid_hold2_slack_capt · mid_hold2_slack_capt | Sam | There. A six-millimetre gap. It shifts from side to side every time she rolls. | 就是这儿。6 毫米的间隙。船每摇一下，它就左右挪一下。 |  | …uns the torch along rack 3 and stops at one of its supports. ▸ Marek’s the one for heavy repairs. Without him, we can’t ful… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 78/27 |
| `mid_hold2_slack_capt#2` | mid_hold2_slack_capt · mid_hold2_slack_capt | Sam | Marek’s the one for heavy repairs. Without him, we can’t fully secure that support. | 重活得靠 Marek。没有他，我们没法把那个支架完全固定好。 |  | …metre gap. It shifts from side to side every time she rolls. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 83/30 |

## mid_extra_slack

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_extra_slack#0` | mid_extra_slack · mid_extra_slack | Narration / 旁白 | Sam comes up the ladder two steps at a time. | Sam 两步并作一步爬上梯子。 |  | ▸ There’s a six-millimetre gap in one of the cargo supports. I… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/15 |
| `mid_extra_slack#1` · 🎙 voice NL-SAM-017 | mid_extra_slack · mid_extra_slack | Sam | There’s a six-millimetre gap in one of the cargo supports. I’ve tightened what I can, but it needs Marek’s tools. | 有一个货物支架有 6 毫米的间隙。我能拧紧的都拧紧了，但得用 Marek 的工具。 |  | …Sam comes up the ladder two steps at a time. ▸ I wasn’t put on a main job today, Captain, but I’ve still go… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/41 |
| `mid_extra_slack#2` | mid_extra_slack · mid_extra_slack | Marek | I wasn’t put on a main job today, Captain, but I’ve still got my regular rounds. | 船长，今天没给我安排主要工作，不过我的日常巡检还得做。 |  | …orts. I’ve tightened what I can, but it needs Marek’s tools. ▸ If that support’s moving, though, it’s worth sorting before … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/27 |
| `mid_extra_slack#3` | mid_extra_slack · mid_extra_slack | Marek | If that support’s moving, though, it’s worth sorting before rough water. Your call. | 不过要是那个支架在动，最好在遇上大浪之前处理好。你来定。 |  | …in job today, Captain, but I’ve still got my regular rounds. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 83/28 |

## mid_extra_slack_capt

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_extra_slack_capt#0` | mid_extra_slack_capt · mid_extra_slack_capt | Narration / 旁白 | 13:50, Hold 2. Sam runs the torch along rack 3 and stops at one of its supports. | 13:50，2 号货舱。Sam 用手电筒沿着 3 号货架照过去，停在其中一个支架上。 |  | ▸ There. A six-millimetre gap. We’ve tightened what we can, bu… |  | 13:50 & 2 & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 80/42 |
| `mid_extra_slack_capt#1` · 🎙 voice NL-SAM-018 | mid_extra_slack_capt · mid_extra_slack_capt | Sam | There. A six-millimetre gap. We’ve tightened what we can, but it needs Marek’s tools. He’d have to take your place down here. | 就是这儿。6 毫米的间隙。我们能拧紧的都拧紧了，但得用 Marek 的工具——得让他下来替你。 |  | …uns the torch along rack 3 and stops at one of its supports. ▸ I wasn’t put on a main job today, Captain, but I’ve still go… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 125/47 |
| `mid_extra_slack_capt#2` | mid_extra_slack_capt · mid_extra_slack_capt | Marek | I wasn’t put on a main job today, Captain, but I’ve still got my regular rounds. | 船长，今天没给我安排主要工作，不过我的日常巡检还得做。 |  | …needs Marek’s tools. He’d have to take your place down here. ▸ If that support’s moving, though, it’s worth sorting before … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/27 |
| `mid_extra_slack_capt#3` | mid_extra_slack_capt · mid_extra_slack_capt | Marek | If that support’s moving, though, it’s worth sorting before rough water. Your call. | 不过要是那个支架在动，最好在遇上大浪之前处理好。你来定。 |  | …in job today, Captain, but I’ve still got my regular rounds. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 83/28 |

## mid_hold2_ok

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_hold2_ok#0` | mid_hold2_ok · mid_hold2_ok | Narration / 旁白 | Sam leans in at the wheelhouse door. | Sam 从驾驶台门口探身进来。 |  | ▸ The supports in Hold 2 are holding. I checked the mounting p… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 36/15 |
| `mid_hold2_ok#1` | mid_hold2_ok · mid_hold2_ok | Sam | The supports in Hold 2 are holding. I checked the mounting points, and nothing appears loose. | 2 号货舱的支架都很牢。我检查了每个固定点，看不出有松动。 |  | …Sam leans in at the wheelhouse door. ▸ That doesn’t tell us exactly what Jonas heard last night.… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 93/29 |
| `mid_hold2_ok#2` | mid_hold2_ok · mid_hold2_ok | Sam | That doesn’t tell us exactly what Jonas heard last night. | 不过这还是说明不了 Jonas 昨晚到底听到了什么。 |  | …g. I checked the mounting points, and nothing appears loose. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 57/26 |

## mid_hold2_ok_capt

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_hold2_ok_capt#0` | mid_hold2_ok_capt · mid_hold2_ok_capt | Narration / 旁白 | 12:30, Hold 2. You hold the torch while Sam goes over every support on rack 3. | 12:30，2 号货舱。你拿着手电筒，Sam 把 3 号货架的每个支架都检查了一遍。 |  | ▸ Nothing loose. The supports are holding at every mounting po… |  | 12:30 & 2 & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 78/42 |
| `mid_hold2_ok_capt#1` | mid_hold2_ok_capt · mid_hold2_ok_capt | Sam | Nothing loose. The supports are holding at every mounting point. | 没有松动。每个固定点上的支架都很牢。 |  | … hold the torch while Sam goes over every support on rack 3. ▸ That doesn’t tell us exactly what Jonas heard last night.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 64/18 |
| `mid_hold2_ok_capt#2` | mid_hold2_ok_capt · mid_hold2_ok_capt | Sam | That doesn’t tell us exactly what Jonas heard last night. | 不过这还是说明不了 Jonas 昨晚到底听到了什么。 |  | …ing loose. The supports are holding at every mounting point. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 57/26 |

## mid_h2_team_slack

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_h2_team_slack#0` | mid_h2_team_slack · mid_h2_team_slack | Narration / 旁白 | Sam and Marek come up from the foredeck. Marek still has his tool bag. | Sam 和 Marek 从前甲板上来，Marek 还提着工具包。 |  | ▸ We found a six-millimetre gap in one of the cargo supports. … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 70/32 |
| `mid_h2_team_slack#1` | mid_h2_team_slack · mid_h2_team_slack | Sam | We found a six-millimetre gap in one of the cargo supports. It was shifting from side to side as the ship rolled. | 我们发现一个货物支架有 6 毫米的间隙。船一摇晃，它就左右挪动。 |  | …rek come up from the foredeck. Marek still has his tool bag. ▸ Two slack straps and a loose deck fitting. I bolted the fitt… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/32 |
| `mid_h2_team_slack#2` | mid_h2_team_slack · mid_h2_team_slack | Marek | Two slack straps and a loose deck fitting. I bolted the fitting down, we tightened the straps and added a lashing. | 两条绑带松了，一个甲板固定件也松了。我把固定件重新拧紧，我们又拧紧了绑带，还加了一道绑扎。 |  | …ports. It was shifting from side to side as the ship rolled. ▸ It’s secure for now, and the instruments look undamaged.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 114/45 |
| `mid_h2_team_slack#3` | mid_h2_team_slack · mid_h2_team_slack | Sam | It’s secure for now, and the instruments look undamaged. | 暂时固定住了，仪器看起来也没受损。 |  | …e fitting down, we tightened the straps and added a lashing. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 56/17 |

## mid_h2_team_ok

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_h2_team_ok#0` | mid_h2_team_ok · mid_h2_team_ok | Narration / 旁白 | Sam and Marek come up from the foredeck. Marek still has his tool bag. | Sam 和 Marek 从前甲板上来，Marek 还提着工具包。 |  | ▸ The supports in Hold 2 are holding. We checked every mountin… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 70/32 |
| `mid_h2_team_ok#1` | mid_h2_team_ok · mid_h2_team_ok | Sam | The supports in Hold 2 are holding. We checked every mounting point, and nothing appears loose. | 2 号货舱的支架都很牢。我们检查了每个固定点，看不出有松动。 |  | …rek come up from the foredeck. Marek still has his tool bag. ▸ Deck fittings are tight too.… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 95/30 |
| `mid_h2_team_ok#2` | mid_h2_team_ok · mid_h2_team_ok | Marek | Deck fittings are tight too. | 甲板固定件也都是紧的。 |  | … We checked every mounting point, and nothing appears loose. ▸ So that doesn’t tell us what Jonas heard last night.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 28/11 |
| `mid_h2_team_ok#3` | mid_h2_team_ok · mid_h2_team_ok | Sam | So that doesn’t tell us what Jonas heard last night. | 所以这还是说明不了 Jonas 昨晚听到了什么。 |  | …Deck fittings are tight too. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 52/24 |

## mid_h2_marek_slack

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_h2_marek_slack#0` | mid_h2_marek_slack · mid_h2_marek_slack | Narration / 旁白 | Marek comes up, wiping his hands. | Marek 一边擦手一边走上来。 |  | ▸ Rack three in Hold 2. Two straps slack, and the deck fitting… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/16 |
| `mid_h2_marek_slack#1` | mid_h2_marek_slack · mid_h2_marek_slack | Marek | Rack three in Hold 2. Two straps slack, and the deck fitting under one support had worked loose. About six millimetres of side-to-side movement. | 2 号货舱，3 号货架。两条绑带松了，一个支架下面的甲板固定件也松了，左右能晃大约 6 毫米。 |  | …Marek comes up, wiping his hands. ▸ Fitting’s bolted down and the straps are tight. I didn’t ope… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 144/47 |
| `mid_h2_marek_slack#2` | mid_h2_marek_slack · mid_h2_marek_slack | Marek | Fitting’s bolted down and the straps are tight. I didn’t open the instrument crates. That’s Sam’s call. | 固定件已经拧紧，绑带也紧了。仪器箱我没打开，那得 Sam 来决定。 |  | …orked loose. About six millimetres of side-to-side movement. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 103/33 |

## mid_h2_marek_ok

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_h2_marek_ok#0` | mid_h2_marek_ok · mid_h2_marek_ok | Narration / 旁白 | Marek comes up, wiping his hands. | Marek 一边擦手一边走上来。 |  | ▸ Rack three’s fittings and straps are tight. Nothing’s moving… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/16 |
| `mid_h2_marek_ok#1` | mid_h2_marek_ok · mid_h2_marek_ok | Marek | Rack three’s fittings and straps are tight. Nothing’s moving. | 3 号货架的固定件和绑带都是紧的，没有东西在动。 |  | …Marek comes up, wiping his hands. ▸ I didn’t open the instrument crates. That’s Sam’s call.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 61/24 |
| `mid_h2_marek_ok#2` | mid_h2_marek_ok · mid_h2_marek_ok | Marek | I didn’t open the instrument crates. That’s Sam’s call. | 仪器箱我没打开，那得 Sam 来决定。 |  | …ack three’s fittings and straps are tight. Nothing’s moving. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 55/19 |

## mid_marek_cost

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mid_marek_cost#0` · 🎙 voice NL-MAREK-013 | mid_marek_cost · mid_marek_cost | Marek | I’ve cleaned the filter, but I haven’t checked the cooling flow yet. If you take me off this now, the engine work stays half-done. | 滤网我已经清好了，但冷却水流量还没查。现在把我叫走，主机的活儿就只做了一半。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 130/38 |

## rev_moved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_moved#0` | rev_moved · rev_moved | Captain / 船长 (zh: 船长) | Leave the engine work there, Marek. Sam needs your help securing the cargo. | 主机的活儿先放一放，Marek。Sam 需要你帮忙固定货物。 |  | ▸ Understood. But remember what’s still unfinished if we take … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 75/30 |
| `rev_moved#1` | rev_moved · rev_moved | Marek | Understood. But remember what’s still unfinished if we take the inner route. | 明白。不过要是走内侧水道，别忘了还有活儿没做完。 |  | …e work there, Marek. Sam needs your help securing the cargo. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 76/24 |

## rev_moved_capt

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_moved_capt#0` | rev_moved_capt · rev_moved_capt | Captain / 船长 (zh: 船长) | Leave the engine work there, Marek. Sam needs your help securing the cargo. | 主机的活儿先放一放，Marek。Sam 需要你帮忙固定货物。 |  | ▸ Understood. But remember what’s still unfinished if we take … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 75/30 |
| `rev_moved_capt#1` | rev_moved_capt · rev_moved_capt | Marek | Understood. But remember what’s still unfinished if we take the inner route. | 明白。不过要是走内侧水道，别忘了还有活儿没做完。 |  | …e work there, Marek. Sam needs your help securing the cargo. ▸ You hand your place in Hold 2 to Marek and go back to routin… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 76/24 |
| `rev_moved_capt#2` | rev_moved_capt · rev_moved_capt | Narration / 旁白 | You hand your place in Hold 2 to Marek and go back to routine bridge duties. | 你把 2 号货舱的位置交给 Marek，回到驾驶台做日常值班。 |  | …remember what’s still unfinished if we take the inner route. ▸  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 76/31 |

## rev_kept

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_kept#0` | rev_kept · rev_kept | Captain / 船长 (zh: 船长) | Finish the engine work, Marek. Sam, keep monitoring the cargo support. | 把主机的活儿做完，Marek。Sam，继续盯着那个货物支架。 |  | ▸ I’ll keep an eye on it. But the support will remain unsecure… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 70/30 |
| `rev_kept#1` | rev_kept · rev_kept | Sam | I’ll keep an eye on it. But the support will remain unsecured. | 我会盯着的。但那个支架还是没有固定好。 |  | … engine work, Marek. Sam, keep monitoring the cargo support. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 62/19 |

## rev_extra_accept

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_extra_accept#0` | rev_extra_accept · rev_extra_accept | Captain / 船长 (zh: 船长) | Marek, I need you in Hold 2 this afternoon. That support needs securing. | Marek，今天下午你去 2 号货舱。那个支架还需要加固。 |  | ▸ All right. It pushes my routine work later, and the engine i… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 72/29 |
| `rev_extra_accept#1` | rev_extra_accept · rev_extra_accept | Marek | All right. It pushes my routine work later, and the engine intake will still be waiting. | 行。不过日常巡检得往后延，海水进水口那边也还悬着。 |  | …d you in Hold 2 this afternoon. That support needs securing. ▸ I’ll head back down with you.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 88/25 |
| `rev_extra_accept#2` | rev_extra_accept · rev_extra_accept | Sam | I’ll head back down with you. | 我跟你一起下去。 |  | …ine work later, and the engine intake will still be waiting. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/8 |

## rev_extra_accept_capt

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_extra_accept_capt#0` | rev_extra_accept_capt · rev_extra_accept_capt | Captain / 船长 (zh: 船长) | Marek, I need you in Hold 2 this afternoon. That support needs securing. | Marek，今天下午你去 2 号货舱。那个支架还需要加固。 |  | ▸ All right. It pushes my routine work later, and the engine i… |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 72/29 |
| `rev_extra_accept_capt#1` | rev_extra_accept_capt · rev_extra_accept_capt | Marek | All right. It pushes my routine work later, and the engine intake will still be waiting. | 行。不过日常巡检得往后延，海水进水口那边也还悬着。 |  | …d you in Hold 2 this afternoon. That support needs securing. ▸ You hand your place in Hold 2 to Marek and go back to routin… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 88/25 |
| `rev_extra_accept_capt#2` | rev_extra_accept_capt · rev_extra_accept_capt | Narration / 旁白 | You hand your place in Hold 2 to Marek and go back to routine bridge duties. | 你把 2 号货舱的位置交给 Marek，回到驾驶台做日常值班。 |  | …ine work later, and the engine intake will still be waiting. ▸  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 76/31 |

## rev_extra_decline

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rev_extra_decline#0` | rev_extra_decline · rev_extra_decline | Captain / 船长 (zh: 船长) | Leave it for now, Marek. We’ll make the route decision knowing it’s not fully secured. | 先放着吧，Marek。选航线的时候，我会把这事算进去。 |  | ▸ Understood. Just don’t count it as fixed.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 86/27 |
| `rev_extra_decline#1` | rev_extra_decline · rev_extra_decline | Marek | Understood. Just don’t count it as fixed. | 明白。只是别把它当成已经修好了。 |  | …e’ll make the route decision knowing it’s not fully secured. ▸ I’ll keep an eye on it this afternoon.… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 41/16 |
| `rev_extra_decline#2` | rev_extra_decline · rev_extra_decline | Sam | I’ll keep an eye on it this afternoon. | 今天下午我会盯着它。 |  | …Understood. Just don’t count it as fixed. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 38/10 |

## end_extra_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `end_extra_done#0` | end_extra_done · end_extra_done | Narration / 旁白 | Marek comes up the stairs with Sam. | Marek 和 Sam 一起从楼梯走上来。 |  | ▸ Straps tightened, deck fitting bolted down, an extra lashing… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/21 |
| `end_extra_done#1` | end_extra_done · end_extra_done | Marek | Straps tightened, deck fitting bolted down, an extra lashing on the support. The seawater intake is as it was this morning. | 绑带拧紧了，甲板固定件也紧固好了，支架上还加了一道绑扎。海水进水口还是早上的样子。 |  | …Marek comes up the stairs with Sam. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 123/41 |

## end_extra_declined

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `end_extra_declined#0` | end_extra_declined · end_extra_declined | Sam | We found movement in the support this afternoon. I tightened what I could, but it hasn’t been properly reinforced. | 今天下午我们发现那个支架在动。我能拧紧的都拧紧了，但它还没有真正加固。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 114/35 |

## end_sc_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `end_sc_done#0` | end_sc_done · end_sc_done | Narration / 旁白 | Marek comes up the stairs. | Marek 从楼梯走上来。 |  | ▸ The filter’s clean and the cooling flow’s been checked. The … |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/13 |
| `end_sc_done#1` | end_sc_done · end_sc_done | Marek | The filter’s clean and the cooling flow’s been checked. The engine work is done. | 滤网清好了，冷却水流量也查过了。主机的活儿做完了。 |  | …Marek comes up the stairs. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/25 |

## end_sc_interrupted

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `end_sc_interrupted#0` | end_sc_interrupted · end_sc_interrupted | Narration / 旁白 | Marek comes up the stairs. | Marek 从楼梯走上来。 |  | ▸ The filter’s clean, but the cooling flow still needs checkin… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/13 |
| `end_sc_interrupted#1` | end_sc_interrupted · end_sc_interrupted | Marek | The filter’s clean, but the cooling flow still needs checking. The engine work isn’t finished. | 滤网清好了，但冷却水流量还没查。主机的活儿没做完。 |  | …Marek comes up the stairs. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 94/25 |

## end_sc_none

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `end_sc_none#0` | end_sc_none · end_sc_none | Narration / 旁白 | Marek comes up the stairs. | Marek 从楼梯走上来。 |  | ▸ Nobody’s worked on the seawater intake today. The filter and… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/13 |
| `end_sc_none#1` | end_sc_none · end_sc_none | Marek | Nobody’s worked on the seawater intake today. The filter and the cooling flow are as they were this morning. | 今天没人碰过海水进水口。滤网和冷却水流量都还是早上的样子。 |  | …Marek comes up the stairs. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 108/29 |

## wx_full

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_full#0` | wx_full · wx_full | Claire | We’ve got our own pressure log and my call with the Northern Star, Captain. I’ve laid it all out on the chart table. | 我们有自己的气压记录，还有我跟 Northern Star 号的那通电话，船长。我都摊在海图桌上了。 | card:EV_RADIO_CLAIRE | ▸ We’ve got our own pressure log and your call with the Northe… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 116/50 |
| `wx_full#1` | wx_full · wx_full | Claire | We’ve got our own pressure log and your call with the Northern Star, Captain. I’ve laid it all out on the chart table. | 我们有自己的气压记录，还有你跟 Northern Star 号的那通电话，船长。我都摊在海图桌上了。 | card:EV_RADIO_CAPTAIN | …hern Star, Captain. I’ve laid it all out on the chart table. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 118/50 |

## wx_log_coast

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_log_coast#0` | wx_log_coast · wx_log_coast | Claire | Our own pressure log, and the coast station broadcast Sam copied down. It’s all on the chart table. | 我们自己的气压记录，还有 Sam 抄下来的岸台广播。都在海图桌上。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 99/33 |

## wx_log_only

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_log_only#0` | wx_log_only · wx_log_only | Claire | Only our own pressure log today. Nobody out there was heard. Have a look. | 今天只有我们自己的气压记录，外面没联系上任何人。你看看。 | !card:EV_WX_SAM | ▸ Only Sam’s pressure log today, and nobody out there was hear… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 73/28 |
| `wx_log_only#1` | wx_log_only · wx_log_only | Claire | Only Sam’s pressure log today, and nobody out there was heard. Have a look. | 今天只有 Sam 记的气压，外面也没联系上任何人。你看看。 | card:EV_WX_SAM | …pressure log today. Nobody out there was heard. Have a look. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 75/29 |

## wx_ns_only

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_ns_only#0` | wx_ns_only · wx_ns_only | Claire | No pressure log of our own today, Captain. Just my call with the Northern Star. Here it is. | 今天我们自己没记气压，船长。只有我跟 Northern Star 号的那通电话，都在这儿。 | card:EV_RADIO_CLAIRE | ▸ No pressure log of our own today, Captain. Just your call wi… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 91/45 |
| `wx_ns_only#1` | wx_ns_only · wx_ns_only | Claire | No pressure log of our own today, Captain. Just your call with the Northern Star. Here it is. | 今天我们自己没记气压，船长。只有你跟 Northern Star 号的那通电话，都在这儿。 | card:EV_RADIO_CAPTAIN | …y, Captain. Just my call with the Northern Star. Here it is. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 93/45 |

## wx_coast_only

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_coast_only#0` | wx_coast_only · wx_coast_only | Claire | No pressure log today, and Sam couldn’t raise any ships. Just the coast station broadcast he copied down. | 今天没记气压，Sam 也没联系上任何船。只有他抄下来的岸台广播。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 105/32 |

## wx_none

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `wx_none#0` | wx_none · wx_none | Claire | We’re still working with old weather reports, Captain. Nothing new was logged or heard today. | 我们用的还是过时的天气报告，船长。今天没有记录到、也没有听到新的情况。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 93/35 |

## route_base

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_base#0` · 🎙 voice NL-CLAIRE-021 | route_base · route_base | Claire | Point Meridian, Captain. Time to choose. | 到 Meridian 岬了，船长。该做决定了。 |  | ▸ Outer Pelagic is faster. It gives us more time before the de… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/23 |
| `route_base#1` · 🎙 voice NL-CLAIRE-022 | route_base · route_base | Claire | Outer Pelagic is faster. It gives us more time before the delivery deadline, but the open sea could get rough. | Outer Pelagic 外海航线更快，能多留点时间余量，但外海风浪可能更大。 |  | …Point Meridian, Captain. Time to choose. ▸ Sherrard Sound has calmer water, but fog could slow us down,… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 110/40 |
| `route_base#2` · 🎙 voice NL-MAREK-017 | route_base · route_base | Marek | Sherrard Sound has calmer water, but fog could slow us down, and the muddy water could put more strain on the engine. | Sherrard 海峡水面更平静，但雾可能拖慢我们，浑浊的水也会让主机更吃力。 |  | …ore the delivery deadline, but the open sea could get rough. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 117/39 |

## route_cargo_unsecured

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_unsecured#0` | route_cargo_unsecured · route_cargo_unsecured | Sam | We found a loose cargo support, and it still hasn’t been fully secured. Rough seas could make that worse. | 我们发现一个货物支架松了，到现在还没完全固定好。海浪大的话，情况可能更糟。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 105/37 |

## route_cargo_resecured

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_resecured#0` | route_cargo_resecured · route_cargo_resecured | Sam | The support’s been secured. That should reduce the risk, but heavy waves could still damage the equipment. | 支架已经固定好了。这能降低风险，但大浪还是可能损坏设备。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 106/28 |

## route_cargo_resecured_marek

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_resecured_marek#0` | route_cargo_resecured_marek · route_cargo_resecured_marek | Sam | Marek’s secured the support. That should reduce the risk, though I haven’t looked at the instruments themselves. | Marek 把支架固定好了。这能降低风险，不过仪器本身我还没看过。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 112/33 |

## route_cargo_ok

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_ok#0` | route_cargo_ok · route_cargo_ok | Sam | The supports checked out. That helps, though rough seas are still hard on sensitive equipment. | 支架检查过了，没问题。这样稳妥不少，但大浪对精密仪器还是很伤。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 94/31 |

## route_cargo_ok_marek

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_ok_marek#0` | route_cargo_ok_marek · route_cargo_ok_marek | Sam | Marek says the supports are tight. That helps, though I haven’t looked at the instruments, and rough seas are hard on them. | Marek 说支架都是紧的。这样稳妥不少，不过仪器我还没看过，大浪对它们来说也很伤。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 123/42 |

## route_cargo_unknown

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_cargo_unknown#0` | route_cargo_unknown · route_cargo_unknown | Sam | We still don’t know whether the supports are loose. That’s one more uncertainty if we head into open water. | 我们还是不知道支架有没有松。要是去开阔海面，这又多了一个不确定因素。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 107/34 |

## route_engine_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_engine_done#0` | route_engine_done · route_engine_done | Marek | The cooling system’s been checked. We’re better prepared for the inner route, though nothing’s guaranteed. | 冷却系统已经检查过了。走内侧水道我们准备得更充分，不过什么都不能打包票。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 106/36 |

## route_engine_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_engine_open#0` | route_engine_open · route_engine_open | Marek | The engine maintenance isn’t finished. Keep that in mind if you take the inner route. | 主机的维护还没做完。要是走内侧水道，记着这一点。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 85/24 |

## route_radio

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_radio#0` | route_radio · route_radio | Claire | Either way, the Northern Star will be on the radio at half past six tomorrow. | 不管走哪条，Northern Star 号明早六点半都会在电台上等我们。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 77/36 |

## route_go_outer

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_go_outer#0` | route_go_outer · route_go_outer | Captain / 船长 (zh: 船长) | All right. Bring her onto the new heading. | 好。按新航向转舵。 |  | ▸ The Cormorant turns away from the coast, toward the open sea… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 42/9 |
| `route_go_outer#1` | route_go_outer · route_go_outer | Narration / 旁白 | The Cormorant turns away from the coast, toward the open sea. | Cormorant 号转离海岸，驶向开阔的海面。 |  | …All right. Bring her onto the new heading. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 61/24 |

## route_go_inner

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `route_go_inner#0` | route_go_inner · route_go_inner | Captain / 船长 (zh: 船长) | All right. Bring her onto the new heading. | 好。按新航向转舵。 |  | ▸ The Cormorant turns in toward the land and the mouth of Sher… |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 42/9 |
| `route_go_inner#1` | route_go_inner · route_go_inner | Narration / 旁白 | The Cormorant turns in toward the land and the mouth of Sherrard Sound. | Cormorant 号转向陆地，驶向 Sherrard 海峡的入口。 |  | …All right. Bring her onto the new heading. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 71/34 |

## evening

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `evening#0` | evening · evening | Narration / 旁白 | 17:30. Half an hour to Point Meridian. The kettle is on again. | 17:30。离 Meridian 岬还有半小时。水壶又烧上了。 |  | ▸ Point Meridian at six, Captain. Whatever we know by then is … |  | 17:30 | content/day23.js · 223d04b | review status not recorded in the repository | 62/31 |
| `evening#1` | evening · evening | Claire | Point Meridian at six, Captain. Whatever we know by then is what we decide with. | 六点到 Meridian 岬，船长。到那时我们知道多少，就凭多少来决定。 |  | …:30. Half an hour to Point Meridian. The kettle is on again. ▸  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/36 |

## d22_wheelhouse

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d22_wheelhouse.day` | d22_wheelhouse · d22_wheelhouse |  | Day 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_wheelhouse.place` | d22_wheelhouse · d22_wheelhouse |  | Wheelhouse | 驾驶台 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d22_wheelhouse.time` | d22_wheelhouse · d22_wheelhouse |  | Morning | 早晨 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 7/2 · short UI |
| `scenes.d22_wheelhouse.hotspots.peach_label` | d22_wheelhouse · d22_wheelhouse |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 15/6 · short UI |
| `scenes.d22_wheelhouse.hotspots.logbook` | d22_wheelhouse · d22_wheelhouse |  | Captain’s Journal | 船长手记 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 17/4 · short UI |
| `scenes.d22_wheelhouse.title.kicker` | d22_wheelhouse · d22_wheelhouse |  | July 1998. Northern Waters. | 1998 年 7 月，北方海域。 |  |  |  | 1998 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 27/16 · short UI |
| `scenes.d22_wheelhouse.title.text` | d22_wheelhouse · d22_wheelhouse |  | DAY 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_wheelhouse.title.sub` | d22_wheelhouse · d22_wheelhouse |  | M/S Cormorant | Cormorant 号 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 13/11 · short UI |

## d22_logbook

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d22_logbook.day` | d22_logbook · d22_logbook |  | Day 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_logbook.place` | d22_logbook · d22_logbook |  | Captain’s Logbook | 船长日志 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 17/4 · short UI |
| `scenes.d22_logbook.hotspots.humidity_strip` | d22_logbook · d22_logbook |  | Pink strip · look back at Day 11 | 粉红色湿度测试纸 · 回忆第 11 天 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 32/19 · short UI |
| `scenes.d22_logbook.back` | d22_logbook · d22_logbook |  | Close the log | 合上日志 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 13/4 · short UI |

## d11_hold

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d11_hold.day` | d11_hold · d11_hold |  | Day 11 | 第 11 天 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d11_hold.place` | d11_hold · d11_hold |  | Forward Hold | 前部货舱 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 12/4 · short UI |
| `scenes.d11_hold.time` | d11_hold · d11_hold |  | Morning | 上午 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 7/2 · short UI |
| `scenes.d11_hold.title.kicker` | d11_hold · d11_hold |  | Earlier in the voyage | 航程早些时候 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 21/6 · short UI |
| `scenes.d11_hold.title.text` | d11_hold · d11_hold |  | DAY 11 | 第 11 天 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d11_hold.title.sub` | d11_hold · d11_hold |  | Forward hold | 前部货舱 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 12/4 · short UI |

## d11_cove

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d11_cove.day` | d11_cove · d11_cove |  | Day 11 | 第 11 天 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d11_cove.place` | d11_cove · d11_cove |  | Terskel Cove, at anchor | Terskel 海湾，抛锚中 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 23/14 · short UI |
| `scenes.d11_cove.title.text` | d11_cove · d11_cove |  | TERSKEL COVE | Terskel 海湾 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 12/10 · short UI |
| `scenes.d11_cove.title.sub` | d11_cove · d11_cove |  | Day 11 · At anchor | 第 11 天 · 抛锚 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 18/11 · short UI |

## d22_wheelhouse_return

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d22_wheelhouse_return.day` | d22_wheelhouse_return · d22_wheelhouse_return |  | Day 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_wheelhouse_return.place` | d22_wheelhouse_return · d22_wheelhouse_return |  | Wheelhouse | 驾驶台 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d22_wheelhouse_return.time` | d22_wheelhouse_return · d22_wheelhouse_return |  | Morning | 早晨 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 7/2 · short UI |
| `scenes.d22_wheelhouse_return.hotspots.peach_label` | d22_wheelhouse_return · d22_wheelhouse_return |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 15/6 · short UI |
| `scenes.d22_wheelhouse_return.hotspots.sam_checks` | d22_wheelhouse_return · d22_wheelhouse_return |  | Sam’s clipboard · Crate 04 checks | Sam 的检查记录板 · 4 号货箱 |  |  |  | 04 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 33/18 · short UI |
| `scenes.d22_wheelhouse_return.hotspots.wheelhouse_door` | d22_wheelhouse_return · d22_wheelhouse_return |  | Wheelhouse door · step outside | 驾驶台的门 · 走到甲板上 | talk_done |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 30/13 · short UI |
| `scenes.d22_wheelhouse_return.title.text` | d22_wheelhouse_return · d22_wheelhouse_return |  | BACK TO DAY 22 | 回到第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 14/8 · short UI |
| `scenes.d22_wheelhouse_return.title.sub` | d22_wheelhouse_return · d22_wheelhouse_return |  | Wheelhouse | 驾驶台 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 10/3 · short UI |

## d22_deck

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d22_deck.day` | d22_deck · d22_deck |  | Day 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_deck.place` | d22_deck · d22_deck |  | Outside the wheelhouse | 驾驶台外 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 22/4 · short UI |
| `scenes.d22_deck.time` | d22_deck · d22_deck |  | Morning | 早晨 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 7/2 · short UI |

## d22_watch

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d22_watch.day` | d22_watch · d22_watch |  | Day 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_watch.place` | d22_watch · d22_watch |  | Wheelhouse | 驾驶台 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d22_watch.time` | d22_watch · d22_watch |  | 21:00 ST | 船时 21:00 |  |  |  | 21:00 ST | content/prologue.js · f6e8a03 | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d22_watch.title.kicker` | d22_watch · d22_watch |  | That evening | 当天晚上 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 12/4 · short UI |
| `scenes.d22_watch.title.text` | d22_watch · d22_watch |  | DAY 22 | 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d22_watch.title.sub` | d22_watch · d22_watch |  | 21:00 ST · Watch change | 船时 21:00 · 交班 |  |  |  | 21:00 ST | content/prologue.js · f6e8a03 | review status not recorded in the repository | 23/13 · short UI |

## d23_brief

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_brief.day` | d23_brief · d23_brief |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_brief.place` | d23_brief · d23_brief |  | Wheelhouse | 驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d23_brief.time` | d23_brief · d23_brief |  | 08:00 ST | 船时 08:00 |  |  |  | 08:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_brief.title.kicker` | d23_brief · d23_brief |  | M/S Cormorant · five days to Northlight | Cormorant 号 · 距离 Northlight 还有五天 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/32 · short UI |
| `scenes.d23_brief.title.text` | d23_brief · d23_brief |  | DAY 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_brief.title.sub` | d23_brief · d23_brief |  | 08:00 ST · Morning briefing | 船时 08:00 · 晨间简报 |  |  |  | 08:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 27/15 · short UI |

## d23_bridge

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_bridge.day` | d23_bridge · d23_bridge |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_bridge.place` | d23_bridge · d23_bridge |  | Wheelhouse | 驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d23_bridge.time` | d23_bridge · d23_bridge |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_bridge.hotspots.chart_table` | d23_bridge · d23_bridge |  | Captain’s Journal · today’s work | 船长手记 · 今天的工作 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 32/12 · short UI |
| `scenes.d23_bridge.hotspots.desk_chart` | d23_bridge · d23_bridge |  | Chart · open the Map | 海图 · 打开航海图 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/10 · short UI |
| `scenes.d23_bridge.hotspots.night_log` | d23_bridge · d23_bridge |  | Night Watch Log · Jonas | 夜班值班日志 · Jonas |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/14 · short UI |
| `scenes.d23_bridge.hotspots.claire_talk` | d23_bridge · d23_bridge |  | Claire | Claire |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_bridge.hotspots.weather_fax` | d23_bridge · d23_bridge |  | Weather fax | 气象传真 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/4 · short UI |
| `scenes.d23_bridge.hotspots.peach_label` | d23_bridge · d23_bridge |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 · short UI |
| `scenes.d23_bridge.hotspots.door_deck` | d23_bridge · d23_bridge |  | Door · out to the foredeck | 舱门 · 去前甲板 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 · short UI |
| `scenes.d23_bridge.hotspots.stairs_mess` | d23_bridge · d23_bridge |  | Stairs · down to the mess | 楼梯 · 下到餐厅 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/9 · short UI |
| `scenes.d23_bridge.title.text` | d23_bridge · d23_bridge |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_bridge.title.sub` | d23_bridge · d23_bridge |  | A little time before nine | 九点前还有一点时间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/9 · short UI |

## d23_mess

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_mess.day` | d23_mess · d23_mess |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_mess.place` | d23_mess · d23_mess |  | Mess | 餐厅 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 4/2 · short UI |
| `scenes.d23_mess.time` | d23_mess · d23_mess |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_mess.hotspots.mess_door_wheelhouse` | d23_mess · d23_mess |  | Door · back to the wheelhouse | 舱门 · 返回驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/10 · short UI |
| `scenes.d23_mess.hotspots.mess_coffee_corner` | d23_mess · d23_mess |  | Coffee corner · pour a drink | 茶水角 · 倒一杯 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 28/9 · short UI |
| `scenes.d23_mess.hotspots.marek_talk` | d23_mess · d23_mess |  | Marek | Marek |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 5/5 · short UI |
| `scenes.d23_mess.hotspots.mess_thermos` | d23_mess · d23_mess |  | Marek’s thermos | Marek 的保温壶 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/10 · short UI |
| `scenes.d23_mess.back` | d23_mess · d23_mess |  | Back up to the wheelhouse | 回到驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/5 · short UI |

## d23_deck

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_deck.day` | d23_deck · d23_deck |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_deck.place` | d23_deck · d23_deck |  | Foredeck | 前甲板 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/3 · short UI |
| `scenes.d23_deck.time` | d23_deck · d23_deck |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_deck.hotspots.horizon` | d23_deck · d23_deck |  | Look out at the horizon | 眺望海平线 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/5 · short UI |
| `scenes.d23_deck.hotspots.hold2_hatch` | d23_deck · d23_deck |  | Hold 2 hatch · inspection record | 2 号货舱舱口 · 检查记录 |  |  |  | 2 h | content/day23.js · 223d04b | review status not recorded in the repository | 32/14 · short UI |
| `scenes.d23_deck.hotspots.hold2_below` | d23_deck · d23_deck |  | Go below to Hold 2 | 下到 2 号货舱 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 18/8 · short UI |
| `scenes.d23_deck.hotspots.sam_talk` | d23_deck · d23_deck |  | Sam | Sam |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 3/3 · short UI |
| `scenes.d23_deck.back` | d23_deck · d23_deck |  | Back to the wheelhouse | 返回驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/5 · short UI |

## d23_hold2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_hold2.day` | d23_hold2 · d23_hold2 |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_hold2.place` | d23_hold2 · d23_hold2 |  | Hold 2 · Below Deck | 2 号货舱 · 甲板下层 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 19/12 · short UI |
| `scenes.d23_hold2.time` | d23_hold2 · d23_hold2 |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_hold2.hotspots.h2_racks` | d23_hold2 · d23_hold2 |  | Cargo racks | 货架 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/2 · short UI |
| `scenes.d23_hold2.hotspots.h2_supports` | d23_hold2 · d23_hold2 |  | Support frames | 支撑架 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/3 · short UI |
| `scenes.d23_hold2.hotspots.h2_record` | d23_hold2 · d23_hold2 |  | Hold 2 inspection record · read again | 2 号货舱检查记录 · 再看一遍 | card:EV_HOLD2_TAG |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 37/16 · short UI |
| `scenes.d23_hold2.hotspots.h2_pouch` | d23_hold2 · d23_hold2 |  | Document pouch | 文件袋 | !card:EV_HOLD2_TAG |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/3 · short UI |
| `scenes.d23_hold2.hotspots.h2_ladder` | d23_hold2 · d23_hold2 |  | Ladder · back up to the foredeck | 梯子 · 回到前甲板 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 32/10 · short UI |
| `scenes.d23_hold2.back` | d23_hold2 · d23_hold2 |  | Back up to the foredeck | 回到前甲板 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/5 · short UI |

## d23_chart

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_chart.day` | d23_chart · d23_chart |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_chart.place` | d23_chart · d23_chart |  | Chart table | 海图桌 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/3 · short UI |
| `scenes.d23_chart.time` | d23_chart · d23_chart |  | 09:00 ST | 船时 09:00 |  |  |  | 09:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |

## d23_1400

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_1400.day` | d23_1400 · d23_1400 |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_1400.place` | d23_1400 · d23_1400 |  | Wheelhouse | 驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d23_1400.time` | d23_1400 · d23_1400 |  | 14:00 ST | 船时 14:00 |  |  |  | 14:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1400.title.text` | d23_1400 · d23_1400 |  | 14:00 ST | 船时 14:00 |  |  |  | 14:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1400.title.sub` | d23_1400 · d23_1400 |  | Report | 报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/2 · short UI |

## d23_1730

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_1730.day` | d23_1730 · d23_1730 |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_1730.place` | d23_1730 · d23_1730 |  | Wheelhouse | 驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d23_1730.time` | d23_1730 · d23_1730 |  | 17:30 ST | 船时 17:30 |  |  |  | 17:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1730.title.text` | d23_1730 · d23_1730 |  | 17:30 ST | 船时 17:30 |  |  |  | 17:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1730.title.sub` | d23_1730 · d23_1730 |  | Results | 结果 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 7/2 · short UI |
| `scenes.d23_1730.title_wx.text` | d23_1730 · d23_1730 |  | 17:45 ST | 船时 17:45 |  |  |  | 17:45 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1730.title_wx.sub` | d23_1730 · d23_1730 |  | The weather picture | 天气情况 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/4 · short UI |

## d23_1800

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d23_1800.day` | d23_1800 · d23_1800 |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 · short UI |
| `scenes.d23_1800.place` | d23_1800 · d23_1800 |  | Wheelhouse | 驾驶台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 · short UI |
| `scenes.d23_1800.time` | d23_1800 · d23_1800 |  | 18:00 ST | 船时 18:00 |  |  |  | 18:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1800.title.kicker` | d23_1800 · d23_1800 |  | 18:00 ST | 船时 18:00 |  |  |  | 18:00 ST | content/day23.js · 223d04b | review status not recorded in the repository | 8/8 · short UI |
| `scenes.d23_1800.title.text` | d23_1800 · d23_1800 |  | POINT MERIDIAN | MERIDIAN 岬 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/10 · short UI |
| `scenes.d23_1800.title.sub` | d23_1800 · d23_1800 |  | Choose the route | 选择航线 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/4 · short UI |

## EV_P_LOG_1130

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_P_LOG_1130.heading` | EV_P_LOG_1130 · EV_P_LOG_1130 |  | Captain’s Log · Day 11 | 船长日志 · 第 11 天 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 22/13 |
| `notes.EV_P_LOG_1130.text` | EV_P_LOG_1130 · EV_P_LOG_1130 |  | 11:30 — Altered course for Terskel Cove. Took a five-hour delay and extra fuel to secure the clinic cargo and seal the vent before open water. | 11:30 — 转向 Terskel 海湾。接受五小时延误和额外燃油，在进入开阔海域前加固医疗物资并封好通风口。 |  |  |  | 11:30 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 142/56 |

## EV_P_CRATE04

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_P_CRATE04.heading` | EV_P_CRATE04 · EV_P_CRATE04 |  | Forward hold · Sam’s strip, Marek’s check · Day 11, morning | 前部货舱 · Sam 的试纸，Marek 的检查 · 第 11 天上午 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 59/35 |

## EV_P_OPTIONS

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_P_OPTIONS.heading` | EV_P_OPTIONS · EV_P_OPTIONS |  | Chart table · crew discussion · Day 11 · 11:00 ST | 海图桌 · 船员讨论 · 第 11 天 · 船时 11:00 |  |  |  | 11 & 11:00 ST | content/prologue.js · f6e8a03 | review status not recorded in the repository | 49/30 |

## EV_P_CHECKS

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_P_CHECKS.heading` | EV_P_CHECKS · EV_P_CHECKS |  | Sam’s clipboard · entries from Day 11 to Day 22 · read Day 22, morning | Sam 的检查记录板 · 第 11 天至第 22 天的记录 · 第 22 天早晨查看 |  |  |  | 11 & 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 70/42 |
| `notes.EV_P_CHECKS.text` | EV_P_CHECKS · EV_P_CHECKS |  | Checked every four hours since Terskel Cove.<br>Day 11, at anchor: 48%. Day 16: 47%. Day 21: 46%.<br>Day 22, 06:00: 46%, still dry. | 从 Terskel 海湾开始，每四小时检查一次。<br>第 11 天锚泊后：48%。第 16 天：47%。第 21 天：46%。<br>第 22 天 06:00：46%，仍然干燥。 |  |  |  | 11 & 48% & 16 & 47% & 21 & 46% & 22 & 06:00 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 125/84 |

## MEM_P_TERSKEL

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.MEM_P_TERSKEL.heading` | MEM_P_TERSKEL · MEM_P_TERSKEL |  | Wheelhouse · the crew look back · Day 22, morning | 驾驶台 · 船员回头看 · 第 22 天早晨 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 49/22 |
| `notes.MEM_P_TERSKEL.text` | MEM_P_TERSKEL · MEM_P_TERSKEL |  | Marek still thinks they would have made the crossing; the sea was mild in the end. Sam remembers the strip already turning pink. Claire: there was some room in the schedule, and Northlight had no spare clinic supplies. | Marek 还是觉得当时能直接过去；后来海况确实挺温和。Sam 记得那张试纸当时已经开始变粉红。Claire：航期上还有一点余量，Northlight 也没有备用的医疗物资。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 218/87 |

## EV_BRIEFING

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_BRIEFING.heading` | EV_BRIEFING · EV_BRIEFING |  | Captain’s notes · 08:00 briefing | 船长笔记 · 08:00 简报 |  |  |  | 08:00 | content/day23.js · 223d04b | review status not recorded in the repository | 32/15 |
| `notes.EV_BRIEFING.text` | EV_BRIEFING · EV_BRIEFING |  | Day 23. Delivery at Northlight due Day 28.<br>18:00 Point Meridian: choose our route. Open sea (Outer Pelagic) or the inner channel (Sherrard Sound).<br>Outer route: faster, more exposed to heavy seas. Sherrard Sound: sheltered, but fog could slow us. Tomorrow’s conditions not known yet.<br>Weather: latest report out of date. Buoy 44-North not reporting since yesterday. Bad weather may be coming; where and when unknown.<br>Jonas: knocking forward, below deck, about 03:10 to 03:40. Source unknown.<br>Sam: wants Hold 2 checked. Sensitive instruments; supports last checked Day 16.<br>Marek: engine seawater filter (the sea-chest) overdue, cooling flow not checked. His job only. On the inner route, silt could clog the filter and strain the engine cooling.<br>Claire can try the radio for ships further out. Someone can log our own pressure readings on the bridge.<br>One primary job each today. | 第 23 天。Northlight 交货期限：第 28 天。<br>18:00 到 Meridian 岬：选择航线。外海（Outer Pelagic）或内侧水道（Sherrard 海峡）。<br>外海航线：更快，但更容易受大浪影响。Sherrard 海峡：相对避风，但起雾可能拖慢我们。明天的情况现在还说不准。<br>天气：最新的报告已经过时。44-North 号浮标从昨天起没有数据。可能要变天，具体在哪里、什么时候不清楚。<br>Jonas：前部、甲板下方有敲击声，约 03:10 至 03:40。来源不明。<br>Sam：想检查 2 号货舱。仪器精密；支架上次检查是第 16 天。<br>Marek：主机的海水滤网（海底门）早该清理，冷却水流量也没查。只能由他来做。走内侧水道时，泥沙可能堵住滤网，加重主机冷却的负担。<br>Claire 可以用电台联系更远处的船。驾驶台这边可以有人记下我们自己的气压读数。<br>今天每人一件主要工作。 |  |  |  | 23 & 28 & 18:00 & 44 & 03:10 & 03:40 & 2 & 16 | content/day23.js · 223d04b | review status not recorded in the repository | 875/398 |

## EV_NIGHT_LOG

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_NIGHT_LOG.heading` | EV_NIGHT_LOG · EV_NIGHT_LOG |  | Night log · Day 22–23 · Jonas | 夜班值班日志 · 第 22–23 天 · Jonas |  |  |  | 22 & 23 | content/day23.js · 223d04b | review status not recorded in the repository | 29/26 |
| `notes.EV_NIGHT_LOG.text` | EV_NIGHT_LOG · EV_NIGHT_LOG |  | 23:00  Wind NW 4. Sea slight. Barometer 1018. All lights burning.<br>01:30  One vessel far to port, heading south. No contact.<br>03:10  Long swell from NW, about 2 m. Knocking somewhere forward, below deck, only on the bigger rolls. Metal, I think. A dozen times, maybe more.<br>03:25  Went forward with the torch. Nothing loose on deck, hatches shut. Couldn’t tell where it came from.<br>03:40  Stopped. Swell easing.<br>05:00  Barometer 1016. Kettle on.  — J. | 23:00  西北风 4 级。轻浪。气压表 1018。航行灯正常。<br>01:30  左舷远处有一艘船，向南行驶。未联系。<br>03:10  西北长涌，约 2 米。前部甲板下方有敲击声，只在大幅横摇时出现。像是金属声。大概十几次，可能更多。<br>03:25  拿手电筒去前面看了。甲板上没有松动的东西，舱口都关着。分不清声音从哪里来。<br>03:40  停了。涌浪减弱。<br>05:00  气压表 1016。烧上水壶。  — J. |  |  |  | 23:00 & 4 & 1018 & 01:30 & 03:10 & 2 m & 03:25 & 03:40 & 05:00 & 1016 | content/day23.js · 223d04b | review status not recorded in the repository | 447/205 |

## EV_HOLD2_TAG

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_TAG.heading` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Hold 2 hatch · inspection record | 2 号货舱舱口 · 检查记录 |  |  |  | 2 h | content/day23.js · 223d04b | review status not recorded in the repository | 32/14 |
| `notes.EV_HOLD2_TAG.text` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | HOLD 2 — SCIENTIFIC INSTRUMENTS<br>INSPECTION RECORD<br>Day 16 · Supports, straps and tensioners checked. All tight. — Sam<br><br>In pencil underneath: rack 3 heavy — check tensioners weekly | 2 号货舱 — 科学仪器<br>检查记录<br>第 16 天 · 已检查支架、绑带和紧固器。全部紧固。 — Sam<br><br>下面用铅笔写着：3 号货架很重 — 每周检查紧固器 |  |  |  | 2 & 16 & 3 h | content/day23.js · 223d04b | review status not recorded in the repository | 178/78 |
| `notes.EV_HOLD2_TAG.card.kicker` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Hold 2 · Inspection Record | 2 号货舱 · 检查记录 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 |
| `notes.EV_HOLD2_TAG.card.source` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Day 16 · Sam | 第 16 天 · Sam |  |  |  | 16 | content/day23.js · 223d04b | review status not recorded in the repository | 12/12 |
| `notes.EV_HOLD2_TAG.card.foundLabel` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Found at the time | 当时的发现 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/5 |
| `notes.EV_HOLD2_TAG.card.finding` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | All fittings tight | 全部紧固 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 18/4 |
| `notes.EV_HOLD2_TAG.card.detail` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Sam checked the supports, straps and tensioners. No looseness was found. | Sam 检查了支架、绑带和紧固器，没有发现松动。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 72/24 |
| `notes.EV_HOLD2_TAG.card.pencilLabel` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Note in pencil | 铅笔备注 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/4 |
| `notes.EV_HOLD2_TAG.card.pencil` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Rack 3: heavy load. Check tensioners weekly. | 3 号货架：很重。每周检查紧固器。 |  |  |  | 3 | content/day23.js · 223d04b | review status not recorded in the repository | 44/17 |
| `notes.EV_HOLD2_TAG.card.artAlt` | EV_HOLD2_TAG · EV_HOLD2_TAG |  | Pencil drawing of the cargo-support frames in Hold 2: posts, cross-bracing and crates. | 2 号货舱货物支撑架的铅笔线稿：立柱、交叉斜撑和货箱。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 86/27 |

## EV_OLD_FAX

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_OLD_FAX.heading` | EV_OLD_FAX · EV_OLD_FAX |  | Weather fax · taped beside the radio | 气象传真 · 贴在电台旁边 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 36/13 |
| `notes.EV_OLD_FAX.text` | EV_OLD_FAX · EV_OLD_FAX |  | GALE WARNING<br>SEA AREA HALDOR SOUTH<br>ISSUED  DAY 20  0600Z<br>VALID UNTIL  DAY 21  1800Z<br>SOUTHWESTERLY GALE FORCE 8 EXPECTED LATER.<br>SEA STATE ROUGH, OCCASIONALLY VERY ROUGH.<br><br>(No receipt time on this copy.) | 大风警报<br>HALDOR 南部海区<br>发布时间  第 20 天 0600Z<br>有效期至  第 21 天 1800Z<br>预计稍后有 8 级西南大风。<br>海况：大浪，局部巨浪。<br><br>（这份传真上没有接收时间。） |  |  |  | 20 & 0600 & 21 & 1800 & 8 | content/day23.js · 223d04b | review status not recorded in the repository | 201/97 |
| `notes.EV_OLD_FAX.inspect.hint` | EV_OLD_FAX · EV_OLD_FAX |  | Tap or click a line on the fax to look closer. | 点一下传真上的某一行，可以看得更清楚。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 46/19 |
| `notes.EV_OLD_FAX.inspect.close` | EV_OLD_FAX · EV_OLD_FAX |  | Put the fax back | 把传真放回去 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/6 |
| `notes.EV_OLD_FAX.inspect.regions[area].label` | EV_OLD_FAX · EV_OLD_FAX |  | Sea area | 海区 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `notes.EV_OLD_FAX.inspect.regions[area].note` | EV_OLD_FAX · EV_OLD_FAX |  | The warning names one sea area: HALDOR SOUTH. Today’s plan from the briefing: Point Meridian at 18:00. | 这份警报只写了一个海区：HALDOR 南部海区。晨会上今天的计划：18:00 到达 Point Meridian。 |  |  |  | 18:00 | content/day23.js · 223d04b | review status not recorded in the repository | 102/57 |
| `notes.EV_OLD_FAX.inspect.regions[issued].label` | EV_OLD_FAX · EV_OLD_FAX |  | Issued | 发布时间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/4 |
| `notes.EV_OLD_FAX.inspect.regions[issued].note` | EV_OLD_FAX · EV_OLD_FAX |  | Issued on Day 20 at 0600Z (Z means UTC; the fax gives no ship time). Today is Day 23. | 第 20 天 0600Z 发布（Z 指协调世界时 UTC；传真上没有船时）。今天是第 23 天。 |  |  |  | 20 & 0600 & 23 | content/day23.js · 223d04b | review status not recorded in the repository | 85/48 |
| `notes.EV_OLD_FAX.inspect.regions[valid].label` | EV_OLD_FAX · EV_OLD_FAX |  | Valid until | 有效期 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/3 |
| `notes.EV_OLD_FAX.inspect.regions[valid].note` | EV_OLD_FAX · EV_OLD_FAX |  | Valid until Day 21 at 1800Z. Today is Day 23. | 有效期到第 21 天 1800Z。今天是第 23 天。 |  |  |  | 21 & 1800 & 23 | content/day23.js · 223d04b | review status not recorded in the repository | 45/27 |
| `notes.EV_OLD_FAX.inspect.regions[forecast].label` | EV_OLD_FAX · EV_OLD_FAX |  | Forecast and sea state | 预报与海况 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/5 |
| `notes.EV_OLD_FAX.inspect.regions[forecast].note` | EV_OLD_FAX · EV_OLD_FAX |  | A south-westerly gale, force 8, expected later; sea rough, occasionally very rough. This is the forecast for the sea area and the period printed above it. | 预计稍后有 8 级西南大风；海况大浪，局部巨浪。这是针对上面印的海区和时段的预报。 |  |  |  | 8 | content/day23.js · 223d04b | review status not recorded in the repository | 154/41 |
| `notes.EV_OLD_FAX.inspect.regions[receipt].label` | EV_OLD_FAX · EV_OLD_FAX |  | Receipt | 接收时间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 7/4 |
| `notes.EV_OLD_FAX.inspect.regions[receipt].note` | EV_OLD_FAX · EV_OLD_FAX |  | This copy does not say when it was received on board. | 这份传真没有写明是什么时候在船上收到的。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 53/20 |

## NOTE_PEACH

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.NOTE_PEACH.heading` | NOTE_PEACH · NOTE_PEACH |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 |
| `notes.NOTE_PEACH.text` | NOTE_PEACH · NOTE_PEACH |  | LOCKED UNTIL 62° NORTH. NO POKER DEBTS.<br>New, in pencil: CROSSED 62° N AT 20:00. CAN EMPTY BY 20:30. — M. | 到达北纬 62° 之前禁止开启。不得用于偿还扑克赌债。<br>新添的铅笔字：20:00 越过北纬 62°。20:30 罐头已空。 — M. |  |  |  | 62° & 20:00 & 20:30 | content/day23.js · 223d04b | review status not recorded in the repository | 104/66 |

## EV_WX_CLAIRE

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_WX_CLAIRE.heading` | EV_WX_CLAIRE · EV_WX_CLAIRE |  | Pressure log · Day 23 · Claire | 气压记录 · 第 23 天 · Claire |  |  |  | 23 | content/day23.js · 223d04b | PROVISIONAL (marked in the source file) | 30/22 |
| `notes.EV_WX_CLAIRE.text` | EV_WX_CLAIRE · EV_WX_CLAIRE |  | OBSERVED<br>09:00  pressure 1015.6 hPa · humidity 79%<br>11:00  1014.7 hPa · 83%<br>13:00  1013.8 hPa · 86%<br>Wind NW 4, freshening to 5 by 13:00.<br><br>ESTIMATED<br>Steady fall, a little under 1 hPa every two hours. The weather system is getting closer.<br><br>UNKNOWN<br>Where and when the worst weather arrives. Buoy 44-North is still silent. — C. | 观察到<br>09:00  气压 1015.6 百帕 · 湿度 79%<br>11:00  1014.7 百帕 · 83%<br>13:00  1013.8 百帕 · 86%<br>西北风 4 级，到 13:00 增强到 5 级。<br><br>估计<br>气压稳定下降，每两小时略少于 1 百帕。天气系统在靠近。<br><br>未知<br>最糟的天气会在哪里、什么时候到。44-North 号浮标仍然没有数据。 — C. |  |  |  | 09:00 & 1015.6 h & 79% & 11:00 & 1014.7 h & 83% & 13:00 & 1013.8 h & 86% & 4 & 5 & 1 h & 44 | content/day23.js · 223d04b | PROVISIONAL (marked in the source file) | 322/181 |

## EV_WX_CAPTAIN

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_WX_CAPTAIN.heading` | EV_WX_CAPTAIN · EV_WX_CAPTAIN |  | Pressure log · Day 23 · Captain | 气压记录 · 第 23 天 · 船长 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 31/18 |
| `notes.EV_WX_CAPTAIN.text` | EV_WX_CAPTAIN · EV_WX_CAPTAIN |  | OBSERVED<br>09:00  pressure 1015.6 hPa · humidity 79%<br>11:00  1014.7 hPa · 83%<br>13:00  1013.8 hPa · 86%<br>Wind NW 4 → 5.<br><br>UNKNOWN<br>Where and when the worst weather arrives. | 观察到<br>09:00  气压 1015.6 百帕 · 湿度 79%<br>11:00  1014.7 百帕 · 83%<br>13:00  1013.8 百帕 · 86%<br>西北风 4 → 5 级。<br><br>未知<br>最糟的天气会在哪里、什么时候到。 |  |  |  | 09:00 & 1015.6 h & 79% & 11:00 & 1014.7 h & 83% & 13:00 & 1013.8 h & 86% & 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 164/112 |

## EV_WX_SAM

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_WX_SAM.heading` | EV_WX_SAM · EV_WX_SAM |  | Pressure log · Day 23 · Sam | 气压记录 · 第 23 天 · Sam |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 27/19 |
| `notes.EV_WX_SAM.text` | EV_WX_SAM · EV_WX_SAM |  | OBSERVED<br>09:00  pressure 1015.6 hPa · humidity 79%<br>11:00  missed, sorry<br>11:40  1014.4 hPa · 84%<br>13:00  1013.8 hPa · 86%<br>Wind seems stronger? — S. | 观察到<br>09:00  气压 1015.6 百帕 · 湿度 79%<br>11:00  漏记了，抱歉<br>11:40  1014.4 百帕 · 84%<br>13:00  1013.8 百帕 · 86%<br>风好像变大了？ — S. |  |  |  | 09:00 & 1015.6 h & 79% & 11:00 & 11:40 & 1014.4 h & 84% & 13:00 & 1013.8 h & 86% | content/day23.js · 223d04b | review status not recorded in the repository | 145/105 |

## EV_RADIO_CLAIRE

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_RADIO_CLAIRE.heading` | EV_RADIO_CLAIRE · EV_RADIO_CLAIRE |  | Radio · 13:10 · F/V Northern Star · Claire | 电台 · 13:10 · 渔船 Northern Star 号 · Claire |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 42/40 |
| `notes.EV_RADIO_CLAIRE.text` | EV_RADIO_CLAIRE · EV_RADIO_CLAIRE |  | REPORTED BY THE NORTHERN STAR<br>About 60 miles north-west of us, hauling gear.<br>Swell from NW, 2 m now. Skipper expects 3 m offshore by tomorrow evening.<br>Their barometer down 4 hPa since dawn.<br><br>AGREED<br>Scheduled radio check-in tomorrow, 06:30 ST. — C. | Northern Star 号报告<br>在我们西北方约 60 海里处起网。<br>西北涌浪，目前 2 米。对方船长估计明天傍晚外海会到 3 米。<br>他们的气压表从黎明起降了 4 百帕。<br><br>约定<br>明天船时 06:30 电台联络。 — C. |  |  |  | 60 m & 2 m & 3 m & 4 h & 06:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 247/112 |

## EV_RADIO_CAPTAIN

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_RADIO_CAPTAIN.heading` | EV_RADIO_CAPTAIN · EV_RADIO_CAPTAIN |  | Radio · 13:10 · F/V Northern Star · Captain | 电台 · 13:10 · 渔船 Northern Star 号 · 船长 |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 43/36 |
| `notes.EV_RADIO_CAPTAIN.text` | EV_RADIO_CAPTAIN · EV_RADIO_CAPTAIN |  | REPORTED BY THE NORTHERN STAR<br>About 60 miles north-west of us.<br>Swell from NW, 2 m now, building.<br>Their barometer falling since dawn.<br>Skipper busy hauling; no time to talk again. | Northern Star 号报告<br>在我们西北方约 60 海里处。<br>西北涌浪，目前 2 米，还在增大。<br>他们的气压表从黎明起一直在降。<br>对方船长忙着起网，没时间再约下次通话。 |  |  |  | 60 m & 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 177/87 |

## EV_RADIO_SAM

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_RADIO_SAM.heading` | EV_RADIO_SAM · EV_RADIO_SAM |  | Radio · 12:40 · coast station · Sam | 电台 · 12:40 · 岸台 · Sam |  |  |  | 12:40 | content/day23.js · 223d04b | review status not recorded in the repository | 35/21 |
| `notes.EV_RADIO_SAM.text` | EV_RADIO_SAM · EV_RADIO_SAM |  | Couldn’t raise any ships.<br>Coast station routine broadcast: “Moderate, becoming rough in outer waters later. Visibility good.”<br>No time given for “later”. — S. | 没联系上任何船。<br>岸台例行广播：“中浪，外海稍后转大浪。能见度良好。”<br>没说“稍后”是什么时候。 — S. |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 157/53 |

## EV_HOLD2_FOUND

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_FOUND.heading` | EV_HOLD2_FOUND · EV_HOLD2_FOUND |  | Hold 2 · 13:50 · Sam | 2 号货舱 · 13:50 · Sam |  |  |  | 2 & 13:50 | content/day23.js · 223d04b | review status not recorded in the repository | 20/19 |
| `notes.EV_HOLD2_FOUND.text` | EV_HOLD2_FOUND · EV_HOLD2_FOUND |  | OBSERVED<br>One support on rack 3 moves about 6 mm side to side when the ship rolls.<br>Two strap tensioners slack; the deck fitting under the support is working loose.<br>Tensioners hand-tightened. The deck fitting needs tools. Not fully secured.<br>Instrument crates dry, no visible damage.<br><br>POSSIBLE CONSEQUENCE<br>The scientific equipment may shift during heavy rolling.<br><br>UNKNOWN<br>Whether cargo damage will actually occur. | 观察到<br>3 号货架的一个支架，船摇晃时会左右挪动约 6 毫米。<br>两个绑带紧固器松了；支架下面的甲板固定件在松动。<br>紧固器已用手拧紧。甲板固定件需要工具。还没有完全固定。<br>仪器箱干燥，未见损伤。<br><br>可能的后果<br>大幅摇晃时，科学设备可能移位。<br><br>未知<br>货物是否真的会受损。 |  |  |  | 3 m & 6 mm | content/day23.js · 223d04b | review status not recorded in the repository | 410/134 |

## EV_HOLD2_FOUND_CAPT

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_FOUND_CAPT.heading` | EV_HOLD2_FOUND_CAPT · EV_HOLD2_FOUND_CAPT |  | Hold 2 · 13:50 · Sam and Captain | 2 号货舱 · 13:50 · Sam 和船长 |  |  |  | 2 & 13:50 | content/day23.js · 223d04b | review status not recorded in the repository | 32/23 |
| `notes.EV_HOLD2_FOUND_CAPT.text` | EV_HOLD2_FOUND_CAPT · EV_HOLD2_FOUND_CAPT |  | OBSERVED<br>One support on rack 3 moves about 6 mm side to side when the ship rolls.<br>Two strap tensioners slack; the deck fitting under the support is working loose.<br>Tensioners hand-tightened and one lashing added across rack 3. The deck fitting needs tools. Not fully secured.<br>Instrument crates dry, no visible damage.<br><br>POSSIBLE CONSEQUENCE<br>The scientific equipment may shift during heavy rolling.<br><br>UNKNOWN<br>Whether cargo damage will actually occur. | 观察到<br>3 号货架的一个支架，船摇晃时会左右挪动约 6 毫米。<br>两个绑带紧固器松了；支架下面的甲板固定件在松动。<br>紧固器已用手拧紧，并在 3 号货架上横加一道绑扎。甲板固定件需要工具。还没有完全固定。<br>仪器箱干燥，未见损伤。<br><br>可能的后果<br>大幅摇晃时，科学设备可能移位。<br><br>未知<br>货物是否真的会受损。 |  |  |  | 3 m & 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 446/150 |

## EV_D23_H2_CRATE_REFERENCE

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_D23_H2_CRATE_REFERENCE.heading` | EV_D23_H2_CRATE_REFERENCE · EV_D23_H2_CRATE_REFERENCE |  | Hold 2 · Day 23 · Sam | 2 号货舱 · 第 23 天 · Sam |  |  |  | 2 & 23 | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 21/20 |
| `notes.EV_D23_H2_CRATE_REFERENCE.text` | EV_D23_H2_CRATE_REFERENCE · EV_D23_H2_CRATE_REFERENCE |  | REFERENCE MARK<br>Chalk line on the deck at the present position of crate H2-01.<br>Made during the support check, to compare against later.<br><br>NOT A MEASUREMENT<br>The line shows where the crate stands today. It is a separate record from the movement of the rack 3 support. | 参照标记<br>在甲板上沿 H2-01 号箱现在的位置画了一道粉笔线。<br>检查支架时画的，留着以后对照。<br><br>不是测量值<br>这道线只表示箱子今天放在哪里。它和 3 号货架支架的晃动是两条记录。 |  |  |  | H2-01 & 3 | content/day23.js · 223d04b | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 263/90 |

## EV_HOLD2_MAREK

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_MAREK.heading` | EV_HOLD2_MAREK · EV_HOLD2_MAREK |  | Hold 2 · 13:30 · Marek | 2 号货舱 · 13:30 · Marek |  |  |  | 2 & 13:30 | content/day23.js · 223d04b | PROVISIONAL (marked in the source file) | 22/21 |
| `notes.EV_HOLD2_MAREK.text` | EV_HOLD2_MAREK · EV_HOLD2_MAREK |  | OBSERVED<br>Rack 3: two strap tensioners slack, the deck fitting under one support working loose. About 6 mm of side-to-side movement.<br><br>DONE<br>Deck fitting refastened, tensioners re-tightened. Movement taken up.<br>Didn’t open the instrument crates. That’s Sam’s call.<br><br>UNKNOWN<br>The condition of the instruments inside the crates. | 观察到<br>3 号货架：两个绑带紧固器松了，一个支架下面的甲板固定件在松动。左右能晃约 6 毫米。<br><br>已完成<br>甲板固定件已重新紧固，紧固器已重新拧紧。晃动消除了。<br>没打开仪器箱。那得 Sam 来决定。<br><br>未知<br>箱子里仪器的状况。 |  |  |  | 3 & 6 mm | content/day23.js · 223d04b | PROVISIONAL (marked in the source file) | 321/112 |

## EV_HOLD2_TEAM

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_TEAM.heading` | EV_HOLD2_TEAM · EV_HOLD2_TEAM |  | Hold 2 · 12:20 · Sam and Marek | 2 号货舱 · 12:20 · Sam 和 Marek |  |  |  | 2 & 12:20 | content/day23.js · 223d04b | review status not recorded in the repository | 30/27 |
| `notes.EV_HOLD2_TEAM.text` | EV_HOLD2_TEAM · EV_HOLD2_TEAM |  | OBSERVED<br>One support on rack 3 had about 6 mm of side-to-side movement: two strap tensioners slack, the deck fitting working loose.<br><br>DONE<br>Deck fitting refastened, tensioners re-tightened, extra lashing on rack 3.<br>Instrument crates dry, no visible damage.<br><br>POSSIBLE CONSEQUENCE<br>Securing reduces the risk. Heavy rolling can still strain sensitive equipment.<br><br>UNKNOWN<br>Whether any damage will occur in rough seas. | 观察到<br>3 号货架的一个支架原先能左右晃约 6 毫米：两个绑带紧固器松了，甲板固定件在松动。<br><br>已完成<br>甲板固定件已重新紧固，紧固器已重新拧紧，3 号货架加了一道绑扎。<br>仪器箱干燥，未见损伤。<br><br>可能的后果<br>加固降低了风险。大幅摇晃仍可能让精密设备受力。<br><br>未知<br>遇到大浪时是否会有损伤。 |  |  |  | 3 h & 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 409/144 |

## EV_HOLD2_OK

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_OK.heading` | EV_HOLD2_OK · EV_HOLD2_OK |  | Hold 2 · 12:30 · Sam | 2 号货舱 · 12:30 · Sam |  |  |  | 2 & 12:30 | content/day23.js · 223d04b | review status not recorded in the repository | 20/19 |
| `notes.EV_HOLD2_OK.text` | EV_HOLD2_OK · EV_HOLD2_OK |  | OBSERVED<br>Supports appear properly secured. Straps at normal tension; nothing has moved.<br>Instrument crates dry.<br><br>POSSIBLE CONSEQUENCE<br>Heavy rolling may still affect sensitive equipment.<br><br>UNKNOWN<br>The source of the knocking Jonas heard in the night. | 观察到<br>支架看起来固定良好。绑带张力正常；没有任何移动。<br>仪器箱干燥。<br><br>可能的后果<br>大幅摇晃仍可能影响精密设备。<br><br>未知<br>Jonas 夜里听到的敲击声从哪里来。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 246/81 |

## EV_HOLD2_OK_CAPT

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_OK_CAPT.heading` | EV_HOLD2_OK_CAPT · EV_HOLD2_OK_CAPT |  | Hold 2 · 12:30 · Sam and Captain | 2 号货舱 · 12:30 · Sam 和船长 |  |  |  | 2 & 12:30 | content/day23.js · 223d04b | review status not recorded in the repository | 32/23 |
| `notes.EV_HOLD2_OK_CAPT.text` | EV_HOLD2_OK_CAPT · EV_HOLD2_OK_CAPT |  | OBSERVED<br>Supports appear properly secured. Straps at normal tension; nothing has moved.<br>Instrument crates dry.<br><br>POSSIBLE CONSEQUENCE<br>Heavy rolling may still affect sensitive equipment.<br><br>UNKNOWN<br>The source of the knocking Jonas heard in the night. | 观察到<br>支架看起来固定良好。绑带张力正常；没有任何移动。<br>仪器箱干燥。<br><br>可能的后果<br>大幅摇晃仍可能影响精密设备。<br><br>未知<br>Jonas 夜里听到的敲击声从哪里来。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 246/81 |

## EV_HOLD2_OK_TEAM

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_OK_TEAM.heading` | EV_HOLD2_OK_TEAM · EV_HOLD2_OK_TEAM |  | Hold 2 · 11:50 · Sam and Marek | 2 号货舱 · 11:50 · Sam 和 Marek |  |  |  | 2 & 11:50 | content/day23.js · 223d04b | review status not recorded in the repository | 30/27 |
| `notes.EV_HOLD2_OK_TEAM.text` | EV_HOLD2_OK_TEAM · EV_HOLD2_OK_TEAM |  | OBSERVED<br>Supports appear properly secured. Straps at normal tension, deck fittings tight; nothing has moved.<br>Instrument crates dry.<br><br>POSSIBLE CONSEQUENCE<br>Heavy rolling may still affect sensitive equipment.<br><br>UNKNOWN<br>The source of the knocking Jonas heard in the night. | 观察到<br>支架看起来固定良好。绑带张力正常，甲板固定件紧固；没有任何移动。<br>仪器箱干燥。<br><br>可能的后果<br>大幅摇晃仍可能影响精密设备。<br><br>未知<br>Jonas 夜里听到的敲击声从哪里来。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 267/89 |

## EV_HOLD2_OK_MAREK

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.EV_HOLD2_OK_MAREK.heading` | EV_HOLD2_OK_MAREK · EV_HOLD2_OK_MAREK |  | Hold 2 · 11:20 · Marek | 2 号货舱 · 11:20 · Marek |  |  |  | 2 & 11:20 | content/day23.js · 223d04b | review status not recorded in the repository | 22/21 |
| `notes.EV_HOLD2_OK_MAREK.text` | EV_HOLD2_OK_MAREK · EV_HOLD2_OK_MAREK |  | OBSERVED<br>Rack 3: deck fittings and strap tensioners tight. Nothing moving.<br>Didn’t open the instrument crates. That’s Sam’s call.<br><br>UNKNOWN<br>The condition of the instruments inside the crates, and the source of the knocking Jonas heard. | 观察到<br>3 号货架：甲板固定件和绑带紧固器都是紧的。没有东西在动。<br>没打开仪器箱。那得 Sam 来决定。<br><br>未知<br>箱子里仪器的状况，以及 Jonas 听到的敲击声从哪里来。 |  |  |  | 3 | content/day23.js · 223d04b | review status not recorded in the repository | 233/86 |

## peach_label

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inspects.peach_label.title` | peach_label · peach_label |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 15/6 |
| `inspects.peach_label.alt` | peach_label · peach_label |  | Label reads: LOCKED UNTIL 62° NORTH. NO POKER DEBTS. | 标签上写着：到达北纬 62° 之前禁止开启。不得用于偿还扑克赌债。 |  |  |  | 62° | content/prologue.js · f6e8a03 | review status not recorded in the repository | 52/33 |
| `inspects.peach_label.lines[0].text` | peach_label · peach_label |  | Fifty miles to go before anyone asks me for that locker key. | 再航行五十英里，才能有人来问我要储藏柜的钥匙。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 60/23 |

## clipboard_d22

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inspects.clipboard_d22.title` | clipboard_d22 · clipboard_d22 |  | Sam’s clipboard · Day 22 | Sam 的检查记录板 · 第 22 天 |  |  |  | 22 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 24/19 |
| `inspects.clipboard_d22.alt` | clipboard_d22 · clipboard_d22 |  | A column of checkmarks from Day 11 at Terskel to Day 22: 48% on Day 11, 47% on Day 16, 46% on Day 21, 46% on Day 22 at 06:00. | 从第 11 天在 Terskel 锚泊后到第 22 天的一列勾号：第 11 天 48%，第 16 天 47%，第 21 天 46%，第 22 天 06:00 46%。 |  |  |  | 11 & 22 & 48% & 47% & 16 & 46% & 21 & 06:00 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 125/83 |

## p_logbook

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.p_logbook` | p_logbook · p_logbook |  | Open the Captain’s Journal on the desk. | 打开桌上的船长手记。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 39/10 · short UI |

## p_door

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.p_door` | p_door · p_door |  | When you’re ready, step outside through the wheelhouse door. | 准备好了，就从驾驶台的门出去。 |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 60/15 |

## p_strip

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.p_strip` | p_strip · p_strip |  | Look at the pink humidity strip. It brings back what happened on Day 11. | 看看那张粉红色的湿度试纸。它会让你想起第 11 天发生的事。 |  |  |  | 11 | content/prologue.js · f6e8a03 | review status not recorded in the repository | 72/30 |

## d23_tour

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_tour` | d23_tour · d23_tour |  | Before work starts at nine, you can move around the ship and talk to the crew. | 九点开工前，你可以在船上走动，和船员交谈。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 78/21 |

## d23_tour:door_deck

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_tour:door_deck` | d23_tour:door_deck · d23_tour:door_deck |  | Out to the foredeck and Hold 2 | 去前甲板和 2 号货舱 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 30/11 · short UI |

## d23_tour:stairs_mess

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_tour:stairs_mess` | d23_tour:stairs_mess · d23_tour:stairs_mess |  | Down to the mess | 下到餐厅 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/4 · short UI |

## d23_tour:claire_talk

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_tour:claire_talk` | d23_tour:claire_talk · d23_tour:claire_talk |  | Talk to the crew | 可以和船员交谈 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/7 · short UI |

## d23_tour:chart_table

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_tour:chart_table` | d23_tour:chart_table · d23_tour:chart_table |  | Plan today’s work here when you’re ready | 准备好了，在这里安排今天的工作 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/15 · short UI |

## d23_deck_tour:hold2_below

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_deck_tour:hold2_below` | d23_deck_tour:hold2_below · d23_deck_tour:hold2_below |  | Go below to Hold 2 | 下到 2 号货舱 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 18/8 · short UI |

## d23_deck_tour:hold2_hatch

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_deck_tour:hold2_hatch` | d23_deck_tour:hold2_hatch · d23_deck_tour:hold2_hatch |  | Inspection record | 检查记录 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/4 · short UI |

## d23_deck_tour:sam_talk

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_deck_tour:sam_talk` | d23_deck_tour:sam_talk · d23_deck_tour:sam_talk |  | Talk to Sam | 和 Sam 交谈 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/8 · short UI |

## d23_journal

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.d23_journal` | d23_journal · d23_journal |  | When you’re ready, open the Captain’s Journal to plan today’s work. | 准备好了，就打开船长手记，安排今天的工作。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 67/21 |

## characters

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `characters.sam.name` | characters · characters |  | Sam |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 3/0 · short UI |
| `characters.marek.name` | characters · characters |  | Marek |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 5/0 · short UI |
| `characters.claire.name` | characters · characters |  | Claire |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 6/0 · short UI |
| `characters.jonas.name` | characters · characters |  | Jonas |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 5/0 · short UI |
| `characters.captain.name` | characters · characters |  | Captain |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 7/0 · short UI |
| `characters.northlight_ops.name` | characters · characters |  | Northlight Ops |  |  |  |  |  | content/prologue.js · f6e8a03 | review status not recorded in the repository | 14/0 · short UI |

## galley

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `galley.title` | galley · galley |  | Pouring at Sea | 海上倒水 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 14/4 · short UI |
| `galley.kicker` | galley · galley |  | Mess · coffee corner | 餐厅 · 茶水角 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 20/8 · short UI |
| `galley.intro` | galley · galley |  | A compact coffee corner inside the counter’s guard rail: the drip coffee machine with its glass jug, a tin of tea bags, a carton of juice, and the cold tap. Even in a light swell, a full mug takes timing. | 台面防滑护栏里是个小小的茶水角：一台带玻璃壶的滴滤咖啡机、一罐茶包、一盒果汁，还有冷水龙头。哪怕只有轻微的涌浪，想把杯子倒满也得讲究时机。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 204/69 |
| `galley.how` | galley · galley |  | Pour when the needle is in the level band, as the ship steadies. | 趁船身回平、指针落在“平稳”区间时倒。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 64/19 |
| `galley.again` | galley · galley |  | The coffee corner is ready. | 茶水角随时可用。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 27/8 · short UI |
| `galley.pick` | galley · galley |  | What are you pouring? | 倒点什么？ |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 21/5 · short UI |
| `galley.drinks.coffee.name` | galley · galley |  | Coffee | 咖啡 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 6/2 · short UI |
| `galley.drinks.coffee.from` | galley · galley |  | From the glass jug on the warming plate. | 从保温盘上的玻璃壶里倒。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 40/12 · short UI |
| `galley.drinks.tea.name` | galley · galley |  | Tea | 茶 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 3/1 · short UI |
| `galley.drinks.tea.from` | galley · galley |  | Hot water over a tea bag. | 热水冲茶包。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 25/6 · short UI |
| `galley.drinks.juice.name` | galley · galley |  | Juice | 果汁 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 5/2 · short UI |
| `galley.drinks.juice.from` | galley · galley |  | From the long-life carton. | 从长效果汁盒里倒。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 26/9 · short UI |
| `galley.drinks.water.name` | galley · galley |  | Water | 清水 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 5/2 · short UI |
| `galley.drinks.water.from` | galley · galley |  | From the cold tap. | 接冷水龙头。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 18/6 · short UI |
| `galley.gauge.port` | galley · galley |  | Rolling to port | 向左舷倾 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 15/4 · short UI |
| `galley.gauge.level` | galley · galley |  | Level | 平稳 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 5/2 · short UI |
| `galley.gauge.starboard` | galley · galley |  | Rolling to starboard | 向右舷倾 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 20/4 · short UI |
| `galley.gauge.label` | galley · galley |  | Roll of the ship | 船身横摇 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 16/4 · short UI |
| `galley.gauge.stopped` | galley · galley |  | stopped here | 停在这里 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 12/4 · short UI |
| `galley.pour` | galley · galley |  | Pour | 倒 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 4/1 · short UI |
| `galley.wait` | galley · galley |  | Wait for the next roll | 等下一次横摇 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 22/6 · short UI |
| `galley.step_help` | galley · galley |  | The needle moves only when you press “Wait for the next roll”. | 只有按“等下一次横摇”时指针才会移动。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 62/19 |
| `galley.another` | galley · galley |  | Pour another | 再倒一杯 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 12/4 · short UI |
| `galley.other` | galley · galley |  | Choose another drink | 换一种 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 20/3 · short UI |
| `galley.back` | galley · galley |  | Step back | 退回 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 9/2 · short UI |
| `galley.results.PERFECT` | galley · galley |  | Perfect pour | 倒得正好 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 12/4 · short UI |
| `galley.results.ACCEPTABLE` | galley · galley |  | Good enough | 还不错 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 11/3 · short UI |
| `galley.results.IMPERFECT` | galley · galley |  | A bit spilled | 洒了一点 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 13/4 · short UI |
| `galley.marks.PERFECT` | galley · galley |  | PERFECT! | 完美！ |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 8/3 · short UI |
| `galley.feedback.coffee.PERFECT` | galley · galley |  | Right on the mark. Hot coffee to the brim, and not a drip on the tray. | 分毫不差。热咖啡倒到杯口，托盘上一滴都没洒。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 70/22 |
| `galley.feedback.coffee.ACCEPTABLE` | galley · galley |  | A small roll catches the rim and leaves a few drops on the tray. Still a solid mug of coffee. | 船身微晃，杯沿溅出几滴到托盘里。还是一杯扎实的咖啡。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 93/26 |
| `galley.feedback.coffee.IMPERFECT` | galley · galley |  | The deck tilts mid-pour and a splash goes into the drip tray. Half a mug, but drinkable. | 倒到一半甲板斜了一下，一股咖啡洒进了沥水盘。只有半杯，但还能喝。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 88/32 |
| `galley.feedback.tea.PERFECT` | galley · galley |  | Timed between swells. The water covers the tea bag right to the top, and the counter stays dry. | 刚好卡在两道涌浪之间。热水漫过茶包到杯口，台面干干净净。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 95/28 |
| `galley.feedback.tea.ACCEPTABLE` | galley · galley |  | The water sways near the top and wets the counter a little. A perfectly good cup of tea. | 水面在杯口晃了一下，台面湿了一点。照样是一杯好茶。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 88/25 |
| `galley.feedback.tea.IMPERFECT` | galley · galley |  | You mistime the roll: part of the pour misses the mug and runs into the sink. A weak half-cup. | 你没算准横摇的节拍：一部分水偏出杯口，流进了水槽。只剩浅浅半杯淡茶。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 94/34 |
| `galley.feedback.juice.PERFECT` | galley · galley |  | A clean, level pour as the hull steadies. Full to the line, and not a sticky spot on the counter. | 趁船体回稳时利落倒满。液面齐平，台面上半点黏渍都没留。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 97/27 |
| `galley.feedback.juice.ACCEPTABLE` | galley · galley |  | A couple of drops land on the counter as she rolls. One wipe of the cloth. | 船晃时有两滴果汁落在台面上，抹布一擦就干净。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 74/22 |
| `galley.feedback.juice.IMPERFECT` | galley · galley |  | A sudden roll nudges your elbow and a stripe of juice goes into the tray. You wipe the counter before stepping back. | 冷不防一下横摇顶偏了手肘，果汁洒了一道在沥水盘里。你把台面擦干净才退开。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 116/36 |
| `galley.feedback.water.PERFECT` | galley · galley |  | You shut the tap just as the deck levels. A full mug, dead calm. | 你在甲板回平的那一刻关上龙头。满满一杯，波澜不惊。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 64/25 |
| `galley.feedback.water.ACCEPTABLE` | galley · galley |  | A light splash in the sink as she heels; the mug is still nearly full. | 船体倾斜时水槽里溅起一点水花，杯子还差不多是满的。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 70/25 |
| `galley.feedback.water.IMPERFECT` | galley · galley |  | She rolls as you open the tap, and half the stream goes down the drain. | 刚拧开龙头船就晃了一下，半股水直接进了排水口。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 71/23 |
| `galley.trace.help` | galley · galley |  | Players never see these counters, the rule or any progress. Counted: finished pours only (opening the corner counts nothing). | 玩家看不到这些计数、规则或任何进度。只计完成的倒水，打开茶水角不计。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 125/34 |
| `galley.trace.made` | galley · galley |  | Drinks poured | 倒过的饮品 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 13/5 · short UI |
| `galley.trace.perfect` | galley · galley |  | PERFECT pours | “倒得正好”次数 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 13/8 · short UI |
| `galley.trace.days` | galley · galley |  | Days with a PERFECT pour | 出现过“倒得正好”的天数 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 24/12 · short UI |
| `galley.trace.unlocked` | galley · galley |  | Steady-Hand Barista | 海上稳手咖啡师 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 19/7 · short UI |
| `galley.trace.locked` | galley · galley |  | not unlocked | 未解锁 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 12/3 · short UI |
| `galley.trace.unlocked_on` | galley · galley |  | unlocked on {day} | 在 {day} 解锁 |  |  | {day} |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 17/10 · short UI |
| `galley.trace.award` | galley · galley |  | In-world award | 船上的颁奖 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 14/5 · short UI |
| `galley.trace.award_none` | galley · galley |  | not due | 未到 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 7/2 · short UI |
| `galley.trace.award_pending` | galley · galley |  | due: prepared for a later wheelhouse scene (no such scene in this build) | 已到期：留给以后的驾驶台场景（这个版本里没有这样的场景） |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 72/28 |
| `galley.trace.rule` | galley · galley |  | Rule for this build: at least 5 PERFECT pours, on at least 3 different days. Drinks start on Day 23, so the earliest unlock is Day 25. It cannot unlock in this Day 22–23 build. | 本版本规则：“倒得正好”至少 5 次，分布在至少 3 个不同的游戏日。倒水从第 23 天开始，所以最早第 25 天解锁。在这个第 22–23 天的版本里不可能解锁。 |  |  |  | 5 & 3 & 23 & 25 & 22 | content/galley.js · 0ae3659 | review status not recorded in the repository | 176/82 |
| `galley.trace.check_h` | galley · galley |  | Rule check on an isolated test record (not this player’s) | 用一份独立的测试记录检查规则（不是这位玩家的） |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 57/23 · short UI |
| `galley.trace.th_case` | galley · galley |  | Test case | 测试情形 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 9/4 · short UI |
| `galley.trace.th_result` | galley · galley |  | Result | 结果 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 6/2 · short UI |
| `galley.trace.cases.one` | galley · galley |  | 1 PERFECT pour on Day 23 | 第 23 天 1 次“倒得正好” |  |  |  | 1 & 23 | content/galley.js · 0ae3659 | review status not recorded in the repository | 24/16 · short UI |
| `galley.trace.cases.two_days` | galley · galley |  | 5 PERFECT pours on Days 23 and 24 | 第 23、24 天共 5 次“倒得正好” |  |  |  | 5 & 23 & 24 | content/galley.js · 0ae3659 | review status not recorded in the repository | 33/20 · short UI |
| `galley.trace.cases.three_days` | galley · galley |  | 5 PERFECT pours on Days 23, 24 and 25 | 第 23、24、25 天共 5 次“倒得正好” |  |  |  | 5 & 23 & 24 & 25 | content/galley.js · 0ae3659 | review status not recorded in the repository | 37/23 · short UI |
| `galley.trace.cases.repeat` | galley · galley |  | The same, then 3 more PERFECT pours on Day 26 | 同上，第 26 天再倒 3 次“正好” |  |  |  | 3 m & 26 | content/galley.js · 0ae3659 | review status not recorded in the repository | 45/19 · short UI |
| `galley.trace.res_locked` | galley · galley |  | stays locked | 不解锁 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 12/3 · short UI |
| `galley.trace.res_unlocked` | galley · galley |  | unlocks once (on {day}) | 解锁一次（{day}） |  |  | {day} |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 23/11 · short UI |
| `galley.trace.res_once` | galley · galley |  | still unlocked once (no second award) | 仍然只解锁一次（不会再颁一次） |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 37/15 · short UI |
| `galley.trace.preview_h` | galley · galley |  | Prepared award (future content, not in any scene yet) | 准备好的颁奖内容（以后的内容，目前不在任何场景里） |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 53/25 · short UI |
| `galley.future.setup` | galley · galley |  | Stepping into the wheelhouse, you spot a square of spare chart paper taped to the bulkhead. Marek is busy with a gauge nearby; Sam looks up from his notebook, trying not to grin. | 走进驾驶台时，你发现舱壁上新贴了一张用富余海图纸裁成的方片。Marek 在旁边若无其事地看着仪表，Sam 从笔记本后抬起头，憋着笑。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 178/66 |
| `galley.future.lines[0].text` | galley · galley |  | Don’t look at me, Captain. I only witnessed it. Sam did the lettering; Marek found the tape. | 别看我，船长。我只是在场作证。字是 Sam 写的，胶带是 Marek 找来的。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 92/39 |
| `galley.future.lines[1].text` | galley · galley |  | However much she rolls, you pour to the brim and leave the counter dry. We thought that deserved the bulkhead. | 不管船怎么晃，你都能倒到杯口，台面一滴不洒。我们觉得这值得上墙。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 110/32 |
| `galley.future.lines[2].text` | galley · galley |  | Less wiping for the rest of us. Keep it up. | 省得我们跟在后面擦。继续保持。 |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 43/15 · short UI |
| `galley.future.certificate` | galley · galley |  | M/S CORMORANT · WHEELHOUSE COMMENDATION<br>STEADY-HAND BARISTA<br>Awarded to the Captain<br>for pouring to the mark in a rolling sea and leaving the mess counter dry.<br>C. Lin · M. Kovač · S. Holloway | “鸬鹚号”· 驾驶台嘉奖<br>海上稳手咖啡师<br>授予船长<br>在颠簸海况下稳稳倒满，餐厅台面滴水未洒。<br>C. Lin · M. Kovač · S. Holloway |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 189/78 |
| `galley.future.certificate_note` | galley · galley |  | (In the corner, Sam has sketched a tilted ship and a perfectly level mug.) | （角落里，Sam 画了一条倾斜的小船和一只水平如镜的杯子。） |  |  |  |  | content/galley.js · 0ae3659 | review status not recorded in the repository | 74/30 |

## days.d23 briefing

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `days.d23.concerns.voyage` | days.d23 briefing · days.d23 briefing |  | Voyage progress, Day 28 delivery, Point Meridian at 18:00 | 航程进度、第 28 天交货、18:00 到 Meridian 岬 |  |  |  | 28 & 18:00 | content/day23.js · 223d04b | review status not recorded in the repository | 57/32 · short UI |
| `days.d23.concerns.weather` | days.d23 briefing · days.d23 briefing |  | Weather system coming; forecast a day old; Buoy 44-North silent | 天气系统逼近；预报过时；44-North 号浮标没有数据 |  |  |  | 44 | content/day23.js · 223d04b | review status not recorded in the repository | 63/28 |
| `days.d23.concerns.weather.items.ask_claire:weather` | days.d23 briefing · days.d23 briefing |  | Claire on the weather | Claire 谈天气 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/10 · short UI |
| `days.d23.concerns.weather.items.EV_OLD_FAX` | days.d23 briefing · days.d23 briefing |  | Old weather fax | 旧的气象传真 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 · short UI |
| `days.d23.concerns.weather.items.EV_OLD_FAX.note` | days.d23 briefing · days.d23 briefing |  | expired, other sea area | 已过期，其他海区 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/8 · short UI |
| `days.d23.concerns.weather.items.ask_claire:fax` | days.d23 briefing · days.d23 briefing |  | Claire on the old fax | Claire 谈旧传真 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/11 · short UI |
| `days.d23.concerns.knock` | days.d23 briefing · days.d23 briefing |  | Jonas: knocking from somewhere forward, below deck, in the night; source unknown | Jonas：夜里前部甲板下方有敲击声，来源不明 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/23 |
| `days.d23.concerns.knock.items.EV_NIGHT_LOG` | days.d23 briefing · days.d23 briefing |  | Night log | 夜班值班日志 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/6 · short UI |
| `days.d23.concerns.knock.items.ask_claire:night` | days.d23 briefing · days.d23 briefing |  | Claire (points to the log) | Claire（指向日志） |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 · short UI |
| `days.d23.concerns.knock.items.ask_sam:knock` | days.d23 briefing · days.d23 briefing |  | Sam: racks or anchor chain | Sam：货架或锚链 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 · short UI |
| `days.d23.concerns.knock.items.ask_marek:knock` | days.d23 briefing · days.d23 briefing |  | Marek: anchor chain, since Day 3 | Marek：锚链，从第 3 天起就这样 |  |  |  | 3 | content/day23.js · 223d04b | review status not recorded in the repository | 32/19 · short UI |
| `days.d23.concerns.cargo` | days.d23 briefing · days.d23 briefing |  | Sam: Hold 2 securing; no check since Day 16 | Sam：2 号货舱的支架；第 16 天以后没检查过 |  |  |  | 2 & 16 | content/day23.js · 223d04b | review status not recorded in the repository | 43/25 · short UI |
| `days.d23.concerns.cargo.items.EV_HOLD2_TAG` | days.d23 briefing · days.d23 briefing |  | Hold 2 inspection record | 2 号货舱检查记录 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 24/9 · short UI |
| `days.d23.concerns.cargo.items.ask_sam:hold2` | days.d23 briefing · days.d23 briefing |  | Sam on Hold 2 | Sam 谈 2 号货舱 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 13/11 · short UI |
| `days.d23.concerns.engine` | days.d23 briefing · days.d23 briefing |  | Marek: sea-chest filter and cooling-flow check overdue | Marek：海底门滤网和冷却水流量检查早该做 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 54/22 · short UI |
| `days.d23.concerns.engine.items.ask_marek:strainers` | days.d23 briefing · days.d23 briefing |  | Marek on the engine work | Marek 谈主机的活儿 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/12 · short UI |
| `days.d23.concerns.priority` | days.d23 briefing · days.d23 briefing |  | One primary job each today | 今天每人一件主要工作 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/10 · short UI |
| `days.d23.concerns.priority.items.rules` | days.d23 briefing · days.d23 briefing |  | Rules opened | 打开了规则 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/5 · short UI |
| `days.d23.atmosphere.NOTE_PEACH` | days.d23 briefing · days.d23 briefing |  | Peach can label | 黄桃罐头标签 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 · short UI |
| `days.d23.atmosphere.ask_claire:jonas` | days.d23 briefing · days.d23 briefing |  | Claire on Jonas | Claire 谈 Jonas |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/14 · short UI |
| `days.d23.atmosphere.ask_marek:peaches` | days.d23 briefing · days.d23 briefing |  | Marek’s peaches | Marek 的黄桃 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/9 · short UI |

## days

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `days.prologue.label` | days · days |  | Prologue · Day 22 morning | 序章 · 第 22 天早晨 |  |  |  | 22 m | content/day23.js · 223d04b | review status not recorded in the repository | 25/13 |
| `days.prologue.crew[MAREK].name` | days · days |  | Marek | Marek |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 5/5 |
| `days.prologue.crew[MAREK].role` | days · days |  | Engineering · repairs · carpentry | 轮机 · 维修 · 木工 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/12 |
| `days.prologue.crew[SAM].name` | days · days |  | Sam | Sam |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 3/3 |
| `days.prologue.crew[SAM].role` | days · days |  | Scientific cargo · instruments | 科学货物 · 仪器 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/9 |
| `days.prologue.tasks[PROTECT_CARGO].title` | days · days |  | Forward Hold — Protect the Cargo | 前部货舱：保护货物 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 32/9 |
| `days.prologue.tasks[PROTECT_CARGO].where` | days · days |  | Forward hold · at anchor | 前部货舱 · 锚泊中 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/10 |
| `days.prologue.tasks[PROTECT_CARGO].roles.SAM` | days · days |  | cargo and instruments | 货物与仪器 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/5 |
| `days.prologue.tasks[PROTECT_CARGO].roles.MAREK` | days · days |  | repairs and heavy work | 维修与重活 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/5 |
| `days.prologue.tasks[PROTECT_CARGO].produces` | days · days |  | At anchor | 锚泊期间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/4 |
| `days.prologue.ui.tray` | days · days |  | Evidence and memories | 证据与回忆 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/5 |
| `days.prologue.ui.tray_empty` | days · days |  | Nothing recorded yet. | 还没有记录。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/6 |
| `days.prologue.ui.when_plan` | days · days |  | Day 11 · Terskel Cove, at anchor · replay | 第 11 天 · Terskel 海湾，抛锚 · 重演 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 41/27 |
| `days.prologue.ui.h_plan` | days · days |  | Day 11 work | 第 11 天的工作 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 11/9 |
| `days.prologue.ui.run` | days · days |  | Start Work | 开工 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/2 |
| `days.prologue.ui.crew_sub` | days · days |  | Sam: scientific cargo and instruments · Marek: engineering and repairs | Sam：科研货物与仪器 · Marek：轮机与维修 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 70/25 |
| `days.prologue.ui.sub_plan` | days · days |  | A practice replay of the work at anchor. The 11:30 decision is already in the Captain’s Journal; nothing here changes it. | 操作练习：重演抛锚期间的安排。11:30 的决定已记入船长手记，这里的操作不会改动它。 |  |  |  | 11:30 | content/day23.js · 223d04b | review status not recorded in the repository | 121/43 |
| `days.prologue.ui.rp_fixed_tag` | days · days |  | Already on this task | 已经在这项任务上 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/8 |
| `days.prologue.ui.crew_n` | days · days |  | {n} crew | {n} 人 |  |  | {n} |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/5 |
| `days.prologue.ui.rp_MAREK` | days · days |  | Assign Marek beside Sam. Drag him into the empty slot, or select Marek and then the slot. | 把 Marek 分配到 Sam 旁边的空位。可以拖动人物卡，也可以先选人物、再选空位。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 89/43 |
| `days.prologue.ui.rp_slot` | days · days |  | Now tap the empty place on “{task}”. | 现在点“{task}”上的空位。 |  |  | {task} |  | content/day23.js · 223d04b | review status not recorded in the repository | 36/16 |
| `days.prologue.ui.rp_run` | days · days |  | Different crew members have different skills. Who you assign affects what gets done and what can be reported. | 人不同，活也不同。你派谁去，决定了能做成什么、能报告什么。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 109/29 |
| `days.prologue.ui.rp_wrong` | days · days |  | In this replay, {name} goes into the empty place on “{task}”. | 这次重演里，{name}放进“{task}”的空位。 |  |  | {name} & {task} |  | content/day23.js · 223d04b | review status not recorded in the repository | 61/26 |
| `days.prologue.ui.rp_fixed` | days · days |  | {name} is already on this task. | {name}已经在这项任务上了。 |  |  | {name} |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/16 |
| `days.prologue.ui.when_end` | days · days |  | Day 11 · Terskel Cove, at anchor | 第 11 天 · Terskel 海湾，抛锚 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 32/22 |
| `days.prologue.ui.h_end` | days · days |  | Work report | 工作报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/4 |
| `days.prologue.ui.sub_end` | days · days |  | Reports describe what the crew actually checked and observed. | 工作报告只记录船员实际检查和观察到的情况。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 61/21 |
| `days.prologue.ui.commitment` | days · days |  | Continuing plan: {text} | 接下来的安排：{text} |  |  | {text} |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/13 |
| `days.prologue.ui.continue` | days · days |  | Back to Day 22 | 回到第 22 天 |  |  |  | 22 | content/day23.js · 223d04b | review status not recorded in the repository | 14/8 |
| `days.prologue.ui.history_h` | days · days |  | Captain’s Journal · Day 11 | 船长手记 · 第 11 天 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 26/13 |
| `days.prologue.ui.history_sub` | days · days |  | From your log. This decision is already made. | 来自你的船长日志。这个决定当时已经定了。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 45/20 |
| `days.prologue.ui.kind_LOG` | days · days |  | Log entry | 日志记录 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/4 |
| `days.prologue.ui.history_go` | days · days |  | Continue | 继续 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `days.prologue.ui.snap_when` | days · days |  | Earlier in the voyage | 航程早些时候 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/6 |
| `days.prologue.ui.snap_h` | days · days |  | Day 11 · A Decision Made | 第 11 天 · 已经作出的决定 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 24/16 |
| `days.prologue.ui.snap_sub` | days · days |  | From your captain’s log. | 来自你的船长日志。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/9 |
| `days.prologue.ui.snap_decision` | days · days |  | Diverted to Terskel Cove | 改道 Terskel 海湾 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/13 |
| `days.prologue.ui.snap_delay` | days · days |  | Delayed ~5 hours | 延误约 5 小时 |  |  |  | 5 h | content/day23.js · 223d04b | review status not recorded in the repository | 16/8 |
| `days.prologue.ui.snap_fuel` | days · days |  | Extra fuel used | 多耗了燃油 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/5 |
| `days.prologue.ui.snap_cargo` | days · days |  | Crates secured at Terskel | 货箱已在 Terskel 固定好 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/16 |
| `days.prologue.ui.snap_note` | days · days |  | No spare clinic supplies were available. | 当时没有备用的诊所物资。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/12 |
| `days.prologue.ui.snap_more` | days · days |  | View the original options | 查看当时的两个方案 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/9 |
| `days.prologue.ui.snap_less` | days · days |  | Hide original options | 收起当时的方案 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/7 |
| `days.prologue.ui.snap_o1_h` | days · days |  | Stay on Course | 保持原航向 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/5 |
| `days.prologue.ui.snap_o1` | days · days |  | Keep the schedule buffer. Use a temporary cover under the vent and check the crates each shift. The patch might not last. | 保住时间余量。在通风口下临时遮盖，每班检查一次货箱。临时遮盖未必撑得住。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 121/36 |
| `days.prologue.ui.snap_o2_h` | days · days |  | Stop at Terskel Cove | 停靠 Terskel 海湾 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/13 |
| `days.prologue.ui.snap_chosen` | days · days |  | Chosen | 已选 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/2 |
| `days.prologue.ui.snap_not` | days · days |  | Not taken | 未选 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/2 |
| `days.prologue.ui.snap_map_stay` | days · days |  | Stay on course | 保持原航向 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/5 |
| `days.prologue.ui.snap_map_cove` | days · days |  | Terskel Cove | Terskel 海湾 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/10 |
| `days.prologue.ui.snap_map_note` | days · days |  | Sketch, not to scale | 示意图，不按比例 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/8 |
| `days.prologue.ui.snap_map_alt` | days · days |  | Sketch of the two options on Day 11. Staying on course, a dashed line, was not taken. The solid line, the route you chose, bends to Terskel Cove and then rejoins the course. | 第 11 天两个方案的示意图。虚线是保持原航向，当时没有选。实线是你选的路线，折向 Terskel 海湾，之后回到原航线。 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 173/61 |
| `days.prologue.text.res_check` | days · days |  | Sam re-read Crate 04: 48% humidity (70% this morning). | Sam 重新读了 4 号货箱：湿度 48%（上午是 70%）。 |  |  |  | 04 & 48% & 70% | content/day23.js · 223d04b | review status not recorded in the repository | 54/31 |
| `days.prologue.text.res_vent` | days · days |  | Marek sealed the vent. | Marek 封好了通风口。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/13 |
| `days.prologue.text.plan_checks` | days · days |  | Sam will check Crate 04 every four hours. | Sam 之后每四小时检查一次 4 号货箱。 |  |  |  | 04 | content/day23.js · 223d04b | review status not recorded in the repository | 41/21 |
| `days.prologue.text.db_kicker` | days · days |  | Day 11 · Work report | 第 11 天 · 工作报告 |  |  |  | 11 | content/day23.js · 223d04b | review status not recorded in the repository | 20/13 |
| `days.prologue.text.db_where` | days · days |  | Terskel Cove · At anchor | Terskel 海湾 · 抛锚 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/15 |
| `days.prologue.text.db_title` | days · days |  | Forward Hold — Cargo Protected | 前货舱 — 货物已保护好 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/12 |
| `days.prologue.text.db_go` | days · days |  | Return to Day 22 | 回到第 22 天 |  |  |  | 22 | content/day23.js · 223d04b | review status not recorded in the repository | 16/8 |
| `days.prologue.text.db_vent` | days · days |  | Vent sealed. | 通风口已封好。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/7 |
| `days.prologue.text.db_check` | days · days |  | Crate 04 humidity: 48% (70% this morning). | 4 号货箱湿度：48%（上午是 70%）。 |  |  |  | 04 h & 48% & 70% | content/day23.js · 223d04b | review status not recorded in the repository | 42/21 |
| `days.prologue.text.db_sam` | days · days |  | Re-read Crate 04 | 重新读了 4 号货箱 |  |  |  | 04 | content/day23.js · 223d04b | review status not recorded in the repository | 16/10 |
| `days.prologue.text.db_marek` | days · days |  | Sealed the vent | 封好了通风口 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 |
| `days.d23.label` | days · days |  | Day 23 | 第 23 天 |  |  |  | 23 | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 |
| `days.d23.crew[CAPTAIN].name` | days · days |  | Captain | 船长 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 7/2 |
| `days.d23.crew[CAPTAIN].role` | days · days |  | Command · navigation · can assist | 指挥 · 航行决策 · 可以协助 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/16 |
| `days.d23.crew[CLAIRE].name` | days · days |  | Claire | Claire |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 |
| `days.d23.crew[CLAIRE].role` | days · days |  | Navigation · radio · weather | 航海 · 电台 · 天气 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 28/12 |
| `days.d23.crew[MAREK].name` | days · days |  | Marek | Marek |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 5/5 |
| `days.d23.crew[MAREK].role` | days · days |  | Engineering · repairs · carpentry | 轮机 · 维修 · 木工 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/12 |
| `days.d23.crew[SAM].name` | days · days |  | Sam | Sam |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 3/3 |
| `days.d23.crew[SAM].role` | days · days |  | Scientific cargo · instruments | 科学货物 · 仪器 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/9 |
| `days.d23.crew[JONAS].name` | days · days |  | Jonas | Jonas |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 5/5 |
| `days.d23.crew[JONAS].role` | days · days |  | Night lookout | 夜间瞭望 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/4 |
| `days.d23.crew[JONAS].note` | days · days |  | Asleep after the night watch. Not assigned by day. | 值完夜班在睡觉。白天不分配任务。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 50/16 |
| `days.d23.tasks[MF_RADIO].title` | days · days |  | Radio: call ships offshore | 电台：联系外海船只 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 |
| `days.d23.tasks[MF_RADIO].desc` | days · days |  | Try to reach ships further out for recent sea and weather reports. | 设法联系更远处的船只，获取最新的海况和天气报告。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 66/24 |
| `days.d23.tasks[MF_RADIO].roles.CAPTAIN` | days · days |  | can do | 可以做 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/3 |
| `days.d23.tasks[MF_RADIO].roles.SAM` | days · days |  | can do | 可以做 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/3 |
| `days.d23.tasks[MF_RADIO].produces` | days · days |  | May produce: evidence | 可能产生：证据 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/7 |
| `days.d23.tasks[MF_RADIO].ifNone` | days · days |  | No offshore reports today. | 今天没有外海报告。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 |
| `days.d23.tasks[MF_RADIO].barks.CLAIRE` | days · days |  | I’ll call round the fishing boats out west and see who’s listening. | 我去呼叫西边那几条渔船，看看谁在听。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 67/18 |
| `days.d23.tasks[MF_RADIO].barks.SAM` | days · days |  | I can copy the coast station. Claire’s better at getting the fishing skippers talking. | 岸台广播我能抄下来。要让那些渔船船长开口，Claire 更在行。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 86/32 |
| `days.d23.tasks[HOLD2].title` | days · days |  | Hold 2 inspection and securing | 2 号货舱检查与加固 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 30/10 |
| `days.d23.tasks[HOLD2].desc` | days · days |  | Hold 2 carries the scientific instruments, held in support frames. Heavy rolling strains their mounts. Check the supports and secure what needs it. | 2 号货舱装着科学仪器，固定在支架上。船身大幅摇晃会让支架受力。检查支架，需要加固的就加固。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 147/46 |
| `days.d23.tasks[HOLD2].cardDesc` | days · days |  | Inspect the instrument supports. Secure whatever needs it. | 检查仪器支架。需要加固的就加固。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 58/16 |
| `days.d23.tasks[HOLD2].roles.MAREK` | days · days |  | heavy work | 做重活 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 |
| `days.d23.tasks[HOLD2].roles.CAPTAIN` | days · days |  | assist only | 只能协助 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/4 |
| `days.d23.tasks[HOLD2].produces` | days · days |  | May produce: evidence, cargo securing | 可能产生：证据、货物加固 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 37/12 |
| `days.d23.tasks[HOLD2].ifNone` | days · days |  | Hold 2 stays uninspected today. | 2 号货舱今天不检查。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 31/11 |
| `days.d23.tasks[HOLD2].barks.SAM` | days · days |  | I’ll take the measuring tools down. By two we’ll know whether anything has shifted. | 我带测量工具下去。到两点我们就知道有没有东西移位。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 83/25 |
| `days.d23.tasks[HOLD2].barks.MAREK` | days · days |  | If it needs bolting, I’ll bolt it. The crates are Sam’s call. | 要拧螺栓的我来拧。仪器箱归 Sam 管。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 61/20 |
| `days.d23.tasks[SEA_CHEST].title` | days · days |  | Sea-chest maintenance | 海底门维护 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/5 |
| `days.d23.tasks[SEA_CHEST].desc` | days · days |  | The sea-chest is the engine’s seawater intake for cooling; debris can restrict the flow. Stage 1: clean the seawater filter. Stage 2: check the cooling flow. | 海底门是主机冷却用的海水进水口，杂物会堵住水流。第一步：清洗海水滤网。第二步：检查冷却水流量。 |  |  |  | 1 & 2 | content/day23.js · 223d04b | review status not recorded in the repository | 157/47 |
| `days.d23.tasks[SEA_CHEST].cardDesc` | days · days |  | Stage 1: clean the seawater filter. Stage 2: check the cooling flow. | 第一步：清洗海水滤网。第二步：检查冷却水流量。 |  |  |  | 1 & 2 | content/day23.js · 223d04b | review status not recorded in the repository | 68/23 |
| `days.d23.tasks[SEA_CHEST].produces` | days · days |  | May produce: maintenance result | 可能产生：维护结果 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/9 |
| `days.d23.tasks[SEA_CHEST].ifNone` | days · days |  | Filter not cleaned and cooling flow not checked today. | 今天不清洗滤网，也不检查冷却水流量。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 54/18 |
| `days.d23.tasks[SEA_CHEST].barks.MAREK` | days · days |  | Filter this morning, cooling flow this afternoon. Leave me to it. | 上午清滤网，下午查冷却水流量。交给我吧。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 65/20 |
| `days.d23.tasks[WX_LOG].title` | days · days |  | Local weather log | 本地天气记录 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/6 |
| `days.d23.tasks[WX_LOG].desc` | days · days |  | Log our own pressure and humidity readings on the bridge through the morning. | 上午在驾驶台记录我们自己的气压和湿度读数。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 77/21 |
| `days.d23.tasks[WX_LOG].roles.SAM` | days · days |  | can do | 可以做 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/3 |
| `days.d23.tasks[WX_LOG].produces` | days · days |  | May produce: evidence | 可能产生：证据 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/7 |
| `days.d23.tasks[WX_LOG].ifNone` | days · days |  | No pressure log today. | 今天没有气压记录。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/9 |
| `days.d23.tasks[WX_LOG].barks.CLAIRE` | days · days |  | I’ll compare our pressure readings with the old reports. | 我会把我们的气压读数和旧报告对照一下。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 56/19 |
| `days.d23.tasks[WX_LOG].barks.SAM` | days · days |  | I can keep the readings. Working out what they mean is more Claire’s line. | 读数我可以记。至于这些读数说明什么，更像是 Claire 的活儿。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 74/33 |
| `days.d23.refusals.SEA_CHEST` | days · days |  | Only Marek does specialist engine maintenance. | 只有 Marek 能做专业的主机维护。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 46/19 |
| `days.d23.refusals.MF_RADIO` | days · days |  | Radio: Claire, the Captain or Sam can do it. | 电台：Claire、船长或 Sam 都可以做。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/23 |
| `days.d23.refusals.WX_LOG` | days · days |  | Weather log: the Captain or Claire; Sam can also do it. | 天气记录：船长或 Claire；Sam 也可以。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 55/24 |
| `days.d23.refusals.HOLD2` | days · days |  | Hold 2: Sam leads, Marek does the heavy work, the Captain can assist. | 2 号货舱：Sam 负责，Marek 做重活，船长可以协助。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 69/30 |
| `days.d23.refusals.HOLD2_CAPTAIN_ALONE` | days · days |  | The Captain can only assist in Hold 2. Put Sam or Marek there first. | 船长在 2 号货舱只能协助。请先安排 Sam 或 Marek。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 68/31 |
| `days.d23.refusals.JONAS` | days · days |  | Jonas is asleep after the night watch. He isn’t assigned by day. | Jonas 值完夜班在睡觉，白天不分配任务。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 64/22 |
| `days.d23.wxboard.title` | days · days |  | Today’s weather | 今天的天气 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/5 |
| `days.d23.wxboard.kicker` | days · days |  | Chart table · Claire’s working papers | 海图桌 · Claire 摊开的资料 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 37/18 |
| `days.d23.wxboard.claire` | days · days |  | Claire | Claire |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 6/6 |
| `days.d23.wxboard.intro` | days · days |  | What the crew measured and heard today. Ask Claire about anything you like; nothing has to be opened. | 船员今天测到的和听到的。想了解哪一样，就问 Claire；不问也可以。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 101/35 |
| `days.d23.wxboard.ask_log` | days · days |  | Claire, what does this mean? | Claire，这说明什么？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 28/13 |
| `days.d23.wxboard.ask_radio` | days · days |  | Claire, how relevant is this to us? | Claire，这和我们有多大关系？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/17 |
| `days.d23.wxboard.ask_unknown` | days · days |  | Claire, what don’t we know yet? | Claire，我们还不清楚什么？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/16 |
| `days.d23.wxboard.s1` | days · days |  | What we’ve observed | 我们观察到的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/6 |
| `days.d23.wxboard.s2` | days · days |  | What others are reporting | 别人报告的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/5 |
| `days.d23.wxboard.s3` | days · days |  | What remains uncertain | 还不确定的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/5 |
| `days.d23.wxboard.why` | days · days |  | Why it may matter | 可能有什么影响 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/7 |
| `days.d23.wxboard.limit` | days · days |  | What it doesn’t tell us | 它说明不了的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/6 |
| `days.d23.wxboard.more` | days · days |  | Look closer | 细看 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/2 |
| `days.d23.wxboard.less` | days · days |  | Hide the details | 收起 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/2 |
| `days.d23.wxboard.original` | days · days |  | The card, as written | 卡片原文 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/4 |
| `days.d23.wxboard.readings` | days · days |  | Readings | 读数 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `days.d23.wxboard.origin_h` | days · days |  | Where this comes from | 这份资料从哪来 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/7 |
| `days.d23.wxboard.kinds_h` | days · days |  | Seen, reported or expected? | 是看到的、听说的，还是预计的？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 27/15 |
| `days.d23.wxboard.fc_tag` | days · days |  | his estimate | 他的估计 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/4 |
| `days.d23.wxboard.extra` | days · days |  | Claire’s note, not on the card | Claire 的批注，卡上没有 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/15 |
| `days.d23.wxboard.tags.observed` | days · days |  | measured or seen by our crew | 我们船员测到或看到的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 28/10 |
| `days.d23.wxboard.tags.reported` | days · days |  | seen and reported by someone else | 别人看到后报给我们的 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/10 |
| `days.d23.wxboard.tags.inferred` | days · days |  | a forecast or an estimate | 预报或估计 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/5 |
| `days.d23.wxboard.tags.unknown` | days · days |  | not known | 不知道 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/3 |
| `days.d23.wxboard.tags.note` | days · days |  | about the call | 关于这次通话 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/6 |
| `days.d23.wxboard.kshort.unknown` | days · days |  | not known | 不知道 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/3 |
| `days.d23.wxboard.no_log` | days · days |  | No pressure log was kept today. | 今天没有人记气压。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/9 |
| `days.d23.wxboard.no_log_say` | days · days |  | So there’s no trend of our own to look at, and I won’t guess one. | 所以我们没有自己的趋势可看，我也不会去猜一个出来。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 65/25 |
| `days.d23.wxboard.no_radio` | days · days |  | Nobody out there was heard today: no ship, no coast station. | 今天没有听到外面的任何报告：没有船，也没有岸台。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 60/24 |
| `days.d23.wxboard.no_radio_say` | days · days |  | So there’s no report from further out to set beside anything else. | 所以没有更远处的报告可以拿来对照。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 66/17 |
| `days.d23.wxboard.hpa` | days · days |  | hPa | 百帕 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 3/2 |
| `days.d23.wxboard.time` | days · days |  | Time | 时间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 4/2 |
| `days.d23.wxboard.pressure` | days · days |  | Pressure | 气压 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `days.d23.wxboard.humidity` | days · days |  | Humidity | 湿度 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `days.d23.wxboard.chart_alt` | days · days |  | Pressure readings: {list}. | 气压读数：{list}。 |  |  | {list} |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 |
| `days.d23.wxboard.chart_missed` | days · days |  | {t} missed (no reading) | {t} 漏记（没有读数） |  |  | {t} |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/12 |
| `days.d23.wxboard.compare` | days · days |  | Put the log and the report side by side | 把记录和报告并排看 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/9 |
| `days.d23.wxboard.compare_off` | days · days |  | Hide the comparison | 收起对照 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/4 |
| `days.d23.wxboard.compare_h` | days · days |  | Side by side | 并排对照 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/4 |
| `days.d23.wxboard.not_in` | days · days |  | not in this source | 这个来源里没有 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 18/7 |
| `days.d23.wxboard.rows.where` | days · days |  | Where | 地点 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 5/2 |
| `days.d23.wxboard.rows.pressure` | days · days |  | Pressure | 气压 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 8/2 |
| `days.d23.wxboard.rows.sea` | days · days |  | Sea | 海况 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 3/2 |
| `days.d23.wxboard.rows.wind` | days · days |  | Wind | 风 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 4/1 |
| `days.d23.wxboard.rows.visibility` | days · days |  | Visibility | 能见度 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/3 |
| `days.d23.wxboard.rows.ahead` | days · days |  | Looking ahead | 往后看 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/3 |
| `days.d23.wxboard.unknown_say` | days · days |  | These are open questions, not warnings. Nobody can answer them yet. | 这些是还没有答案的问题，不是警告。现在谁也回答不了。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 67/26 |
| `days.d23.wxboard.closing` | days · days |  | That’s what we have, Captain. Your call at six. | 我们手上就这些，船长。六点由你来定。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 47/18 |
| `days.d23.wxboard.continue` | days · days |  | Continue to Point Meridian | 去 Meridian 岬 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 |
| `days.d23.wxboard.continue_help` | days · days |  | Nothing here has to be opened. The route is chosen at 18:00. | 这里的东西不用都打开。航线在 18:00 选。 |  |  |  | 18:00 | content/day23.js · 223d04b | review status not recorded in the repository | 60/23 |
| `days.d23.wxboard.fax_note` | days · days |  | Not used here: the gale warning taped by the radio is for Haldor South and was valid until Day 21, 1800Z. | 这里没有用到：电台旁贴着的大风警报是 Haldor 南部海区的，有效期到第 21 天 1800Z。 |  |  |  | 21 & 1800 | content/day23.js · 223d04b | review status not recorded in the repository | 105/49 |
| `days.d23.wxboard.terms.hpa.label` | days · days |  | What is hPa? | “百帕”是什么？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/8 |
| `days.d23.wxboard.terms.hpa.text` | days · days |  | hPa (hectopascal) is the unit our barometer reads air pressure in. Around 1013 is about average at sea level. The number on its own matters less than which way it is moving. | 百帕（hPa）是气压表读气压用的单位。海平面上一般在 1013 左右。单看一个数字没多大意义，要看它往哪个方向走。 |  |  |  | 1013 | content/day23.js · 223d04b | review status not recorded in the repository | 173/57 |
| `days.d23.wxboard.terms.wind.label` | days · days |  | What does “NW 4 → 5” mean? | “西北风 4 → 5 级”是什么意思？ |  |  |  | 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 26/19 |
| `days.d23.wxboard.terms.wind.text` | days · days |  | Wind from the north-west, on the Beaufort scale: 4 is a moderate breeze, 5 a fresh breeze. Stronger than this morning, but not a gale. | 风从西北方向吹来，按蒲福风级算：4 级是和风，5 级是清劲风。比早上大，但还不是大风。 |  |  |  | 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 134/43 |
| `days.d23.wxboard.terms.swell.label` | days · days |  | What is swell? | “涌浪”是什么？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/8 |
| `days.d23.wxboard.terms.swell.text` | days · days |  | Swell is long, rolling waves sent out by wind somewhere else. It travels a long way from the wind that made it, so a ship can roll even where the wind is light. | 涌浪是别处的风推出来的长浪，一路滚过来。它能走很远，所以就算这里风不大，船也可能晃得厉害。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 160/45 |
| `days.d23.wxboard.terms.forecast.label` | days · days |  | Observation or forecast? | 观察和预报有什么不同？ |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/11 |
| `days.d23.wxboard.terms.forecast.text` | days · days |  | An observation is what someone measured or saw, at that time and place. A forecast or an estimate is a judgement about later. Both can be useful; only the first has already happened. | 观察是某人在当时、当地测到或看到的情况。预报或估计是对以后的判断。两者都有用，但只有观察是已经发生的事。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 182/52 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.name` | days · days |  | Pressure log · Claire | 气压记录 · Claire |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/13 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.chart_note` | days · days |  | steady fall (C.) | 稳定下降（C.） |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/8 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.key` | days · days |  | Our barometer fell steadily from 09:00 to 13:00, and the air got damper. | 从 09:00 到 13:00，我们的气压一直在稳稳地降，空气也更潮了。 |  |  |  | 09:00 & 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 72/36 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.say` | days · days |  | See how the pressure keeps falling? That usually means the weather is changing. It’s a steady fall, not a plunge. | 看到气压一路往下走了吗？这通常说明天气在变。是稳稳地往下，不是一下子跳水。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/37 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.why` | days · days |  | If the change carries on, tomorrow’s sea and visibility may not be like today’s. | 如果一直这样变下去，明天的海况和能见度可能跟今天不一样。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/28 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.limit` | days · days |  | Where the weather is heading, when the sea gets rough, or how rough. Damp air makes fog more likely, not certain. | 天气往哪儿走、什么时候起浪、浪会多大。空气潮只是让起雾的可能大一些，不是一定。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/39 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.lines[0].text` | days · days |  | Three readings, 09:00 to 13:00: 1015.6 → 1014.7 → 1013.8 hPa; humidity 79% → 86%. | 三次读数，09:00 到 13:00：1015.6 → 1014.7 → 1013.8 百帕；湿度 79% → 86%。 |  |  |  | 09:00 & 13:00 & 1015.6 & 1014.7 & 1013.8 h & 79% & 86% | content/day23.js · 223d04b | review status not recorded in the repository | 81/60 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.lines[1].text` | days · days |  | Wind NW 4, freshening to 5 by 13:00. | 西北风 4 级，到 13:00 增强到 5 级。 |  |  |  | 4 & 5 & 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 36/24 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.lines[2].text` | days · days |  | Claire’s estimate: a steady fall, a little under 1 hPa every two hours. The weather system is getting closer. | Claire 的估计：气压稳定下降，每两小时略少于 1 百帕。天气系统在靠近。 |  |  |  | 1 h | content/day23.js · 223d04b | review status not recorded in the repository | 109/39 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.lines[3].text` | days · days |  | Where and when the worst weather arrives. Buoy 44-North is still silent. | 最糟的天气会在哪里、什么时候到。44-North 号浮标仍然没有数据。 |  |  |  | 44 | content/day23.js · 223d04b | review status not recorded in the repository | 72/35 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.cmp.where[1]` | days · days |  | Here, aboard | 这里，船上 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/5 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.cmp.pressure[1]` | days · days |  | 1015.6 → 1013.8 hPa | 1015.6 → 1013.8 百帕 |  |  |  | 1015.6 & 1013.8 h | content/day23.js · 223d04b | review status not recorded in the repository | 19/18 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.cmp.wind[1]` | days · days |  | NW 4, freshening to 5 | 西北风 4 级，增强到 5 级 |  |  |  | 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 21/15 |
| `days.d23.wxboard.sources.EV_WX_CLAIRE.cmp.ahead[1]` | days · days |  | System getting closer (Claire’s estimate) | 天气系统在靠近（Claire 的估计） |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 41/19 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.name` | days · days |  | Pressure log · Captain | 气压记录 · 船长 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/9 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.key` | days · days |  | Your barometer readings fell from 09:00 to 13:00, and the air got damper. | 从 09:00 到 13:00，你记的气压一直在降，空气也更潮了。 |  |  |  | 09:00 & 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 73/33 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.say` | days · days |  | Your log has the numbers only. Reading them: the pressure keeps falling, steadily, and that usually means the weather is changing. | 你的记录上只有数字。照这些数字看：气压一直在稳稳地降，这通常说明天气在变。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 130/37 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.why` | days · days |  | If the change carries on, tomorrow’s sea and visibility may not be like today’s. | 如果一直这样变下去，明天的海况和能见度可能跟今天不一样。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/28 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.limit` | days · days |  | Where the weather is heading, when the sea gets rough, or how rough. Damp air makes fog more likely, not certain. | 天气往哪儿走、什么时候起浪、浪会多大。空气潮只是让起雾的可能大一些，不是一定。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 113/39 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.lines[0].text` | days · days |  | Three readings, 09:00 to 13:00: 1015.6 → 1014.7 → 1013.8 hPa; humidity 79% → 86%. | 三次读数，09:00 到 13:00：1015.6 → 1014.7 → 1013.8 百帕；湿度 79% → 86%。 |  |  |  | 09:00 & 13:00 & 1015.6 & 1014.7 & 1013.8 h & 79% & 86% | content/day23.js · 223d04b | review status not recorded in the repository | 81/60 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.lines[1].text` | days · days |  | Wind NW 4 → 5. | 西北风 4 → 5 级。 |  |  |  | 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 14/12 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.lines[2].text` | days · days |  | Measurements only: no estimate was written on this log. | 只有测量：这份记录上没有写估计。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 55/16 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.lines[3].text` | days · days |  | Where and when the worst weather arrives. | 最糟的天气会在哪里、什么时候到。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 41/16 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.cmp.where[1]` | days · days |  | Here, aboard | 这里，船上 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/5 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.cmp.pressure[1]` | days · days |  | 1015.6 → 1013.8 hPa | 1015.6 → 1013.8 百帕 |  |  |  | 1015.6 & 1013.8 h | content/day23.js · 223d04b | review status not recorded in the repository | 19/18 |
| `days.d23.wxboard.sources.EV_WX_CAPTAIN.cmp.wind[1]` | days · days |  | NW 4 → 5 | 西北风 4 → 5 级 |  |  |  | 4 & 5 | content/day23.js · 223d04b | review status not recorded in the repository | 8/11 |
| `days.d23.wxboard.sources.EV_WX_SAM.name` | days · days |  | Pressure log · Sam | 气压记录 · Sam |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 18/10 |
| `days.d23.wxboard.sources.EV_WX_SAM.key` | days · days |  | Sam’s readings fell from 09:00 to 13:00, and the air got damper. He missed 11:00 and took a reading at 11:40. | 从 09:00 到 13:00，Sam 记的气压在降，空气也更潮了。他漏了 11:00 那次，在 11:40 测了一次。 |  |  |  | 09:00 & 13:00 & 11:00 & 11:40 | content/day23.js · 223d04b | review status not recorded in the repository | 109/60 |
| `days.d23.wxboard.sources.EV_WX_SAM.say` | days · days |  | The gap doesn’t change the direction: it’s still down. It only makes it harder to say whether the fall sped up before noon. | 中间漏了一次，不影响方向：还是往下。只是不好判断中午前是不是降得更快了。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 123/36 |
| `days.d23.wxboard.sources.EV_WX_SAM.why` | days · days |  | Falling pressure usually means the weather is changing. If it carries on, tomorrow may not be like today. | 气压下降通常说明天气在变。如果一直这样，明天可能跟今天不一样。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 105/31 |
| `days.d23.wxboard.sources.EV_WX_SAM.limit` | days · days |  | What the pressure was at 11:00. And, like any log, where the weather is heading, or when. | 11:00 时气压是多少。还有，跟任何记录一样，天气往哪儿走、什么时候到。 |  |  |  | 11:00 | content/day23.js · 223d04b | review status not recorded in the repository | 89/37 |
| `days.d23.wxboard.sources.EV_WX_SAM.lines[0].text` | days · days |  | Readings at 09:00, 11:40 and 13:00: 1015.6 → 1014.4 → 1013.8 hPa; humidity 79% → 86%. | 09:00、11:40 和 13:00 的读数：1015.6 → 1014.4 → 1013.8 百帕；湿度 79% → 86%。 |  |  |  | 09:00 & 11:40 & 13:00 & 1015.6 & 1014.4 & 1013.8 h & 79% & 86% | content/day23.js · 223d04b | review status not recorded in the repository | 85/65 |
| `days.d23.wxboard.sources.EV_WX_SAM.lines[1].text` | days · days |  | The 11:00 reading was missed (“missed, sorry”). Nothing was recorded for it. | 11:00 那次漏记了（“漏记了，抱歉”）。那一格没有任何记录。 |  |  |  | 11:00 | content/day23.js · 223d04b | review status not recorded in the repository | 76/32 |
| `days.d23.wxboard.sources.EV_WX_SAM.lines[2].text` | days · days |  | “Wind seems stronger?” (Sam’s impression; no wind force noted). | “风好像变大了？”（Sam 的感觉，没记风力等级）。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 63/26 |
| `days.d23.wxboard.sources.EV_WX_SAM.lines[3].text` | days · days |  | Even with the gap, the readings point the same way: down. | 即使中间有空缺，读数还是指向同一个方向：往下。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 57/23 |
| `days.d23.wxboard.sources.EV_WX_SAM.lines[4].text` | days · days |  | Whether the fall sped up around midday: there is no 11:00 reading. | 中午前后是不是降得更快：没有 11:00 的读数，看不出来。 |  |  |  | 11:00 | content/day23.js · 223d04b | review status not recorded in the repository | 66/30 |
| `days.d23.wxboard.sources.EV_WX_SAM.cmp.where[1]` | days · days |  | Here, aboard | 这里，船上 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/5 |
| `days.d23.wxboard.sources.EV_WX_SAM.cmp.pressure[1]` | days · days |  | 1015.6 → 1013.8 hPa | 1015.6 → 1013.8 百帕 |  |  |  | 1015.6 & 1013.8 h | content/day23.js · 223d04b | review status not recorded in the repository | 19/18 |
| `days.d23.wxboard.sources.EV_WX_SAM.cmp.wind[1]` | days · days |  | “Seems stronger?” | “好像变大了？” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/8 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.name` | days · days |  | Radio · 13:10 · F/V Northern Star · Claire | 电台 · 13:10 · 渔船 Northern Star 号 · Claire |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 42/40 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.radio` | days · days |  | F/V NORTHERN STAR | 渔船 NORTHERN STAR 号 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/18 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.key` | days · days |  | The Northern Star, about 60 miles north-west of us, has a 2-metre swell from the north-west. Their barometer is down 4 hPa since dawn. | Northern Star 号在我们西北方约 60 海里，那边有两米高的西北涌浪。他们的气压表从黎明起降了 4 百帕。 |  |  |  | 60 m & 2 & 4 h | content/day23.js · 223d04b | review status not recorded in the repository | 134/59 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.fc` | days · days |  | Their skipper expects 3 metres offshore by tomorrow evening. | 对方船长估计明天傍晚外海会到 3 米。 |  |  |  | 3 m | content/day23.js · 223d04b | review status not recorded in the repository | 60/19 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.say` | days · days |  | That’s what they are seeing out there, right now. It isn’t a measurement of our route. The three metres is his estimate. We’ll hear from them again at half past six tomorrow. | 这是他们那边现在看到的情况，不是在我们航线上测的。三米是他的估计。明早六点半我们还会再跟他们通一次电台。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 174/52 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.why` | days · days |  | It shows the sea is already building somewhere north-west of us, and there’s someone to check with in the morning. | 说明西北方向已经有浪在起来了，而且明早有人可以再问一次。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 114/28 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.limit` | days · days |  | Whether that sea reaches our route, or when. | 那边的浪会不会到我们的航线上，什么时候到。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/21 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[0].text` | days · days |  | About 60 miles north-west of us, hauling gear. | 在我们西北方约 60 海里处起网。 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 46/17 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[1].text` | days · days |  | Swell from NW, 2 m now. | 西北涌浪，目前 2 米。 |  |  |  | 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 23/12 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[2].text` | days · days |  | Their barometer down 4 hPa since dawn. | 他们的气压表从黎明起降了 4 百帕。 |  |  |  | 4 h | content/day23.js · 223d04b | review status not recorded in the repository | 38/18 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[3].text` | days · days |  | The skipper expects 3 m offshore by tomorrow evening (his estimate). | 对方船长估计明天傍晚外海会到 3 米（他的估计）。 |  |  |  | 3 m | content/day23.js · 223d04b | review status not recorded in the repository | 68/25 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[4].text` | days · days |  | Agreed: radio check-in tomorrow, 06:30 ST. | 约定：明天船时 06:30 电台联络。 |  |  |  | 06:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 42/19 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.lines[5].text` | days · days |  | How much of this we will meet: they are about 60 miles north-west, not on our route. | 我们会遇到多少：他们在我们西北方约 60 海里，不在我们的航线上。 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 84/33 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.cmp.where[1]` | days · days |  | About 60 miles NW | 西北方约 60 海里 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 17/10 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.cmp.pressure[1]` | days · days |  | Their barometer down 4 hPa since dawn | 他们的气压表从黎明起降了 4 百帕 |  |  |  | 4 h | content/day23.js · 223d04b | review status not recorded in the repository | 37/17 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.cmp.sea[1]` | days · days |  | NW swell 2 m now | 西北涌浪，目前 2 米 |  |  |  | 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 16/11 |
| `days.d23.wxboard.sources.EV_RADIO_CLAIRE.cmp.ahead[1]` | days · days |  | Skipper expects 3 m offshore by tomorrow evening | 对方船长估计明天傍晚外海会到 3 米 |  |  |  | 3 m | content/day23.js · 223d04b | review status not recorded in the repository | 48/18 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.name` | days · days |  | Radio · 13:10 · F/V Northern Star · Captain | 电台 · 13:10 · 渔船 Northern Star 号 · 船长 |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 43/36 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.radio` | days · days |  | F/V NORTHERN STAR | 渔船 NORTHERN STAR 号 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/18 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.key` | days · days |  | The Northern Star, about 60 miles north-west of us: swell 2 metres from the north-west and building, their barometer falling since dawn. | Northern Star 号在我们西北方约 60 海里：西北涌浪两米，还在变大，他们的气压从黎明起一直在降。 |  |  |  | 60 m & 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 136/55 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.say` | days · days |  | You heard it yourself: a general warning. No figures for their barometer, no forecast, and they’re not on our route. | 你亲耳听到的：只算是个大致提醒。没有他们的气压数字，没有预报，而且他们不在我们的航线上。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 116/44 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.why` | days · days |  | It shows the sea is building somewhere north-west of us. | 说明西北方向有浪在起来。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 56/12 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.limit` | days · days |  | How fast it’s building, or whether it reaches our route. No next call was arranged. | 浪长得多快，会不会到我们的航线上。也没约下次通话。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 83/25 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.lines[0].text` | days · days |  | About 60 miles north-west of us. | 在我们西北方约 60 海里处。 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 32/15 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.lines[1].text` | days · days |  | Swell from NW, 2 m now, building. | 西北涌浪，目前 2 米，还在增大。 |  |  |  | 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 33/17 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.lines[2].text` | days · days |  | Their barometer falling since dawn. | 他们的气压表从黎明起一直在降。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 35/15 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.lines[3].text` | days · days |  | The skipper was busy hauling; no time to talk again. | 对方船长忙着起网，没时间再约下次通话。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 52/19 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.lines[4].text` | days · days |  | Their barometer figures, and how much of this we will meet: they are about 60 miles north-west, not on our route. | 他们的气压读数是多少，以及我们会遇到多少：他们在我们西北方约 60 海里，不在我们的航线上。 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 113/46 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.cmp.where[1]` | days · days |  | About 60 miles NW | 西北方约 60 海里 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 17/10 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.cmp.pressure[1]` | days · days |  | Their barometer falling since dawn | 他们的气压表从黎明起一直在降 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 34/14 |
| `days.d23.wxboard.sources.EV_RADIO_CAPTAIN.cmp.sea[1]` | days · days |  | NW swell 2 m now, building | 西北涌浪，目前 2 米，还在增大 |  |  |  | 2 m | content/day23.js · 223d04b | review status not recorded in the repository | 26/16 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.name` | days · days |  | Radio · 12:40 · coast station · Sam | 电台 · 12:40 · 岸台 · Sam |  |  |  | 12:40 | content/day23.js · 223d04b | review status not recorded in the repository | 35/21 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.radio` | days · days |  | COAST STATION | 岸台 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/2 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.fc` | days · days |  | “Moderate, becoming rough in outer waters later.” | “中浪，外海稍后转大浪。” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 49/13 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.key` | days · days |  | The coast station’s routine broadcast at 12:40. It also said: “Visibility good.” | 这是岸台 12:40 的例行广播。里面还说：“能见度良好。” |  |  |  | 12:40 | content/day23.js · 223d04b | review status not recorded in the repository | 80/30 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.say` | days · days |  | That’s a forecast for a big stretch of sea. Useful for the big picture: rougher water further out, later. But “later” has no time, and it doesn’t mention Point Meridian. | 这是一大片海域的预报。看大势有用：外面稍后浪会大。但“稍后”没说是什么时候，也没提到 Meridian 岬。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 169/54 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.why` | days · days |  | It’s the only word today about the wider area, and it points to rougher water further out. | 这是今天唯一一条关于整个海区的消息，它说外面的浪会变大。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 90/28 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.limit` | days · days |  | When “later” is, or whether fog forms in the Sound. “Visibility good” was said at 12:40; it isn’t a promise about tonight. | “稍后”是什么时候，海峡里会不会起雾。“能见度良好”是 12:40 说的，不代表今晚。 |  |  |  | 12:40 | content/day23.js · 223d04b | review status not recorded in the repository | 122/43 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.lines[0].text` | days · days |  | Sam couldn’t raise any ships. | Sam 没联系上任何船。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/12 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.lines[1].text` | days · days |  | Routine broadcast: “Moderate, becoming rough in outer waters later.” | 例行广播：“中浪，外海稍后转大浪。” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 68/18 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.lines[2].text` | days · days |  | Same broadcast: “Visibility good.” | 同一条广播：“能见度良好。” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 34/14 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.lines[3].text` | days · days |  | No time given for “later”. | 没说“稍后”是什么时候。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.lines[4].text` | days · days |  | Nothing in it is specific to Point Meridian. | 里面没有专门说到 Meridian 岬的内容。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/23 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.cmp.where[1]` | days · days |  | The coast station’s forecast area | 岸台的预报海域 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 33/7 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.cmp.sea[1]` | days · days |  | “Moderate, becoming rough in outer waters later” | “中浪，外海稍后转大浪” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 48/12 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.cmp.visibility[1]` | days · days |  | “Visibility good” | “能见度良好” |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/7 |
| `days.d23.wxboard.sources.EV_RADIO_SAM.cmp.ahead[1]` | days · days |  | No time given for “later” | 没说“稍后”是什么时候 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/11 |
| `days.d23.wxboard.unknown.timing` | days · days |  | When the weather turns, and how rough the open sea gets. | 什么时候变天，外海的浪会有多大。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 56/16 |
| `days.d23.wxboard.unknown.buoy` | days · days |  | Buoy 44-North is still silent, so there’s less to check any of this against. | 44-North 号浮标还是没有动静，能拿来对照的东西更少。 |  |  |  | 44 | content/day23.js · 223d04b | review status not recorded in the repository | 76/30 |
| `days.d23.wxboard.unknown.fog` | days · days |  | Whether fog forms in Sherrard Sound. It’s possible, but nobody has seen any. | Sherrard 海峡会不会起雾。有可能，但谁也没看到。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 76/28 |
| `days.d23.wxboard.unknown.ns_here` | days · days |  | Whether the sea the Northern Star sees, about 60 miles north-west, is what we’ll meet. | Northern Star 号那边（西北方约 60 海里）的海况，是不是我们会遇到的。 |  |  |  | 60 m | content/day23.js · 223d04b | review status not recorded in the repository | 86/43 |
| `days.d23.wxboard.unknown.later` | days · days |  | What “later” means in the coast station’s forecast. | 岸台预报里的“稍后”是什么时候。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 51/16 |
| `days.d23.wxboard.unknown.no_log` | days · days |  | Our own pressure trend: nobody kept a log today. | 我们自己的气压趋势：今天没人记。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 48/16 |
| `days.d23.wxboard.unknown.no_radio` | days · days |  | What it’s like further out: nobody was heard today. | 更远处是什么情况：今天没听到任何报告。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 51/19 |
| `days.d23.cargo.UNCHANGED` | days · days |  | Not inspected today. Condition of Hold 2 unknown. | 今天没有检查。2 号货舱状况不明。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 49/17 |
| `days.d23.cargo.CHECKED` | days · days |  | Checked. Supports holding, straps at normal tension; nothing had moved. | 已检查。支架牢固，绑带张力正常；没有任何移动。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 71/23 |
| `days.d23.cargo.CHECKED_FITTINGS` | days · days |  | Marek checked the supports’ deck fittings and strap tensioners: tight. Instrument crates not opened. | Marek 检查了支架的甲板固定件和绑带紧固器：都是紧的。仪器箱没有打开。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 100/37 |
| `days.d23.cargo.FITTINGS_RESECURED` | days · days |  | About 6 mm of side-to-side movement found at a rack 3 support. Marek refastened the deck fitting and re-tightened the tensioners. Instrument crates not opened. | 3 号货架的一个支架发现约 6 毫米的左右晃动。Marek 重新紧固了甲板固定件，拧紧了紧固器。仪器箱没有打开。 |  |  |  | 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 159/56 |
| `days.d23.cargo.HAND_TIGHTENED` | days · days |  | About 6 mm of side-to-side movement found at a rack 3 support. Tensioners hand-tightened; the deck fitting still needs tools. Not fully secured. | 3 号货架的一个支架发现约 6 毫米的左右晃动。紧固器已用手拧紧；甲板固定件仍需要工具。还没有完全固定。 |  |  |  | 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 144/52 |
| `days.d23.cargo.HAND_TIGHTENED_LASHED` | days · days |  | About 6 mm of side-to-side movement found at a rack 3 support. Tensioners hand-tightened and one lashing added; the deck fitting still needs tools. Not fully secured. | 3 号货架的一个支架发现约 6 毫米的左右晃动。紧固器已用手拧紧，并加了一道绑扎；甲板固定件仍需要工具。还没有完全固定。 |  |  |  | 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 166/60 |
| `days.d23.cargo.RESECURED` | days · days |  | About 6 mm of side-to-side movement found at a rack 3 support. Re-secured: deck fitting refastened, tensioners re-tightened, extra lashing. | 3 号货架的一个支架发现约 6 毫米的左右晃动。已重新加固：甲板固定件重新紧固，紧固器重新拧紧，并加了绑扎。 |  |  |  | 6 mm & 3 | content/day23.js · 223d04b | review status not recorded in the repository | 139/54 |
| `days.d23.text.nobody` | days · days |  | Nobody assigned. | 没有安排人。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/6 |
| `days.d23.text.wx_done` | days · days |  | Pressure log finished after the 13:00 reading. | 13:00 读数之后，气压记录已完成。 |  |  |  | 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 46/19 |
| `days.d23.text.radio_CLAIRE` | days · days |  | Claire reached F/V Northern Star at 13:10. | Claire 在 13:10 联系上了渔船 Northern Star 号。 |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 42/38 |
| `days.d23.text.radio_CAPTAIN` | days · days |  | You reached F/V Northern Star at 13:10. | 你在 13:10 联系上了渔船 Northern Star 号。 |  |  |  | 13:10 | content/day23.js · 223d04b | review status not recorded in the repository | 39/32 |
| `days.d23.text.radio_SAM` | days · days |  | Sam couldn’t raise any ships. He logged the coast station broadcast. | Sam 没联系上任何船，记下了岸台的广播。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 68/21 |
| `days.d23.text.commit_radio` | days · days |  | Day 24, 06:30 ST: scheduled radio check-in with F/V Northern Star. | 第 24 天，船时 06:30：与渔船 Northern Star 号约定的电台联络。 |  |  |  | 24 & 06:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 66/43 |
| `days.d23.text.h2_none` | days · days |  | Nobody assigned. Hold 2 has not been opened. | 没有安排人。2 号货舱没有打开。 |  |  |  | 2 h | content/day23.js · 223d04b | review status not recorded in the repository | 44/16 |
| `days.d23.text.h2_team_slack` | days · days |  | Sam and Marek found a loose support and re-secured it. | Sam 和 Marek 发现一个支架松动，已重新加固。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 54/27 |
| `days.d23.text.h2_team_ok` | days · days |  | Sam and Marek checked every support, strap and fitting. Nothing loose. | Sam 和 Marek 检查了每个支架、绑带和固定件。没有松动。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 70/32 |
| `days.d23.text.h2_marek_slack` | days · days |  | Marek found a loose support and refastened it. | Marek 发现一个支架松动，已重新紧固。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 46/21 |
| `days.d23.text.h2_marek_ok` | days · days |  | Marek checked the fittings and tensioners. All tight. | Marek 检查了固定件和紧固器。都是紧的。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 53/22 |
| `days.d23.text.h2_found` | days · days |  | Sam found a loose support at 13:50. Hand-tightened only. | 13:50，Sam 发现一个支架松动。只用手拧紧了。 |  |  |  | 13:50 | content/day23.js · 223d04b | review status not recorded in the repository | 56/26 |
| `days.d23.text.rp_h2_found` | days · days |  | Sam found a loose support at 13:50. | 13:50，Sam 发现一个支架松动。 |  |  |  | 13:50 | content/day23.js · 223d04b | review status not recorded in the repository | 35/19 |
| `days.d23.text.rp_h2_hand` | days · days |  | Strap tensioners hand-tightened; the deck fitting still needs tools. | 绑带紧固器已用手拧紧；甲板固定件还需要工具。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 68/22 |
| `days.d23.text.rp_h2_hand_only` | days · days |  | Hand-tightened only. | 只用手拧紧了。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/7 |
| `days.d23.text.h2_ok` | days · days |  | Every support and strap checked. Nothing loose. | 每个支架和绑带都检查过了。没有松动。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 47/18 |
| `days.d23.text.sc_mid_1` | days · days |  | Stage 1 · seawater filter: cleaned and refitted. | 第一步 · 海水滤网：已清洗装回。 |  |  |  | 1 | content/day23.js · 223d04b | review status not recorded in the repository | 48/17 |
| `days.d23.text.sc_mid_2` | days · days |  | Stage 2 · cooling-flow check: this afternoon. | 第二步 · 检查冷却水流量：下午进行。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 45/19 |
| `days.d23.text.sc_stage1_done` | days · days |  | Stage 1 · seawater filter: cleaned and refitted. | 第一步 · 海水滤网：已清洗装回。 |  |  |  | 1 | content/day23.js · 223d04b | review status not recorded in the repository | 48/17 |
| `days.d23.text.sc_stage2_done` | days · days |  | Stage 2 · cooling flow: checked, finished at 17:10. | 第二步 · 冷却水流量：已检查，17:10 完成。 |  |  |  | 2 & 17:10 | content/day23.js · 223d04b | review status not recorded in the repository | 51/25 |
| `days.d23.text.sc_stage2_interrupted` | days · days |  | Stage 2 · cooling flow: not checked. Marek moved to Hold 2 at 14:10. | 第二步 · 冷却水流量：没有检查。Marek 在 14:10 被调到 2 号货舱。 |  |  |  | 2 & 14:10 | content/day23.js · 223d04b | review status not recorded in the repository | 68/41 |
| `days.d23.text.sc_none` | days · days |  | Not started: filter not cleaned, cooling flow not checked. | 没有开始：滤网没清洗，冷却水流量没检查。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 58/20 |
| `days.d23.text.st_none` | days · days |  | Not assigned today | 今天没有安排 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 18/6 |
| `days.d23.text.st_h2_none` | days · days |  | Not inspected | 没有检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/4 |
| `days.d23.text.st_h2_on` | days · days |  | Inspection under way | 正在检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/4 |
| `days.d23.text.st_h2_done` | days · days |  | Inspection finished | 检查已结束 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/5 |
| `days.d23.text.st_h2_secure` | days · days |  | Securing incomplete | 加固未完成 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/5 |
| `days.d23.text.st_sc_none` | days · days |  | Not started | 没有开始 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 11/4 |
| `days.d23.text.st_sc_on` | days · days |  | Stage 1 done | 第一步已完成 |  |  |  | 1 | content/day23.js · 223d04b | review status not recorded in the repository | 12/6 |
| `days.d23.text.st_sc_done` | days · days |  | Both stages done | 两步都已完成 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/6 |
| `days.d23.text.st_sc_int` | days · days |  | Stopped after stage 1 | 第一步后中止 |  |  |  | 1 | content/day23.js · 223d04b | review status not recorded in the repository | 21/6 |
| `days.d23.text.risk_h` | days · days |  | Risk | 风险 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 4/2 |
| `days.d23.text.risk_h2_UNCHANGED` | days · days |  | Support condition unknown | 支架状况不明 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/6 |
| `days.d23.text.risk_h2_CHECKED` | days · days |  | Nothing loose found | 没有发现松动 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/6 |
| `days.d23.text.risk_h2_CHECKED_FITTINGS` | days · days |  | Fittings tight · instruments not opened | 固定件是紧的 · 仪器箱没有打开 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/16 |
| `days.d23.text.risk_h2_FITTINGS_RESECURED` | days · days |  | Loose support re-secured · instruments not opened | 松动的支架已重新固定 · 仪器箱没有打开 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 49/20 |
| `days.d23.text.risk_h2_HAND_TIGHTENED` | days · days |  | Support not fully secured | 支架没有完全固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/8 |
| `days.d23.text.risk_h2_HAND_TIGHTENED_LASHED` | days · days |  | Support not fully secured | 支架没有完全固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 25/8 |
| `days.d23.text.risk_h2_RESECURED` | days · days |  | Loose support re-secured | 松动的支架已重新固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/10 |
| `days.d23.text.risk_sc_none` | days · days |  | Engine maintenance outstanding | 主机维护还没做 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/7 |
| `days.d23.text.risk_sc_open` | days · days |  | Cooling flow not checked | 冷却水流量没有检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/9 |
| `days.d23.text.risk_sc_done` | days · days |  | Filter cleaned · cooling flow checked | 滤网已清洗 · 冷却水流量已检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 37/16 |
| `days.d23.text.wx_result` | days · days |  | Pressure log kept from 09:00 to 13:00. | 09:00 至 13:00 的气压记录已完成。 |  |  |  | 09:00 & 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 38/23 |
| `days.d23.text.radio_result` | days · days |  | Radio report logged. | 电台报告已记录。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/8 |
| `days.d23.text.not_done` | days · days |  | Not done today. | 今天没有做。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 15/6 |
| `days.d23.text.ctx_cargo` | days · days |  | Hold 2 cargo supports | 2 号货舱的货物支架 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 21/10 |
| `days.d23.text.ctx_cargo_UNCHANGED` | days · days |  | Not inspected | 没有检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/4 |
| `days.d23.text.ctx_cargo_CHECKED` | days · days |  | Checked: nothing loose | 已检查：没有松动 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/8 |
| `days.d23.text.ctx_cargo_CHECKED_FITTINGS` | days · days |  | Checked by Marek: tight · instruments not opened | Marek 检查过：都是紧的 · 仪器箱没有打开 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 48/24 |
| `days.d23.text.ctx_cargo_FITTINGS_RESECURED` | days · days |  | Loose support found and re-secured by Marek · instruments not opened | 发现支架松动，Marek 已重新固定 · 仪器箱没有打开 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 68/28 |
| `days.d23.text.ctx_cargo_HAND_TIGHTENED` | days · days |  | Loose support found · not fully secured | 发现支架松动 · 还没有完全固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/16 |
| `days.d23.text.ctx_cargo_HAND_TIGHTENED_LASHED` | days · days |  | Loose support found · not fully secured | 发现支架松动 · 还没有完全固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/16 |
| `days.d23.text.ctx_cargo_RESECURED` | days · days |  | Loose support found and re-secured | 发现支架松动，已重新固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 34/12 |
| `days.d23.text.ctx_engine` | days · days |  | Engine cooling (sea-chest) | 主机冷却（海底门） |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 |
| `days.d23.text.ctx_engine_COMPLETED` | days · days |  | Maintenance complete: filter cleaned, cooling flow checked | 维护完成：滤网已清洗，冷却水流量已检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 58/19 |
| `days.d23.text.ctx_engine_INTERRUPTED` | days · days |  | Maintenance incomplete: filter cleaned, cooling flow not checked | 维护未完成：滤网已清洗，冷却水流量没有检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 64/21 |
| `days.d23.text.ctx_engine_PENDING` | days · days |  | Maintenance not done | 没有维护 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/4 |
| `days.d23.text.ctx_weather` | days · days |  | Weather information | 天气信息 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 19/4 |
| `days.d23.text.ctx_wx_full` | days · days |  | Own pressure log (falling) · report from the Northern Star | 我们自己的气压记录（在下降）· Northern Star 号的报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 58/34 |
| `days.d23.text.ctx_wx_log_coast` | days · days |  | Own pressure log (falling) · coast station broadcast | 我们自己的气压记录（在下降）· 岸台广播 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 52/20 |
| `days.d23.text.ctx_wx_log` | days · days |  | Own pressure log (falling) · no reports from offshore | 我们自己的气压记录（在下降）· 没有外海报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 53/22 |
| `days.d23.text.ctx_wx_ns` | days · days |  | No pressure log · report from the Northern Star | 没有气压记录 · Northern Star 号的报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 47/27 |
| `days.d23.text.ctx_wx_coast` | days · days |  | No pressure log · coast station broadcast | 没有气压记录 · 岸台广播 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 41/13 |
| `days.d23.text.ctx_wx_none` | days · days |  | Only this morning’s out-of-date forecast | 只有今天早上那份过时的预报 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/13 |
| `days.d23.text.ctx_radio` | days · days |  | Radio check-in tomorrow, 06:30 | 明天 06:30 的电台联络 |  |  |  | 06:30 | content/day23.js · 223d04b | review status not recorded in the repository | 30/14 |
| `days.d23.text.ctx_radio_yes` | days · days |  | Arranged with the Northern Star | 已与 Northern Star 号约好 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/20 |
| `days.d23.text.ctx_radio_no` | days · days |  | None arranged | 没有约定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/4 |
| `days.d23.text.reason_no_new_evidence` | days · days |  | no meaningful new evidence | 没有有意义的新证据 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/9 |
| `days.d23.text.reason_no_unfinished_commitment` | days · days |  | Marek is neither on unfinished sea-chest work nor free of a primary task | Marek 既不在未完成的海底门工作上，也不是没有主要任务 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 72/29 |
| `days.d23.text.reason_no_feasible_alternative` | days · days |  | no feasible alternative | 没有可行的替代做法 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 23/9 |
| `days.d23.text.imp_h` | days · days |  | From today’s work | 今天的工作意味着 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 17/8 |
| `days.d23.text.imp_cargo_UNCHANGED` | days · days |  | Cargo supports not inspected. Their condition is unknown. | 货物支架没有检查，状况不明。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 57/14 |
| `days.d23.text.imp_cargo_CHECKED` | days · days |  | Supports checked; nothing loose. Heavy rolling is still hard on the instruments. | 支架检查过，没有松动。剧烈横摇对仪器仍然不利。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 80/23 |
| `days.d23.text.imp_cargo_CHECKED_FITTINGS` | days · days |  | Marek found the fittings tight. Nobody opened the instrument crates. | Marek 查过固定件，都是紧的。仪器箱没人打开过。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 68/26 |
| `days.d23.text.imp_cargo_FITTINGS_RESECURED` | days · days |  | A loose support was re-secured by Marek. Nobody checked the instruments. | 一个松动的支架已由 Marek 重新固定。仪器没人检查过。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 72/29 |
| `days.d23.text.imp_cargo_HAND_TIGHTENED` | days · days |  | A loose support is still not fully secured. Rough open water would put it under strain. | 一个松动的支架还没有完全固定。开阔海域的大浪会让它受力。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 87/28 |
| `days.d23.text.imp_cargo_HAND_TIGHTENED_LASHED` | days · days |  | A loose support is still not fully secured. Rough open water would put it under strain. | 一个松动的支架还没有完全固定。开阔海域的大浪会让它受力。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 87/28 |
| `days.d23.text.imp_cargo_RESECURED` | days · days |  | A loose support was found and re-secured. Heavy rolling can still strain the instruments. | 发现一个松动的支架，已重新固定。剧烈横摇仍可能让仪器受力。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 89/29 |
| `days.d23.text.imp_engine_PENDING` | days · days |  | No engine cooling maintenance today. Silty water in the inner channel adds to the cooling system’s load. | 今天没做主机冷却维护。内侧水道的含泥沙海水会加重冷却系统的负担。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 104/32 |
| `days.d23.text.imp_engine_INTERRUPTED` | days · days |  | Filter cleaned, cooling flow not checked. Silty water in the inner channel adds to the cooling system’s load. | 滤网已清洗，冷却水流量没有检查。内侧水道的含泥沙海水会加重冷却系统的负担。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 109/37 |
| `days.d23.text.imp_engine_COMPLETED` | days · days |  | Filter cleaned and cooling flow checked. Nothing is guaranteed. | 滤网已清洗，冷却水流量已检查。但这不等于万无一失。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 63/25 |
| `days.d23.text.time_h` | days · days |  | Arrival | 到达时间 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 7/4 |
| `days.d23.text.cmp_h` | days · days |  | Compare the two routes | 比较两条航线 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/6 |
| `days.d23.text.cmp_help` | days · days |  | Point at, focus or tap a route to compare. Choosing one is not committing: you still confirm at the end. | 把鼠标移到、用键盘选到或轻触一条航线来比较。选中不等于确定：最后还要确认。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 104/37 |
| `days.d23.text.cmp_possible` | days · days |  | Possible on this route | 这条航线上可能 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 22/7 |
| `days.d23.text.cmp_both` | days · days |  | Same for both routes | 两条航线都一样 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 20/7 |
| `days.d23.text.cmp_unknown` | days · days |  | Not known | 不知道 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 9/3 |
| `days.d23.text.cmp_h2` | days · days |  | Hold 2 schematic | 2 号货舱示意图 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 16/8 |
| `days.d23.text.tag_known` | days · days |  | reported today | 今天的报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/5 |
| `days.d23.text.time_OUTER_PELAGIC` | days · days |  | Faster than the inner channel. | 比内侧水道快。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/7 |
| `days.d23.text.time_SHERRARD_SOUND` | days · days |  | Slower than the open sea; fog can add delay. | 比外海慢；雾可能带来延误。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/13 |
| `days.d23.text.time_note` | days · days |  | Delivery is due Day 28, 07:30 ST. How much time either route gains or loses is not known: nobody aboard has a reliable estimate. | 交货时间是第 28 天船时 07:30。两条航线各会快多少、慢多少，并不清楚：船上没人有可靠的估计。 |  |  |  | 28 & 07:30 ST | content/day23.js · 223d04b | review status not recorded in the repository | 128/50 |
| `days.d23.text.chart_note` | days · days |  | Schematic · not to scale · no distances | 示意图 · 不按比例 · 不表示距离 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 39/18 |
| `days.d23.text.chart_here` | days · days |  | Point Meridian | Meridian 岬 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/10 |
| `days.d23.text.chart_now` | days · days |  | 18:00 today | 今天 18:00 |  |  |  | 18:00 | content/day23.js · 223d04b | review status not recorded in the repository | 11/8 |
| `days.d23.text.chart_dest` | days · days |  | Northlight Research Station | Northlight 研究站 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 27/14 |
| `days.d23.text.chart_due` | days · days |  | delivery Day 28, 07:30 | 第 28 天 07:30 交货 |  |  |  | 28 & 07:30 | content/day23.js · 223d04b | review status not recorded in the repository | 22/15 |
| `days.d23.text.chart_outer` | days · days |  | open sea · exposed to swell | 开阔海域 · 暴露在涌浪中 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 27/13 |
| `days.d23.text.chart_inner` | days · days |  | inner channel · sheltered · fog, silty water | 内侧水道 · 有遮蔽 · 雾、含泥沙的海水 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/21 |
| `days.d23.text.d24_go` | days · days |  | Continue to Day 24 opening | 继续看第 24 天的开场 |  |  |  | 24 | content/day23.js · 223d04b | review status not recorded in the repository | 26/12 |
| `days.d23.text.rc_wx` | days · days |  | Own pressure log kept, 09:00–13:00 | 09:00 至 13:00 记录了我们自己的气压 |  |  |  | 09:00 & 13:00 | content/day23.js · 223d04b | review status not recorded in the repository | 34/24 |
| `days.d23.text.rc_ns` | days · days |  | Report from the Northern Star | 收到 Northern Star 号的报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 29/21 |
| `days.d23.text.rc_coast` | days · days |  | Coast station broadcast logged | 记下了岸台广播 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 30/7 |
| `days.d23.text.rc_checkin` | days · days |  | Radio check-in with the Northern Star arranged for Day 24, 06:30 | 已约定第 24 天 06:30 与 Northern Star 号电台联络 |  |  |  | 24 & 06:30 | content/day23.js · 223d04b | review status not recorded in the repository | 64/37 |
| `days.d23.text.rc_h2_CHECKED` | days · days |  | Hold 2 supports checked; nothing loose | 2 号货舱支架已检查，没有松动 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 38/15 |
| `days.d23.text.rc_h2_CHECKED_FITTINGS` | days · days |  | Hold 2 fittings checked by Marek; tight | Marek 检查了 2 号货舱的固定件，都是紧的 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 39/24 |
| `days.d23.text.rc_h2_FITTINGS_RESECURED` | days · days |  | Loose Hold 2 support re-secured by Marek | Marek 重新固定了 2 号货舱松动的支架 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 40/22 |
| `days.d23.text.rc_h2_RESECURED` | days · days |  | Loose Hold 2 support re-secured | 2 号货舱松动的支架已重新固定 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 31/15 |
| `days.d23.text.rc_h2_HAND_TIGHTENED` | days · days |  | Loose Hold 2 support found and hand-tightened | 发现 2 号货舱一个支架松动，已用手拧紧 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 45/20 |
| `days.d23.text.rc_h2_HAND_TIGHTENED_LASHED` | days · days |  | Loose Hold 2 support found, hand-tightened and lashed | 发现 2 号货舱一个支架松动，已用手拧紧并加了绑扎 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 53/25 |
| `days.d23.text.rc_sc_done` | days · days |  | Engine cooling maintenance: both stages done | 主机冷却维护：两步都已完成 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 44/13 |
| `days.d23.text.rc_sc_int` | days · days |  | Seawater filter cleaned (stage 1) | 海水滤网已清洗（第一步） |  |  |  | 1 | content/day23.js · 223d04b | review status not recorded in the repository | 33/12 |
| `days.d23.text.ro_h2` | days · days |  | A loose cargo support is not fully secured | 一个货物支架没有完全固定 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 42/12 |
| `days.d23.text.ro_sc` | days · days |  | Engine cooling flow not checked | 主机冷却水流量没有检查 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 31/11 |
| `days.d23.text.rm_h2` | days · days |  | Whether the Hold 2 supports are loose | 2 号货舱的支架有没有松动 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 37/13 |
| `days.d23.text.rm_instr` | days · days |  | The condition of the instruments inside the crates | 箱子里仪器的状况 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 50/8 |
| `days.d23.text.rm_wx` | days · days |  | No pressure log of our own | 没有我们自己的气压记录 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 26/11 |
| `days.d23.text.rm_ns` | days · days |  | No report from ships further out | 没有外海船只的报告 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 32/9 |
| `days.d23.text.rm_storm` | days · days |  | Where and when the worst weather arrives | 最糟的天气会在何时、何处出现 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 40/14 |
| `days.d23.text.rm_none` | days · days |  | Nothing listed | 没有列出的事项 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 14/7 |
| `days.d23.text.fig_fitting` | days · days |  | deck fitting | 甲板固定件 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 12/5 |
| `days.d23.text.fig_gap` | days · days |  | about 6 mm side to side | 左右约 6 毫米 |  |  |  | 6 mm | content/day23.js · 223d04b | review status not recorded in the repository | 23/8 |
| `days.d23.text.fig_note` | days · days |  | Sketch · not to scale | 草图 · 不按比例 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 21/9 |
| `days.d23.revision.header` | days · days |  | Review crew reassignment | 重新考虑人员安排 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 24/8 |
| `days.d23.revision.sub` | days · days |  | Keep the current plan or move Marek to Hold 2. | 保持原计划，或把 Marek 调去 2 号货舱。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 46/24 |
| `days.d23.revision.cons.move_h` | days · days |  | Move Marek | 调 Marek |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 10/7 |
| `days.d23.revision.cons.keep_h` | days · days |  | Keep the plan | 保持原计划 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 13/5 |
| `days.d23.revision.cons.move` | days · days |  | Hold 2 securing can continue. Sea-chest Stage 1 is preserved; Stage 2 remains unfinished today. | 2 号货舱的加固可以继续。海底门第一步的成果保留；第二步今天做不完。 |  |  |  | 2 & 1 | content/day23.js · 223d04b | review status not recorded in the repository | 95/34 |
| `days.d23.revision.cons.keep` | days · days |  | Marek continues Sea-chest maintenance. The Hold 2 support remains not fully secured today. | Marek 继续做海底门维护。2 号货舱的支架今天仍然没有完全固定。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 90/34 |
| `days.d23.revision.cons.extra_move` | days · days |  | Marek works with Sam in Hold 2 this afternoon and securing can continue. This is his one task for today; his routine rounds run late. | 今天下午 Marek 和 Sam 一起在 2 号货舱，加固可以继续。这是他今天的那一次任务；日常巡检往后延。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 133/54 |
| `days.d23.revision.cons.extra_capt_move` | days · days |  | Hold 2 securing can continue. This is Marek’s one task for today; his routine rounds run late. | 2 号货舱的加固可以继续。这是 Marek 今天的那一次任务；日常巡检往后延。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 94/39 |
| `days.d23.revision.cons.extra_keep` | days · days |  | Marek stays on routine duties. The Hold 2 support remains not fully secured today. | Marek 继续日常值班。2 号货舱的支架今天仍然没有完全固定。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 82/32 |
| `days.d23.revision.now` | days · days |  | You can make one reassignment or keep the current plan. Work already completed will be kept. | 可以改派一次，也可以保持原计划。已经完成的工作会保留。 |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 92/27 |
| `days.d23.revision.extra.header` | days · days |  | Assign Marek to Hold 2? | 派 Marek 去 2 号货舱吗？ |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 23/17 |
| `days.d23.revision.extra.how` | days · days |  | Drag Marek to Hold 2 to assign him (or tap Marek, then the place), or leave him on routine duties. | 把 Marek 拖到 2 号货舱来派他去（或先点 Marek，再点那个位置），也可以让他继续日常值班。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 98/51 |
| `days.d23.revision.extra.how_capt` | days · days |  | Drag Marek onto your place in Hold 2 to assign him (or tap Marek, then that place), or leave him on routine duties. | 把 Marek 拖到你在 2 号货舱的位置上来派他去（或先点 Marek，再点那个位置），也可以让他继续日常值班。 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 115/57 |
| `days.d23.revision.extra.confirm` | days · days |  | Assign Marek to Hold 2 | 派 Marek 去 2 号货舱 |  |  |  | 2 | content/day23.js · 223d04b | review status not recorded in the repository | 22/15 |
| `days.d23.revision.extra.not` | days · days |  | Don’t Send Marek | 不派 Marek |  |  |  |  | content/day23.js · 223d04b | review status not recorded in the repository | 16/8 |

