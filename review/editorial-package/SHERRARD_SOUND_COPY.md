# Sherrard Sound · Days 24–25 (inner V1.4)

Generated from `test/inner-v14-integration` @ `08d7784fa3` (repository Wyx-nn/Northlight). 639 strings. Every row is a record of `bilingual_editorial_catalog.json` (same `id`).

Columns: condition = when the text is shown (`state:` selectors, flags, choice gates; empty = always in its place). Locked facts = numbers, times, ids and units in the EN text that must not change. Length = EN / ZH characters now.

## inner_d24_00_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_00_open#0` · src NL_SS_D24_00_001 | inner_d24_00_open · inner_d24_00_open | Narration / 旁白 | At eighteen hundred last night, you brought the Cormorant into Sherrard Sound. Overnight, the long offshore swell dropped astern, replaced by close dark rock and low bands of mist. Ahead, the channel bends tightly—the shoreline sits close enough to touch, yet whatever waits past the next headland stays completely out of sight. | 昨晚十八点，你让 Cormorant 号 收进 Sherrard Sound。一夜过去，外海的长涌落在船尾，取而代之的是近在咫尺的暗色岩岸与低垂的雾带。前面几段水道弯折得很紧，岸线看着近，山角后面藏着什么却一点也看不透。 |  |  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 328/110 |

## inner_d24_02_jonas

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_02_jonas#0` · src NL_SS_D24_02_001 | inner_d24_02_jonas · inner_d24_02_jonas | Jonas | Morning, Captain. Could still make out that far slope a few minutes back, then we came around the bend and the headland cut it right off. Engine ran steady all night. | 早，船长。刚才还能看见后面那道坡，转过弯以后全让前面的岬角挡住了。主机声音一夜都稳。 |  | ▸ Fog thickening up?… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 166/42 |
| `inner_d24_02_jonas#1` · src NL_SS_D24_02_002 | inner_d24_02_jonas · inner_d24_02_jonas | Captain / 船长 (zh: 船长) | Fog thickening up? | 雾有没有变厚？ |  | … the headland cut it right off. Engine ran steady all night. ▸ Looks about the same right here as it did half an hour ago. … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 18/7 |
| `inner_d24_02_jonas#2` · src NL_SS_D24_02_003 | inner_d24_02_jonas · inner_d24_02_jonas | Jonas | Looks about the same right here as it did half an hour ago. As for what’s behind the point—we’ll know when the bow clears it. | 这边看着跟半小时前差不多。转过岬角那一段，等船头探过去再说。 |  | …Fog thickening up? ▸ Jonas adds the handover time in the margin and clips his pen… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 125/30 |
| `inner_d24_02_jonas#3` · src NL_SS_D24_02_011 | inner_d24_02_jonas · inner_d24_02_jonas | Narration / 旁白 | Jonas adds the handover time in the margin and clips his pen back to the board. | Jonas 在记录旁补上交班时间，把笔放回夹子里。 |  | …r what’s behind the point—we’ll know when the bow clears it. ▸ Jonas gives a brief nod and heads down the ladder to rest.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 79/25 |
| `inner_d24_02_jonas#4` · src NL_D24_02_002 | inner_d24_02_jonas · inner_d24_02_jonas | Narration / 旁白 | Jonas gives a brief nod and heads down the ladder to rest. | Jonas 点了点头，顺着梯道下楼休息。 |  | …over time in the margin and clips his pen back to the board. ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 58/20 |

## inner_d24_02_crew

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_02_crew#0` · src NL_SS_D24_02_004 | inner_d24_02_crew · inner_d24_02_crew | Claire | Radio’s been quiet since daylight. Once you get inside the sound, the hills cut off most of the distant traffic. | 天亮后电台一直很静。进了水道，两岸山体把远处的信号挡得差不多了。 |  | ▸ We didn’t get down into Hold 2 for a formal inspection yeste… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 112/32 |
| `inner_d24_02_crew#1` · src NL_SS_D24_02_005 | inner_d24_02_crew · inner_d24_02_crew | Sam | We didn’t get down into Hold 2 for a formal inspection yesterday. The sound’s flatter than open water, sure, but we’ve got plenty of tight turns ahead—better to know what shape the crates and supports are actually in. | 昨天咱们还没来得及下2 号货舱做正式检查。水道里虽然不如外海晃，但后面转向多，货箱和支架到底什么底数还是摸清比较好。 | state:h2=NOT_INSPECTED & state:sc=RESOLVED | …de the sound, the hills cut off most of the distant traffic. ▸ Sea-chest was signed off yesterday. My board’s clear today—I… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 217/58 |
| `inner_d24_02_crew#2` · src NL_D24_02_005 | inner_d24_02_crew · inner_d24_02_crew | Marek | Sea-chest was signed off yesterday. My board’s clear today—I can head down, inspect Hold 2, and brace it if it needs it. | 海底门昨天签完字了，我今天空着，可以下去把 2 号货舱查一遍，有需要就顺手加固。 | state:h2=NOT_INSPECTED & state:sc=RESOLVED | … to know what shape the crates and supports are actually in. ▸ Yesterday’s inspection turned up six millimeters of lateral … |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 120/40 |
| `inner_d24_02_crew#3` · src NL_SS_D24_02_006 | inner_d24_02_crew · inner_d24_02_crew | Sam | Yesterday’s inspection turned up six millimeters of lateral looseness in the Hold 2 support frame, and it still hasn’t been tool-secured. Water looks calm in here, but with narrow turns coming up I’d rather not leave it loose. | 昨天查出2 号货舱支架有 6 毫米横向松动，还没用工具加固。内海水面看着平，可后面几段窄道转向不少，松着总让人不踏实。 | state:h2=INSPECTED_UNRESOLVED & state:sc=RESOLVED | … can head down, inspect Hold 2, and brace it if it needs it. ▸ Sea-chest was signed off yesterday. I’m clear today—I can ta… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 226/59 |
| `inner_d24_02_crew#4` · src NL_D24_02_007 | inner_d24_02_crew · inner_d24_02_crew | Marek | Sea-chest was signed off yesterday. I’m clear today—I can take wedges down and brace Hold 2 properly. | 海底门昨天签完字了，我今天空着，可以带木楔下去把 2 号货舱加固好。 | state:h2=INSPECTED_UNRESOLVED & state:sc=RESOLVED | …t with narrow turns coming up I’d rather not leave it loose. ▸ Hold 2 was wrapped up yesterday. The sea-chest filter’s alre… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 101/34 |
| `inner_d24_02_crew#5` · src NL_D24_02_008 | inner_d24_02_crew · inner_d24_02_crew | Marek | Hold 2 was wrapped up yesterday. The sea-chest filter’s already clean—just the cooling-flow check left today. | 2 号货舱昨天收尾了。海底门滤网已经清好，今天还差冷却水流核查。 | state:h2=TOOL_SECURED_RESOLVED & state:sc=OPEN & state:sc1 | …lear today—I can take wedges down and brace Hold 2 properly. ▸ Hold 2 was wrapped up yesterday. The sea-chest hasn’t been t… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 109/32 |
| `inner_d24_02_crew#6` · src NL_D24_02_009 | inner_d24_02_crew · inner_d24_02_crew | Marek | Hold 2 was wrapped up yesterday. The sea-chest hasn’t been touched yet—I can clear the filter and run the cooling-flow check together today. | 2 号货舱昨天收尾了。海底门昨天还没动，今天可以把滤网和冷却水流一并做完。 | state:h2=TOOL_SECURED_RESOLVED & state:sc=OPEN & !state:sc1 | …lter’s already clean—just the cooling-flow check left today. ▸ I can take the sea-chest, or I can go down and inspect and s… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 140/37 |
| `inner_d24_02_crew#7` · src NL_D24_02_011 | inner_d24_02_crew · inner_d24_02_crew | Marek | I can take the sea-chest, or I can go down and inspect and secure Hold 2. In one shift, I can’t finish both. | 我可以去修海底门，也可以下去检查并处理 2 号货舱。但一天时间，我没法两头都做完。 | state:h2=NOT_INSPECTED & state:sc=OPEN | …ar the filter and run the cooling-flow check together today. ▸ Hold 2 still hasn’t had a proper inspection. I’d rather not … |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 108/41 |
| `inner_d24_02_crew#8` · src NL_SS_D24_02_007 | inner_d24_02_crew · inner_d24_02_crew | Sam | Hold 2 still hasn’t had a proper inspection. I’d rather not find out there’s a problem right before we make port. | 2 号货舱昨天还没正经检查过，我不想拖到靠岸前才发现底下有问题。 | state:h2=NOT_INSPECTED & state:sc=OPEN | …nspect and secure Hold 2. In one shift, I can’t finish both. ▸ I hear you, Sam. Leave the cooling intake another day, thoug… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/32 |
| `inner_d24_02_crew#9` · src NL_D24_02_013 | inner_d24_02_crew · inner_d24_02_crew | Marek | I hear you, Sam. Leave the cooling intake another day, though, and we’re still paying for it tomorrow. | 我明白，Sam。可冷却进水口再拖一天，明天一样得先还债。 | state:h2=NOT_INSPECTED & state:sc=OPEN | …er not find out there’s a problem right before we make port. ▸ I can take the sea-chest, or I can go down and brace the Hol… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 102/28 |
| `inner_d24_02_crew#10` · src NL_D24_02_015 | inner_d24_02_crew · inner_d24_02_crew | Marek | I can take the sea-chest, or I can go down and brace the Hold 2 support frame. In one shift, I can’t finish both. | 我可以去修海底门，也可以下去把 2 号货舱的支架加固了。但一天时间，我没法两头都做完。 | state:h2=INSPECTED_UNRESOLVED & state:sc=OPEN | …another day, though, and we’re still paying for it tomorrow. ▸ That frame’s still loose. With narrow channel turns ahead, I… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 113/43 |
| `inner_d24_02_crew#11` · src NL_SS_D24_02_008 | inner_d24_02_crew · inner_d24_02_crew | Sam | That frame’s still loose. With narrow channel turns ahead, I don’t want to wish we’d handled it first. | 支架还松着，后面还要过几段窄水道，我不想等真碰上转向才后悔没先管它。 | state:h2=INSPECTED_UNRESOLVED & state:sc=OPEN | …the Hold 2 support frame. In one shift, I can’t finish both. ▸ Neither do I, Sam. Leave the cooling intake another day, tho… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 102/34 |
| `inner_d24_02_crew#12` · src NL_D24_02_017 | inner_d24_02_crew · inner_d24_02_crew | Marek | Neither do I, Sam. Leave the cooling intake another day, though, and we’re still paying for it tomorrow. | 我也不想，Sam。可冷却进水口再拖一天，明天一样得先还债。 | state:h2=INSPECTED_UNRESOLVED & state:sc=OPEN | …nel turns ahead, I don’t want to wish we’d handled it first. ▸ Both hit day three tomorrow. Whichever one stays open today … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 104/29 |
| `inner_d24_02_crew#13` · src NL_D24_02_014 | inner_d24_02_crew · inner_d24_02_crew | Claire | Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning. | 两项明天都到第三天了，今天留下的那一项，明早得先占着 Marek。 | !state:h2=TOOL_SECURED_RESOLVED & state:sc=OPEN | …another day, though, and we’re still paying for it tomorrow. ▸ Both of those old jobs below decks are signed off, Captain. … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 103/33 |
| `inner_d24_02_crew#14` · src NL_SS_D24_02_009 | inner_d24_02_crew · inner_d24_02_crew | Marek | Both of those old jobs below decks are signed off, Captain. I’m free for whatever else you need today. | 底舱那两件旧维修都签结了，船长。今天可以给我安排别的活。 | state:h2=TOOL_SECURED_RESOLVED & state:sc=RESOLVED | …stays open today will take Marek first thing in the morning. ▸ One more thing. The spare sampling frames on deck are secure… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 102/28 |
| `inner_d24_02_crew#15` · src NL_SS_D24_02_010 | inner_d24_02_crew · inner_d24_02_crew | Claire | One more thing. The spare sampling frames on deck are secure, but the small pieces are mixed in with the big ones. Let’s sort the gear and mark where it goes before arrival prep. Some landmarks keep coming and going today; if we have a hand free, match the observations to our positions. | 还有，前甲板那批备用采样架已经固定好了，就是大小件混在一起。靠泊准备前把常用器材归位、标清取用位置。今天沿岸有些地标时隐时现，有空可以把船位和观察对一对。 |  | …ned off, Captain. I’m free for whatever else you need today. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 287/77 |

## inner_d24_03_cabin

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_03_cabin#0` · src NL_SS_D24_03_001 | inner_d24_03_cabin · inner_d24_03_cabin | Narration / 旁白 | A few pale roofs appear beyond the headland, their lower walls hidden by the slope. Sam watches from the rail. | 远处岬角后露出几间浅色屋顶，下面被岸坡遮住。Sam 扶着栏杆看了一会儿。 |  | ▸ I thought there was another one a moment ago.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 110/36 |
| `inner_d24_03_cabin#1` · src NL_SS_D24_03_002 | inner_d24_03_cabin · inner_d24_03_cabin | Sam | I thought there was another one a moment ago. | 刚才好像还有一间。 |  | … lower walls hidden by the slope. Sam watches from the rail. ▸ “Hidden behind the point?”… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 45/9 |
| `inner_d24_03_cabin#2.ask` · src NL_SS_D24_03_003 | inner_d24_03_cabin · inner_d24_03_cabin | Captain (player choice) / 船长（玩家选项） | “Hidden behind the point?” | “被前面挡住了？” |  | …I thought there was another one a moment ago. ▸ Maybe. Might come back into view a little farther on.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 26/9 · short UI |
| `inner_d24_03_cabin#2.ask.0` · src NL_SS_D24_03_004 | inner_d24_03_cabin · inner_d24_03_cabin | Sam | Maybe. Might come back into view a little farther on. | 嗯。再往前，可能又出来了。 | after choosing "ask" | …“Hidden behind the point?” ▸ Keep this one (Shared film left: {{sharedFilmRemaining}})… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 53/13 |
| `inner_d24_03_cabin#2.take` · src NL_SS_D24_03_005 | inner_d24_03_cabin · inner_d24_03_cabin | Captain (player choice) / 船长（玩家选项） | Keep this one (Shared film left: {{sharedFilmRemaining}}) | 把这一张留下（共用相纸余 {{sharedFilmRemaining}} 张） | state:canphoto.inner_photo_ss_d24_shore_cabin | …Maybe. Might come back into view a little farther on. ▸ The shutter clicks and a print slides out. Sam doesn’t touch… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 57/39 · short UI |
| `inner_d24_03_cabin#2.take.0` · src NL_SS_D24_03_006 | inner_d24_03_cabin · inner_d24_03_cabin | Narration / 旁白 | The shutter clicks and a print slides out. Sam doesn’t touch the developing image, setting it flat out of the wind. | 快门轻响，相机吐出一张相纸。Sam 没有去碰正在显影的画面，只把它平放到避风处。 | after choosing "take" | …Keep this one (Shared film left: {{sharedFilmRemaining}}) ▸ Got it this time. Half a roof less than before.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 115/40 |
| `inner_d24_03_cabin#2.take.1` · src NL_SS_D24_03_007 | inner_d24_03_cabin · inner_d24_03_cabin | Sam | Got it this time. Half a roof less than before. | 这回拍到了。比刚才少半间屋。 | after choosing "take" | …touch the developing image, setting it flat out of the wind. ▸ Out of Film (Take a moment to look)… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 47/14 |
| `inner_d24_03_cabin#2.no_film` · src NL_D24_03_006 | inner_d24_03_cabin · inner_d24_03_cabin | Captain (player choice) / 船长（玩家选项） | Out of Film (Take a moment to look) | 相纸已用完（静静看一会儿） | state:film=0 & !state:photo.inner_photo_ss_d24_shore_cabin | …Got it this time. Half a roof less than before. ▸ “Just looking—skip the photo.”… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 35/13 · short UI |
| `inner_d24_03_cabin#2.skip` · src NL_SS_D24_03_008 | inner_d24_03_cabin · inner_d24_03_cabin | Captain (player choice) / 船长（玩家选项） | “Just looking—skip the photo.” | “先看看，不拍了。” |  | …Out of Film (Take a moment to look) ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 30/10 · short UI |

## inner_d24_03_sketchbook

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_03_sketchbook#0` · src NL_SS_D24_03_009 | inner_d24_03_sketchbook · inner_d24_03_sketchbook | Narration / 旁白 | Damp morning air tugs at the pages of a small spiral sketchbook weighted against the rail. Halfway through her pencil outline, a band of low mist erases the upper half of the dark spruce slope. | 湿凉的晨风翻动着压在栏杆上的小螺旋速写本。铅笔线条勾到一半，远处那道暗绿色云杉山坡已经让一缕低雾遮去半截。 |  | ▸ Just got the ridgeline down, and we rounded a bend and hid i… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 193/53 |
| `inner_d24_03_sketchbook#1` · src NL_SS_D24_03_010 | inner_d24_03_sketchbook · inner_d24_03_sketchbook | Claire | Just got the ridgeline down, and we rounded a bend and hid it behind the headland. Funny—land looks right next to us in here, and it’s still harder to pin down than open water. | 刚画好山脊线，一转弯它又躲到岬角后面去了。进内海以后，陆地看着离得近，倒比海平线还难定稿。 |  | … of low mist erases the upper half of the dark spruce slope. ▸ Going on a postcard to Halifax?… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 176/45 |
| `inner_d24_03_sketchbook#2` · src NL_SS_D24_03_011 | inner_d24_03_sketchbook · inner_d24_03_sketchbook | Captain / 船长 (zh: 船长) | Going on a postcard to Halifax? | 画完寄回哈利法克斯？ |  | … in here, and it’s still harder to pin down than open water. ▸ Maybe. I can’t write ‘the sea was grey today’ on every postc… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 31/10 |
| `inner_d24_03_sketchbook#3` · src NL_SS_D24_03_012 | inner_d24_03_sketchbook · inner_d24_03_sketchbook | Claire | Maybe. I can’t write ‘the sea was grey today’ on every postcard—after a while the family won’t believe a word of it. A hillside at least proves we made it north. | 也许吧。明信片上总不能每回都写‘今天海面很灰’，写多了家里人都不信了。画片山坡上去，至少像真到了北方。 |  | …Going on a postcard to Halifax? ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 161/51 |

## inner_d24_03_cassette

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_03_cassette#0` · src NL_D24_03_012 | inner_d24_03_cassette · inner_d24_03_cassette | Narration / 旁白 | Beside the red thermos on the workbench sits an old cassette player, a thin acoustic guitar drifting out through tape hiss. | 工作台上，红保温杯旁放着一台旧磁带机，沙沙的底噪里飘出清瘦的木吉他声。 |  | ▸ Bought it in Prague in ‘91. Half the chorus is worn down to … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 123/35 |
| `inner_d24_03_cassette#1` · src NL_D24_03_013 | inner_d24_03_cassette · inner_d24_03_cassette | Marek | Bought it in Prague in ‘91. Half the chorus is worn down to static—honestly, it makes the lyrics sound better. | 91 年在布拉格买的。副歌一半都磨成杂音了——说实话，倒显得词写得更好了。 |  | …ayer, a thin acoustic guitar drifting out through tape hiss. ▸ The day the diesel drowns out that guitar is the day you sta… |  | 91 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 110/37 |
| `inner_d24_03_cassette#2` · src NL_D24_03_014 | inner_d24_03_cassette · inner_d24_03_cassette | Marek | The day the diesel drowns out that guitar is the day you start worrying. Wherever you put me on the board, I’ll be there. | 哪天柴油机声音盖过这把吉他，才轮到你操心。待会儿板子上派我去哪儿，我就去哪儿。 |  | …n down to static—honestly, it makes the lyrics sound better. ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 121/39 |

## inner_d24_03_coffee

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_03_coffee#0` · src NL_SS_D24_03_014 | inner_d24_03_coffee · inner_d24_03_coffee | Narration / 旁白 | Instant prints from the voyage are pinned to the corkboard. | 软木板上钉着这几天拍下的即时照片。 | !state:film=10 | ▸ A few empty pushpins and an old routing note sit on the cork… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 59/17 |
| `inner_d24_03_coffee#1` · src NL_SS_D24_03_015 | inner_d24_03_coffee · inner_d24_03_coffee | Narration / 旁白 | A few empty pushpins and an old routing note sit on the corkboard. | 软木板上只有几枚空图钉和一张旧航线备忘条。 | state:film=10 | …Instant prints from the voyage are pinned to the corkboard. ▸ Half a carafe of strong early-morning coffee sits in the ins… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/21 |
| `inner_d24_03_coffee#2` · src NL_SS_D24_03_013 | inner_d24_03_coffee · inner_d24_03_coffee | Narration / 旁白 | Half a carafe of strong early-morning coffee sits in the insulated pot, mugs snug in the wooden fiddles while dark green rocky slopes slide steadily past the porthole. | 保温壶里还剩半壶早起煮的浓咖啡，杯架稳稳卡在木台凹槽里，舷窗外暗绿色的近岸岩坡正缓缓向船尾退去。 |  | …empty pushpins and an old routing note sit on the corkboard. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 167/48 |

## inner_d24_04_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_04_open#0` · src NL_SS_D24_04_001 | inner_d24_04_open · inner_d24_04_open | Captain / 船长 (zh: 船长) | Let’s get today’s board settled first. | 先把今天谁做什么定下来。 |  |  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/12 |

## inner_d24_05_progress

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_05_progress#0` · src NL_SS_D24_05_007 | inner_d24_05_progress · inner_d24_05_progress | Narration / 旁白 | A couple of sharp metallic taps come through the intercom, then quiet. | 对讲机里传来几声短促的金属敲击，随即安静下来。 | state:on.MAREK=HOLD2 | ▸ Captain, I checked Hold 2 this morning—the third support bay… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 70/23 |
| `inner_d24_05_progress#1` · src NL_SS_D24_05_008 | inner_d24_05_progress · inner_d24_05_progress | Marek | Captain, I checked Hold 2 this morning—the third support bay has about six millimeters of lateral looseness. Driving wedges now, not wrapped yet; I’ll call when it’s done. | 船长，上午先查清了——第三排支撑架有六毫米左右的横向松动。现在正按步打楔，还没收尾，做完报你。 | state:on.MAREK=HOLD2 & state:h2e=NOT_INSPECTED | …f sharp metallic taps come through the intercom, then quiet. ▸ Captain, bracing’s underway in Hold 2 as planned. Steady dec… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 171/47 |
| `inner_d24_05_progress#2` · src NL_SS_D24_05_009 | inner_d24_05_progress · inner_d24_05_progress | Marek | Captain, bracing’s underway in Hold 2 as planned. Steady deck in the sound makes it easier work—I’ll call before I sign off. | 船长，2 号货舱这边按早上的计划在打楔加固。水道里船稳，干活顺手不少，收尾前再叫你。 | state:on.MAREK=HOLD2 & !state:h2e=NOT_INSPECTED | …iving wedges now, not wrapped yet; I’ll call when it’s done. ▸ Copy that. Let me know when it’s done.… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/42 |
| `inner_d24_05_progress#3` · src NL_SS_D24_05_010 | inner_d24_05_progress · inner_d24_05_progress | Captain / 船长 (zh: 船长) | Copy that. Let me know when it’s done. | 收到，做完给我一声。 | state:on.MAREK=HOLD2 | … the sound makes it easier work—I’ll call before I sign off. ▸ The engine-room hum holds steady behind the line. Marek turn… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/10 |
| `inner_d24_05_progress#4` · src NL_SS_D24_05_011 | inner_d24_05_progress · inner_d24_05_progress | Narration / 旁白 | The engine-room hum holds steady behind the line. Marek turns a page in the engine log before keying the intercom. | 机舱背景声持续而均匀。Marek 翻过一页轮机日志，接通了对讲机。 | state:on.MAREK=SEA_CHEST | …Copy that. Let me know when it’s done. ▸ Filter was cleaned and buttoned up earlier, so no need to pu… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 114/33 |
| `inner_d24_05_progress#5` · src NL_SS_D24_05_012 | inner_d24_05_progress · inner_d24_05_progress | Marek | Filter was cleaned and buttoned up earlier, so no need to pull it again. Running the cooling-flow check now—I’ll sign off once it settles. | 滤网之前清好复装了，不用再拆。现在在跑冷却水流核查，等读数稳住再给你签结。 | state:on.MAREK=SEA_CHEST & state:sc1e | …k turns a page in the engine log before keying the intercom. ▸ Just finished clearing the filter and reassembling the housi… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 138/37 |
| `inner_d24_05_progress#6` · src NL_SS_D24_05_013 | inner_d24_05_progress · inner_d24_05_progress | Marek | Just finished clearing the filter and reassembling the housing; moving straight into the cooling-flow check next. I’ll sign off once both stages are through. | 滤网刚清完复装好，马上接冷却水流核查。两步都跑完才给你签结。 | state:on.MAREK=SEA_CHEST & !state:sc1e | …ng the cooling-flow check now—I’ll sign off once it settles. ▸ Call up if anything looks off.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 157/30 |
| `inner_d24_05_progress#7` · src NL_SS_D24_05_014 | inner_d24_05_progress · inner_d24_05_progress | Captain / 船长 (zh: 船长) | Call up if anything looks off. | 有异常随时报。 | state:on.MAREK=SEA_CHEST | …flow check next. I’ll sign off once both stages are through. ▸ Housing and gauges look clean so far. I’ll sign when it’s th… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 30/7 |
| `inner_d24_05_progress#8` · src NL_SS_D24_05_015 | inner_d24_05_progress · inner_d24_05_progress | Marek | Housing and gauges look clean so far. I’ll sign when it’s through. | 目前外壳和读数都正常，做完再签。 | state:on.MAREK=SEA_CHEST | …Call up if anything looks off. ▸ Two o’clock passes quietly in the sound. Each station works … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/16 |
| `inner_d24_05_progress#9` · src NL_SS_D24_05_020 | inner_d24_05_progress · inner_d24_05_progress | Narration / 旁白 | Two o’clock passes quietly in the sound. Each station works through the morning board as the wheelhouse clock ticks into the afternoon. | 午后两点的水道格外安静。各岗按早间安排各自推进，驾驶台时钟稳步滑向下午。 | !state:on.MAREK=HOLD2 & !state:on.MAREK=SEA_CHEST | …g and gauges look clean so far. I’ll sign when it’s through. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 135/36 |

## inner_d24_05_other

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_05_other#0` · src NL_SS_D24_05_016 | inner_d24_05_other · inner_d24_05_other | Marek | The other work sheet is still sitting on the desk. Won’t have hands for it today—that’ll be tomorrow morning. | 另一张维修单还在桌上压着，今天腾不出手，只能留到明早。 |  | ▸ “Finish the one in front of you first.”… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 109/27 |
| `inner_d24_05_other#1.finish` · src NL_SS_D24_05_017 | inner_d24_05_other · inner_d24_05_other | Captain (player choice) / 船长（玩家选项） | “Finish the one in front of you first.” | “先把你手上的收干净。” |  | …. Won’t have hands for it today—that’ll be tomorrow morning. ▸ “Read me what’s still open on the other sheet.”… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 39/12 · short UI |
| `inner_d24_05_other#1.read` · src NL_SS_D24_05_018 | inner_d24_05_other · inner_d24_05_other | Captain (player choice) / 船长（玩家选项） | “Read me what’s still open on the other sheet.” | “顺口念一下另一张单子还剩哪几步。” |  | …“Finish the one in front of you first.” ▸ It’s all in the log—everything untouched stays as written, a… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 47/18 · short UI |
| `inner_d24_05_other#1.read.0` · src NL_SS_D24_05_019 | inner_d24_05_other · inner_d24_05_other | Marek | It’s all in the log—everything untouched stays as written, and I’ll pick it up first thing tomorrow. | 日志上写着呢——没动过的部分原样留着，明天一早我直接接手。 | after choosing "read" | …“Read me what’s still open on the other sheet.” ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 100/29 |

## inner_d24_06_results

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_06_results#0` · src NL_D24_08_001 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | The overhead cage lights sway gently in Hold 2. The air smells of diesel, cold steel, and fresh pine wedges. Marek is wiping his hands on a grey rag, his red thermos wedged upright in a corner bracket. Sam stands beside Crate H2-01, leaning his shoulder gently against the timber frame to test it—solid. | 2 号货舱顶部的防护罩灯随着船体轻轻晃动。空气里混着柴油、冷钢和新鲜松木楔的味道。Marek 正拿一块灰棉布擦手，红保温杯稳稳卡在角落支架里。Sam 站在 H2-01 货箱旁，用肩膀轻轻抵住木质支撑架试了试——纹丝不动。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | ▸ It’s solid. Yesterday I could hear the whole bay working eve… |  | 2 & H2-01 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 303/110 |
| `inner_d24_06_results#1` · src NL_D24_08_002 | inner_d24_06_results · inner_d24_06_results | Sam | It’s solid. Yesterday I could hear the whole bay working every time we rolled. | 稳住了。昨天每次一横摇，我都能听见整排货架跟着吱呀响。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | …s shoulder gently against the timber frame to test it—solid. ▸ Wedges are seated and the cross-brace is bolted down. The st… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 78/27 |
| `inner_d24_06_results#2` · src NL_SS_D24_06_001 | inner_d24_06_results · inner_d24_06_results | Marek | Wedges are seated and the cross-brace is bolted down. The structural job’s signed off—nobody’s opened the crate itself, so the instruments inside stay logged as unknown. | 木楔打实了，横撑螺栓也上紧。支架这项可以签结，箱子里面那套仪器没拆过，还是按原记录留白。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | …day I could hear the whole bay working every time we rolled. ▸ I’ve been going on about Hold 2 since Day 23. It feels good … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 169/44 |
| `inner_d24_06_results#3` · src NL_D24_08_004 | inner_d24_06_results · inner_d24_06_results | Sam | I’ve been going on about Hold 2 since Day 23. It feels good to close the hatch and finally be at ease about what’s below. | 我知道从第 23 天起我就一直念叨这个货舱。这回把舱盖合上，心里总算踏实了。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | …te itself, so the instruments inside stay logged as unknown. ▸ Good work, Sam. You spotted six millimeters of lateral loose… |  | 2 & 23 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 121/38 |
| `inner_d24_06_results#4` · src NL_D24_08_005 | inner_d24_06_results · inner_d24_06_results | Marek | Good work, Sam. You spotted six millimeters of lateral looseness in that support frame—exactly the sort of early warning worth catching. Now I’m going to get something warm before dinner. | 那是你干得好，Sam。你查出了支架六毫米的横向松动——正是这种小苗头最值得早早抓住。好了，开饭前我得去喝口热的。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | …o close the hatch and finally be at ease about what’s below. ▸ He nods to you and climbs the ladder. Sam logs the completio… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 187/56 |
| `inner_d24_06_results#5` · src NL_D24_08_006 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | He nods to you and climbs the ladder. Sam logs the completion time and the crate’s current position, snaps his notebook shut, and follows him up. | 他朝你点点头，顺着梯子往上爬。Sam 记下加固完成的时间与货箱当前位置，合上笔记本，也跟着爬了上去。 | state:res.HOLD2=RESOLVED & state:h2sam & state:team.HOLD2=MAREK+SAM | …catching. Now I’m going to get something warm before dinner. ▸ Marek wipes his hands and climbs into the wheelhouse, red th… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 145/50 |
| `inner_d24_06_results#6` · src NL_SS_D24_06_047 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Marek wipes his hands and climbs into the wheelhouse, red thermos tucked under one arm, laying the signed work sheet flat on the chart table. | Marek 擦干净手从下舱走上驾驶台，红保温杯夹在胳膊下，把签好字的维修单平放在海图桌上。 | state:res.HOLD2=RESOLVED & state:h2sam & !state:team.HOLD2=MAREK+SAM | …rrent position, snaps his notebook shut, and follows him up. ▸ Hold 2’s braced and signed off, Captain. Worked from Sam’s i… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 141/45 |
| `inner_d24_06_results#7` · src NL_SS_D24_06_048 | inner_d24_06_results · inner_d24_06_results | Marek | Hold 2’s braced and signed off, Captain. Worked from Sam’s inspection note. Wedges and cross-brace are solid. Crate stayed sealed; the receiving crew will have to check inside. Let Sam know when he’s finished his shift. | 2 号货舱撑牢签结了，船长。照着 Sam 的检查记录，木楔和横撑都打实了。仪器箱没开，里面还得等接货的人查。等 Sam 手上的活结束，告诉他一声。 | state:res.HOLD2=RESOLVED & state:h2sam & !state:team.HOLD2=MAREK+SAM | …e arm, laying the signed work sheet flat on the chart table. ▸ Went down and checked it—the support frame did have six mill… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 219/73 |
| `inner_d24_06_results#8` · src NL_SS_D24_06_002 | inner_d24_06_results · inner_d24_06_results | Marek | Went down and checked it—the support frame did have six millimeters of lateral looseness. Wedges and cross-brace are bolted down and signed off. Crate stayed sealed, so the interior stays logged as unknown. Now I’m going to get something warm before dinner. | 下去细查了一遍，支撑支架确实有六毫米横向松动。木楔和横撑我都打实签结了；仪器箱没拆，内部情况按未知留着。开饭前我去喝口热的。 | state:res.HOLD2=RESOLVED & !state:h2sam | … to check inside. Let Sam know when he’s finished his shift. ▸ You set the work light back in its rack and verify the braci… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 257/62 |
| `inner_d24_06_results#9` · src NL_D24_08_008 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You set the work light back in its rack and verify the bracing log with Marek; assisting crew are not credited as the tool-securing performer. | 你把工作灯放回原处，与 Marek 一起核对加固记录；协助者不被记为工具加固执行人。 | state:res.HOLD2=RESOLVED & !state:team.HOLD2=MAREK+SAM & state:team.HOLD2=CAPTAIN+MAREK | … unknown. Now I’m going to get something warm before dinner. ▸ Marek logs the inspection and bracing times, shoulders his t… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 142/42 |
| `inner_d24_06_results#10` · src NL_D24_08_009 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Marek logs the inspection and bracing times, shoulders his tool bag, and climbs back to the deck. | Marek 把检查与加固时间记进日志，拎着工具包爬回甲板。 | state:res.HOLD2=RESOLVED & !state:team.HOLD2=MAREK+SAM & state:team.HOLD2=MAREK | …isting crew are not credited as the tool-securing performer. ▸ Sam comes into the wheelhouse with his notebook and a piece … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 97/29 |
| `inner_d24_06_results#11` · src NL_D24_08_010 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Sam comes into the wheelhouse with his notebook and a piece of white chalk, calm and focused. | Sam 拿着笔记本和白粉笔走上驾驶台，神情沉稳。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=SAM | … times, shoulders his tool bag, and climbs back to the deck. ▸ Captain, I went through Hold 2. The support frame has about … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 93/24 |
| `inner_d24_06_results#12` · src NL_D24_08_011 | inner_d24_06_results · inner_d24_06_results | Sam | Captain, I went through Hold 2. The support frame has about six millimeters of lateral looseness. I tightened the outer straps as a temporary measure and marked a chalk baseline by Crate H2-01—but structural bracing takes Marek’s tools and wedges. I can’t sign that off for him. | 船长，我把 2 号货舱查了一遍。支架确实有 6 毫米左右的横向松动。我把外层绑带临时收紧了，也在 H2-01 货箱边上画好了粉笔基线——不过结构加固得用 Marek 的工具和木楔，我没法替他签结。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=SAM | …h his notebook and a piece of white chalk, calm and focused. ▸ Good to know what we’re looking at, Sam. File the measuremen… |  | 2 & H2-01 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 278/98 |
| `inner_d24_06_results#13` · src NL_D24_08_012 | inner_d24_06_results · inner_d24_06_results | Captain / 船长 (zh: 船长) | Good to know what we’re looking at, Sam. File the measurements—tool bracing stays for Marek. | 查清楚就好，Sam。把测量记录归进日志，工具加固留给 Marek。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=SAM | …kes Marek’s tools and wedges. I can’t sign that off for him. ▸ You and Sam work down the side framing of Hold 2, shifting t… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 92/33 |
| `inner_d24_06_results#14` · src NL_D24_08_013 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You and Sam work down the side framing of Hold 2, shifting the work light onto the third support bay. | 你和 Sam 沿着货舱侧架检查了一遍，把工作灯挪到第三排支撑架前。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=CAPTAIN+SAM | …at, Sam. File the measurements—tool bracing stays for Marek. ▸ I’ve logged what we found, Captain—about six millimeters of … |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 101/33 |
| `inner_d24_06_results#15` · src NL_D24_08_014 | inner_d24_06_results · inner_d24_06_results | Sam | I’ve logged what we found, Captain—about six millimeters of lateral play in the support frame. Tightening the outer straps only buys us a temporary hold, and I’ve laid the chalk baseline beside H2-01. Locking the frame down properly still takes Marek’s tools. | 船长，咱们刚查到的松动我都记了——支架大概六毫米的横向间隙，外层绑带只能临时收紧。H2-01 旁边的粉笔线也画好了。要把支架真正固定住，还得等 Marek 带工具下来。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=CAPTAIN+SAM | … Hold 2, shifting the work light onto the third support bay. ▸ You countersign the inspection log, confirming that today co… |  | H2-01 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 259/84 |
| `inner_d24_06_results#16` · src NL_D24_08_015 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You countersign the inspection log, confirming that today covered inspection and temporary securing—not structural tool bracing. | 你在检查记录上签了见证，确认本日完成的是检查和临时措施，不是工具加固。 | state:res.HOLD2=OPEN & state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=CAPTAIN+SAM | …. Locking the frame down properly still takes Marek’s tools. ▸ You head below to verify the bay and working scope and enter… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 128/35 |
| `inner_d24_06_results#17` · src NL_SS_D24_06_003 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You head below to verify the bay and working scope and enter your notes in the log. Structural bracing still requires Marek’s tools. | 你下舱核对了货舱现场与待处理范围，把记录归进日志。支架本身仍需 Marek 带工具加固。 | state:res.HOLD2=OPEN & !state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=CAPTAIN | …spection and temporary securing—not structural tool bracing. ▸ I’ve cross-checked the timestamps, bay positions, and earlie… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 132/44 |
| `inner_d24_06_results#18` · src NL_SS_D24_06_004 | inner_d24_06_results · inner_d24_06_results | Claire | I’ve cross-checked the timestamps, bay positions, and earlier observation notes. The paper trail’s clean now, though tool bracing still waits on Marek. | 我把报告时间、货舱位置和前后几次观察差异都对了一遍。记录清清楚楚了，工具加固还得等 Marek 腾出手。 | state:res.HOLD2=OPEN & !state:did.HOLD2.INSPECT_SUPPORTS & state:team.HOLD2=CLAIRE | …in the log. Structural bracing still requires Marek’s tools. ▸ That’s as far as Hold 2 got today, Captain. What’s verified … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 151/52 |
| `inner_d24_06_results#19` · src NL_SS_D24_06_049 | inner_d24_06_results · inner_d24_06_results | Marek | That’s as far as Hold 2 got today, Captain. What’s verified is in the log, but tool bracing isn’t signed off yet—it stays open for tomorrow. | 2 号货舱今天先推进到这里，船长。已经核清的部分记进日志了，工具加固没签完，明天得接着收。 | state:res.HOLD2=OPEN & state:on.MAREK=HOLD2 | …trail’s clean now, though tool bracing still waits on Marek. ▸ Marek comes up from below smelling of warm oil and seawater,… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 140/45 |
| `inner_d24_06_results#20` · src NL_D24_08_018 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Marek comes up from below smelling of warm oil and seawater, his red thermos tucked under one arm. He lays the engine log squarely on the chart table and signs the bottom line with a deliberate stroke. | Marek 从下舱走上来，身上带着温热的机油和海水味，胳膊下夹着红保温杯。他把轮机日志端端正正摊在海图桌上，用力在最底下一行签了字。 | state:res.SEA_CHEST=RESOLVED | …ool bracing isn’t signed off yet—it stays open for tomorrow. ▸ Yesterday’s filter job held fine, and the cooling flow ran s… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 201/66 |
| `inner_d24_06_results#21` · src NL_SS_D24_06_005 | inner_d24_06_results · inner_d24_06_results | Marek | Yesterday’s filter job held fine, and the cooling flow ran steady today. Both stages are signed off, Captain. | 昨天清好的滤网没毛病，今天把冷却水流跑稳了。两阶段都签结，船长。 | state:res.SEA_CHEST=RESOLVED & state:sc1e | …rt table and signs the bottom line with a deliberate stroke. ▸ Appreciate you seeing it all the way through, Marek.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 109/32 |
| `inner_d24_06_results#22` · src NL_D24_08_020 | inner_d24_06_results · inner_d24_06_results | Captain / 船长 (zh: 船长) | Appreciate you seeing it all the way through, Marek. | 辛苦你把它从头到尾收干净了，Marek。 | state:res.SEA_CHEST=RESOLVED & state:sc1e | … flow ran steady today. Both stages are signed off, Captain. ▸ Feels better when the engine room isn’t carrying half-finish… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 52/20 |
| `inner_d24_06_results#23` · src NL_SS_D24_06_050 | inner_d24_06_results · inner_d24_06_results | Marek | Feels better when the engine room isn’t carrying half-finished work. I’m going to go get a hot cup before dinner. | 机舱里不再挂着半截活，干起活来到底舒坦些。开饭前我去倒杯热的。 | state:res.SEA_CHEST=RESOLVED & state:sc1e | …Appreciate you seeing it all the way through, Marek. ▸ Filter cleaning, reassembly, and cooling-flow check are all … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/31 |
| `inner_d24_06_results#24` · src NL_SS_D24_06_006 | inner_d24_06_results · inner_d24_06_results | Marek | Filter cleaning, reassembly, and cooling-flow check are all wrapped and signed off together, Captain. | 滤网清理、复装、冷却水流核查，今天一并收完签结了，船长。 | state:res.SEA_CHEST=RESOLVED & !state:sc1e | …-finished work. I’m going to go get a hot cup before dinner. ▸ Appreciate you wrapping that up cleanly, Marek.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 101/28 |
| `inner_d24_06_results#25` · src NL_D24_08_023 | inner_d24_06_results · inner_d24_06_results | Captain / 船长 (zh: 船长) | Appreciate you wrapping that up cleanly, Marek. | 辛苦你把这项检修收干净了，Marek。 | state:res.SEA_CHEST=RESOLVED & !state:sc1e | …flow check are all wrapped and signed off together, Captain. ▸ Good to have the engine room clear. I’m going to go get a ho… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 47/19 |
| `inner_d24_06_results#26` · src NL_D24_08_024 | inner_d24_06_results · inner_d24_06_results | Marek | Good to have the engine room clear. I’m going to go get a hot cup before dinner. | 机舱这块清干净了，干起活来到底舒坦些。开饭前我去倒杯热的。 | state:res.SEA_CHEST=RESOLVED & !state:sc1e | …Appreciate you wrapping that up cleanly, Marek. ▸ Got the sea-chest filter cleared and buttoned back up today,… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 80/29 |
| `inner_d24_06_results#27` · src NL_SS_D24_06_051 | inner_d24_06_results · inner_d24_06_results | Marek | Got the sea-chest filter cleared and buttoned back up today, Captain. Cooling-flow check stays open for tomorrow—logged by stage. | 海底门今天把滤网清完复装了，冷却水流核查留到明天签结，日志我都按实际阶段记清了。 | state:res.SEA_CHEST=OPEN & state:on.MAREK=SEA_CHEST | …ine room clear. I’m going to go get a hot cup before dinner. ▸ Operating logs and observations are filed; professional engi… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 129/40 |
| `inner_d24_06_results#28` · src NL_SS_D24_06_007 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Operating logs and observations are filed; professional engine-room maintenance still awaits Marek’s sign-off. | 相关运行记录与观察已归档，机舱专业维护仍待 Marek 完成并签结。 | state:res.SEA_CHEST=OPEN & !state:on.MAREK=SEA_CHEST | … Cooling-flow check stays open for tomorrow—logged by stage. ▸ Everyday lines and mats are right by the hatch within arm’s … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 110/34 |
| `inner_d24_06_results#29` · src NL_SS_D24_06_008 | inner_d24_06_results · inner_d24_06_results | Sam | Everyday lines and mats are right by the hatch within arm’s reach, and the rest is boxed and lashed tight. Labels face out so nobody has to unstack three crates just to read what’s inside. | 常用的缆具和防滑垫我放在舱口伸手就能拿的地方，余下的全按箱收紧了。标签朝外贴着，谁来拿都不用先把上面的箱子搬开。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=SAM | …ional engine-room maintenance still awaits Marek’s sign-off. ▸ All lashed down solid. Left clean working clearance around t… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 188/56 |
| `inner_d24_06_results#30` · src NL_SS_D24_06_009 | inner_d24_06_results · inner_d24_06_results | Marek | All lashed down solid. Left clean working clearance around the winches and mooring bits—just drop things back on the deck marks when you’re done. | 全固定稳了。系泊和绞盘周围都留出操作空档，用完顺手按地上标的位置放回去就行。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=MAREK | …body has to unstack three crates just to read what’s inside. ▸ You clear the designated gear out of the working zone in ord… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 145/38 |
| `inner_d24_06_results#31` · src NL_SS_D24_06_010 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You clear the designated gear out of the working zone in order of the next two days’ tasks and lash it down. A few less-used tools sit deep in the stack, so you add a brief retrieval note beside the manifest. | 你按接下来两天的工作顺序把指定器材清出工作区、绑紧归位。几件不常用的工具叠得略深，你在舱单旁补了简短的取用说明。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=CAPTAIN | …ts—just drop things back on the deck marks when you’re done. ▸ Everything’s counted, tagged, and logged by crate. Took a li… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 208/56 |
| `inner_d24_06_results#32` · src NL_SS_D24_06_011 | inner_d24_06_results · inner_d24_06_results | Claire | Everything’s counted, tagged, and logged by crate. Took a little longer than I’d hoped—you’ll need to glance at the labels before grabbing something, but nothing’s misplaced. | 每件都清点、贴号、按箱记进表里了。干得比预期慢点，拿东西时得多扫一眼标签，但肯定不会找错地方。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=CLAIRE | …tack, so you add a brief retrieval note beside the manifest. ▸ “Forward section’s cleared and lashed, but the aft side isn’… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 174/47 |
| `inner_d24_06_results#33` · src NL_SS_D24_06_012 | inner_d24_06_results · inner_d24_06_results | Sam | “Forward section’s cleared and lashed, but the aft side isn’t finished yet. I marked the remaining scope on the sheet so we can pick up right there tomorrow.” | “前段这块收妥了，舷侧后面那片还没腾完。我把剩下要收的范围在单子上划出来了，明天接着清。” | state:res.DECK_TIDY=OPEN & state:by.DECK_TIDY=SAM | …e labels before grabbing something, but nothing’s misplaced. ▸ “Forward section’s cleared and lashed, but the aft side isn’… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 158/45 |
| `inner_d24_06_results#34` · src NL_SS_D24_06_012 | inner_d24_06_results · inner_d24_06_results | Marek | “Forward section’s cleared and lashed, but the aft side isn’t finished yet. I marked the remaining scope on the sheet so we can pick up right there tomorrow.” | “前段这块收妥了，舷侧后面那片还没腾完。我把剩下要收的范围在单子上划出来了，明天接着清。” | state:res.DECK_TIDY=OPEN & state:by.DECK_TIDY=MAREK | … scope on the sheet so we can pick up right there tomorrow.” ▸ “Forward section’s cleared and lashed, but the aft side isn’… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 158/45 |
| `inner_d24_06_results#35` · src NL_SS_D24_06_012 | inner_d24_06_results · inner_d24_06_results | Captain / 船长 (zh: 船长) | “Forward section’s cleared and lashed, but the aft side isn’t finished yet. I marked the remaining scope on the sheet so we can pick up right there tomorrow.” | “前段这块收妥了，舷侧后面那片还没腾完。我把剩下要收的范围在单子上划出来了，明天接着清。” | state:res.DECK_TIDY=OPEN & state:by.DECK_TIDY=CAPTAIN | … scope on the sheet so we can pick up right there tomorrow.” ▸ “Forward section’s cleared and lashed, but the aft side isn’… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 158/45 |
| `inner_d24_06_results#36` · src NL_SS_D24_06_012 | inner_d24_06_results · inner_d24_06_results | Claire | “Forward section’s cleared and lashed, but the aft side isn’t finished yet. I marked the remaining scope on the sheet so we can pick up right there tomorrow.” | “前段这块收妥了，舷侧后面那片还没腾完。我把剩下要收的范围在单子上划出来了，明天接着清。” | state:res.DECK_TIDY=OPEN & state:by.DECK_TIDY=CLAIRE | … scope on the sheet so we can pick up right there tomorrow.” ▸ The near rocky shore outside the wheelhouse glass stays cris… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 158/45 |
| `inner_d24_06_results#37` · src NL_SS_D24_06_013 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | The near rocky shore outside the wheelhouse glass stays crisp, while a distant ridgeline landmark that was plain twenty minutes ago has quietly vanished. | 窗外的近岸礁石依然清晰，远处那道原本能望见的山脊地标却不知什么时候隐没了。 |  | … scope on the sheet so we can pick up right there tomorrow.” ▸ This slope disappeared behind the headland, then came back i… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 153/37 |
| `inner_d24_06_results#38` · src NL_SS_D24_06_014 | inner_d24_06_results · inner_d24_06_results | Claire | This slope disappeared behind the headland, then came back into view. I matched the position and time here. This later observation is still unresolved—keep them separate. We’ll need a fresh check at the channel. | 这道坡先被岬角挡住，后来又露出来了。我把船位和时间对在这儿。后面这一处还没对上，先别混在一起。到水道还得重新核对现况。 | state:res.SHORELINE_VIS=DONE & state:by.SHORELINE_VIS=CLAIRE | …mark that was plain twenty minutes ago has quietly vanished. ▸ You match the observations to the ship’s position and circle… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 211/59 |
| `inner_d24_06_results#39` · src NL_SS_D24_06_015 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You match the observations to the ship’s position and circle the landmarks needed for the passage. Unverified stretches remain blank. | 你将几次记录与船位对上，圈出当前航行要用的地标。尚未核实的范围留空。 | state:res.SHORELINE_VIS=DONE & state:by.SHORELINE_VIS=CAPTAIN | …keep them separate. We’ll need a fresh check at the channel. ▸ Once we rounded that point, the slope came back. I drew what… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 133/34 |
| `inner_d24_06_results#40` · src NL_SS_D24_06_016 | inner_d24_06_results · inner_d24_06_results | Sam | Once we rounded that point, the slope came back. I drew what I saw; didn’t guess the distance. These have times, but this one only has the order. | 这个角转过去，后面的坡又露出来了。我画的是看见的样子，距离没敢凭眼睛填。这几次能对上时间，这处只记了先后。 | state:res.SHORELINE_VIS=DONE & state:by.SHORELINE_VIS=SAM | …s needed for the passage. Unverified stretches remain blank. ▸ Times and what vanished are in the log. I haven’t pinned dow… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 145/53 |
| `inner_d24_06_results#41` · src NL_SS_D24_06_017 | inner_d24_06_results · inner_d24_06_results | Marek | Times and what vanished are in the log. I haven’t pinned down the cause for these bearings. | 看见和看不见的时间都记了。这几处原因没核清。 | state:res.SHORELINE_VIS=DONE & state:by.SHORELINE_VIS=MAREK | …distance. These have times, but this one only has the order. ▸ No continuous shoreline watch was assigned today; the wheelh… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 91/22 |
| `inner_d24_06_results#42` · src NL_SS_D24_06_018 | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | No continuous shoreline watch was assigned today; the wheelhouse continues working off standard navigational watch reports. | 今天没有额外安排连续岸线观测；驾驶台仍通过常规值守记录掌握基本航行信息。 | state:res.SHORELINE_VIS=NONE | …the log. I haven’t pinned down the cause for these bearings. ▸ With coastal watch picking up, the binoculars, night-glass s… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 123/36 |
| `inner_d24_06_results#43` · src NL_SS_OP_D24_O1_INTRO | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | With coastal watch picking up, the binoculars, night-glass spares, and range accessories need a proper serviceability check. | 沿岸观测频次上来后，望远镜、备用夜视镜与测距配件的可用状态一直没细盘过。 | state:res.24-O1=DONE | …e continues working off standard navigational watch reports. ▸ You inspect the full kit against what the sound actually dem… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/36 |
| `inner_d24_06_results#44` · src NL_SS_OP_D24_O1_CAP | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You inspect the full kit against what the sound actually demands, sorting ready-to-use sets, backups, and lenses showing dampness right beside the wheelhouse rack. | 你按内海实际观察需要逐件检查了整套配置，把能直接上手的、备用的和镜片受潮需留意的分格标清，放回驾驶台手边。 | state:res.24-O1=DONE & state:by.24-O1=CAPTAIN | …s, and range accessories need a proper serviceability check. ▸ Condition notes and serial inventory are complete. I left th… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 163/53 |
| `inner_d24_06_results#45` · src NL_SS_OP_D24_O1_CLA | inner_d24_06_results · inner_d24_06_results | Claire | Condition notes and serial inventory are complete. I left the locker layout mostly as-is, ordered by number. | 器材状态和编号清单我都核完整了。具体怎么摆顺手没怎么动，都在柜子里按号排着。 | state:res.24-O1=DONE & state:by.24-O1=CLAIRE | …nd lenses showing dampness right beside the wheelhouse rack. ▸ Checked seals and focus tension across the lot and tightened… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 108/38 |
| `inner_d24_06_results#46` · src NL_SS_OP_D24_O1_MAR | inner_d24_06_results · inner_d24_06_results | Marek | Checked seals and focus tension across the lot and tightened two loose mounts. Just marked pass or hold on the sheet. | 密封圈和调焦阻尼我挨个试了一遍，有两处轻微松动的顺手紧好了。清单我只记了能不能用。 | state:res.24-O1=DONE & state:by.24-O1=MAREK | …e. I left the locker layout mostly as-is, ordered by number. ▸ Cleaned the two best pairs and hung them right by the wheelh… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 117/41 |
| `inner_d24_06_results#47` · src NL_SS_OP_D24_O1_SAM | inner_d24_06_results · inner_d24_06_results | Sam | Cleaned the two best pairs and hung them right by the wheelhouse door where anyone can grab them. Kept the written notes brief. | 我把最常用的那两副挑出来擦净挂在门边，拿起来最顺手。纸面记录写得简略了些。 | state:res.24-O1=DONE & state:by.24-O1=SAM | …ned two loose mounts. Just marked pass or hold on the sheet. ▸ With maintenance still open, spare gaskets, pine wedges, and… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 127/37 |
| `inner_d24_06_results#48` · src NL_SS_OP_D24_O2_INTRO | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | With maintenance still open, spare gaskets, pine wedges, and fasteners in the storeroom need exact locations and counts verified. | 船上仍有未完维修，物料间里的备用垫片、木楔与紧固件堆得杂，需要核清位置与数量。 | state:res.24-O2=DONE | …or where anyone can grab them. Kept the written notes brief. ▸ Counted and tagged. Parts list, shelf numbers, quantities, a… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 129/39 |
| `inner_d24_06_results#49` · src NL_SS_OP_D24_O2_CLA | inner_d24_06_results · inner_d24_06_results | Claire | Counted and tagged. Parts list, shelf numbers, quantities, and labels all match now—no hunting around when work starts. | 清点完了。物料清单、货架号、数量和标签现在一一对得上，明天开工不用满舱翻。 | state:res.24-O2=DONE & state:by.24-O2=CLAIRE | …s in the storeroom need exact locations and counts verified. ▸ Pulled every usable size that matches the open work sheets t… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 119/37 |
| `inner_d24_06_results#50` · src NL_SS_OP_D24_O2_MAR | inner_d24_06_results · inner_d24_06_results | Marek | Pulled every usable size that matches the open work sheets to the front shelf and penciled substitute specs on the bin lids. | 对照维修单把能顶用的规格全挑出来摆在前排了，尺寸和代用件的技术备注写在箱盖上。 | state:res.24-O2=DONE & state:by.24-O2=MAREK | …and labels all match now—no hunting around when work starts. ▸ Everything’s located, staged in reach, and labeled in big ma… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/39 |
| `inner_d24_06_results#51` · src NL_SS_OP_D24_O2_SAM | inner_d24_06_results · inner_d24_06_results | Sam | Everything’s located, staged in reach, and labeled in big marker. Actual repairs still wait on a shift. | 找齐了，按取用顺序挪到好搬的位置，外头贴了大字标牌。维修本身还得等真正派工。 | state:res.24-O2=DONE & state:by.24-O2=SAM | …e front shelf and penciled substitute specs on the bin lids. ▸ You track down the main spares listed on the work sheets and… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 103/38 |
| `inner_d24_06_results#52` · src NL_SS_OP_D24_O2_CAP | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You track down the main spares listed on the work sheets and note the general bays, leaving finer sorting for when tools come out. | 你把维修单上指明的主要备件找齐归堆，记下了大体货架位置，细项存放留待开工时再取。 | state:res.24-O2=DONE & state:by.24-O2=CAPTAIN | …labeled in big marker. Actual repairs still wait on a shift. ▸ Two entries from the last couple of days show mismatched han… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/40 |
| `inner_d24_06_results#53` · src NL_SS_OP_D24_O3_INTRO | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Two entries from the last couple of days show mismatched handover times or missing sources and need tracing back to the originals. | 翻看前两天的航行与机舱记录时，有两处交接时间和来源对不上，需要查清原底稿。 | state:res.24-O3=DONE | …general bays, leaving finer sorting for when tools come out. ▸ Laying both logs along the voyage sequence clarifies the wat… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/37 |
| `inner_d24_06_results#54` · src NL_SS_OP_D24_O3_CAP | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Laying both logs along the voyage sequence clarifies the watch offset immediately; you note the explanation cleanly in the margin. | 你顺着这两天的航行顺序把两份记录重新排了一遍，前后因果和换班时差立刻对上了，把解释补在了页边。 | state:res.24-O3=DONE & state:by.24-O3=CAPTAIN | …s or missing sources and need tracing back to the originals. ▸ Found the original sheets. One was just logged twenty minute… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/47 |
| `inner_d24_06_results#55` · src NL_SS_OP_D24_O3_CLA | inner_d24_06_results · inner_d24_06_results | Claire | Found the original sheets. One was just logged twenty minutes late at watch change, the second source is filled in now, and the one genuinely uncertain entry stays flagged. | 原始抄本找到了。一处只是换班记录晚写了二十分钟，另一处来源我也补全了，还有一条拿不准的继续标着待核。 | state:res.24-O3=DONE & state:by.24-O3=CLAIRE | …immediately; you note the explanation cleanly in the margin. ▸ Engine-room timestamps and gauge logs line up fine. I left t… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 172/50 |
| `inner_d24_06_results#56` · src NL_SS_OP_D24_O3_MAR | inner_d24_06_results · inner_d24_06_results | Marek | Engine-room timestamps and gauge logs line up fine. I left the wheelhouse-side entries alone. | 机舱这边的时间和仪表读数我都对准了，没问题。驾驶台那边怎么记的我没多插手。 | state:res.24-O3=DONE & state:by.24-O3=MAREK | …in now, and the one genuinely uncertain entry stays flagged. ▸ Got the actual sequence of what happened on deck straightene… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 93/37 |
| `inner_d24_06_results#57` · src NL_SS_OP_D24_O3_SAM | inner_d24_06_results · inner_d24_06_results | Sam | Got the actual sequence of what happened on deck straightened out. Didn’t dig up every original minute-by-minute slip, though. | 我把当时现场发生的先后经过理清楚了，看着挺顺。就是具体到几分几秒的原始来源没全翻出来。 | state:res.24-O3=DONE & state:by.24-O3=SAM | …logs line up fine. I left the wheelhouse-side entries alone. ▸ Coastal damp is creeping in; a specific batch of paper tags,… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 126/43 |
| `inner_d24_06_results#58` · src NL_SS_OP_D24_O4_INTRO | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | Coastal damp is creeping in; a specific batch of paper tags, wrappings, and small attachments needs dry stowing before the ink runs. | 内海湿气重，舱口附近那批纸质标签、密封袋和零散附件再不防潮归位，字迹很快会洇开。 | state:res.24-O4=DONE | … Didn’t dig up every original minute-by-minute slip, though. ▸ You pack the batch into dry boxes by how soon each item will… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 132/40 |
| `inner_d24_06_results#59` · src NL_SS_OP_D24_O4_CAP | inner_d24_06_results · inner_d24_06_results | Narration / 旁白 | You pack the batch into dry boxes by how soon each item will be needed, top-loading the essentials and logging the new spots. | 你按接下来几天的取用优先级把这批小件分装进干燥箱，最要紧的放在最上层，顺手登清了位置。 | state:res.24-O4=DONE & state:by.24-O4=CAPTAIN | …and small attachments needs dry stowing before the ink runs. ▸ Sorted them by how badly they hate dampness and put quick-la… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 125/43 |
| `inner_d24_06_results#60` · src NL_SS_OP_D24_O4_SAM | inner_d24_06_results · inner_d24_06_results | Sam | Sorted them by how badly they hate dampness and put quick-latch bags on the everyday bits. Left the Hold 2 framing untouched. | 按怕潮程度分开装好了，平时常拿的那几包留了开口卡扣，不耽误干活。没碰货舱支架那边。 | state:res.24-O4=DONE & state:by.24-O4=SAM | …eeded, top-loading the essentials and logging the new spots. ▸ Every tag’s copied onto waterproof stock and boxed tight. Ta… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 125/41 |
| `inner_d24_06_results#61` · src NL_SS_OP_D24_O4_CLA | inner_d24_06_results · inner_d24_06_results | Claire | Every tag’s copied onto waterproof stock and boxed tight. Takes an extra strip of tape to open, but nothing’s getting wet. | 标签全部补抄防潮、清点入盒了。箱子封得比较严，拿的时候要多拆一层胶带，但绝不会受潮。 | state:res.24-O4=DONE & state:by.24-O4=CLAIRE | …ags on the everyday bits. Left the Hold 2 framing untouched. ▸ Moved the lot into the dry steel locker—moisture won’t touch… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 122/42 |
| `inner_d24_06_results#62` · src NL_SS_OP_D24_O4_MAR | inner_d24_06_results · inner_d24_06_results | Marek | Moved the lot into the dry steel locker—moisture won’t touch it. Grouped them rough by size. | 都挪到干燥稳妥的铁柜里了，防潮肯定没问题。分类我按大小归的，算不上太细。 | state:res.24-O4=DONE & state:by.24-O4=MAREK | …s an extra strip of tape to open, but nothing’s getting wet. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 92/36 |

## inner_d24_07_arrive

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_07_arrive#0` · src NL_SS_D24_07_001 | inner_d24_07_arrive · inner_d24_07_arrive | Narration / 旁白 | The ship reaches the designated holding area. Claire lays the latest check beside the chart. | 船抵达预定待航水域。Claire 把最新核查放在海图旁。 |  | ▸ Today’s shoreline notes are here. Verified obstruction and u… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 92/28 |
| `inner_d24_07_arrive#1` · src NL_SS_D24_07_002 | inner_d24_07_arrive · inner_d24_07_arrive | Claire | Today’s shoreline notes are here. Verified obstruction and unresolved observations are separate. We still need a fresh check at the entrance. | 今天的岸线记录在这儿。已经核实的遮挡和未解释的观察分开了。到入口还得重新核对。 | state:seen.EV_SS_D24_SHORELINE_LOG & state:by.SHORELINE_VIS=CLAIRE | …holding area. Claire lays the latest check beside the chart. ▸ Today’s shoreline notes help identify landmarks. We still ne… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 141/39 |
| `inner_d24_07_arrive#2` · src NL_SS_D24_07_023 | inner_d24_07_arrive · inner_d24_07_arrive | Claire | Today’s shoreline notes help identify landmarks. We still need the current conditions before entering. | 今天的岸线笔记能帮着认地标。进水道前还得看现在的情况。 | state:seen.EV_SS_D24_SHORELINE_LOG & !state:by.SHORELINE_VIS=CLAIRE | …s are separate. We still need a fresh check at the entrance. ▸ The routine watch records are here. No supplementary shoreli… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 102/27 |
| `inner_d24_07_arrive#3` · src NL_SS_D24_07_003 | inner_d24_07_arrive · inner_d24_07_arrive | Claire | The routine watch records are here. No supplementary shoreline report today. | 常规值班的记录在这儿，没有额外岸线报告。 | !state:seen.EV_SS_D24_SHORELINE_LOG | …marks. We still need the current conditions before entering. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 76/20 |

## inner_d24_07_status

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_07_status#0` · src NL_SS_D24_07_027 | inner_d24_07_status · inner_d24_07_status | Claire | The current check supports passage. The bend blocks our view, but we have no new restriction. | 按现在核到的情况，可以走。弯后看不全是地形挡着，没有新的限制。 | state:gullmain | ▸ The observations aren’t enough to support the original plan … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 93/31 |
| `inner_d24_07_status#1` · src NL_SS_D24_07_024 | inner_d24_07_status · inner_d24_07_status | Claire | The observations aren’t enough to support the original plan yet. Let’s stay here. | 现在这份观察还不够，原来的进法暂时用不了。先留在这里。 | !state:gullmain | …e. The bend blocks our view, but we have no new restriction. ▸ We can watch for another twenty minutes. I’ll report changes… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 81/27 |
| `inner_d24_07_status#2` · src NL_SS_D24_07_025 | inner_d24_07_status · inner_d24_07_status | Claire | We can watch for another twenty minutes. I’ll report changes straight away, though we may learn nothing new. | 可以在这里再看一轮变化。有新情况马上报，不过也可能还是这样。 | state:gullcan.WAIT_1 | …’t enough to support the original plan yet. Let’s stay here. ▸ We can watch for another twenty minutes. I’ll report changes… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 108/30 |
| `inner_d24_07_status#3` · src NL_SS_D24_07_025 | inner_d24_07_status · inner_d24_07_status | Claire | We can watch for another twenty minutes. I’ll report changes straight away, though we may learn nothing new. | 可以在这里再看一轮变化。有新情况马上报，不过也可能还是这样。 | state:gullcan.WAIT_2 | …port changes straight away, though we may learn nothing new. ▸ Ship time: {{currentShipTimeDisplay}} \| Confirmed: {{gullCu… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 108/30 |
| `inner_d24_07_status#4` · src NL_SS_D24_07_004 | inner_d24_07_status · inner_d24_07_status | Narration / 旁白 | Ship time: {{currentShipTimeDisplay}} \| Confirmed: {{gullCutConfirmedConditions}} \| Unknown: {{gullCutUnknowns}} \| Next review: {{gullCutNextInfoSource}} \| Wait: {{gullCutWaitDuration}} \| Approach and transit: {{gullCutMainDuration}} | 船时：{{currentShipTimeDisplay}}｜已确认：{{gullCutConfirmedConditions}}｜未知：{{gullCutUnknowns}}｜下次复核：{{gullCutNextInfoSource}}｜等待：{{gullCutWaitDuration}}｜接近及通航：{{gullCutMainDuration}} |  | …port changes straight away, though we may learn nothing new. ▸  | {{currentShipTimeDisplay}} & {{gullCutConfirmedConditions}} & {{gullCutUnknowns}} & {{gullCutNextInfoSource}} & {{gullCutWaitDuration}} & {{gullCutMainDuration}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 233/175 |

## inner_d24_07_decide

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_07_decide#0.proceed` · src NL_SS_D24_07_005 | inner_d24_07_decide · inner_d24_07_decide | Captain (player choice) / 船长（玩家选项） | Proceed as planned. | 按计划进。 | state:gullcan.PROCEED | ▸ All right. Let’s go in.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 19/5 · short UI |
| `inner_d24_07_decide#0.proceed.0` · src NL_SS_D24_07_008 | inner_d24_07_decide · inner_d24_07_decide | Captain / 船长 (zh: 船长) | All right. Let’s go in. | 好，进水道。 | after choosing "proceed" | …Proceed as planned. ▸ The wheelhouse falls quiet as the ship heads toward the entr… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 23/6 |
| `inner_d24_07_decide#0.proceed.1` · src NL_SS_D24_07_009 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | The wheelhouse falls quiet as the ship heads toward the entrance. | 驾驶台安静下来，船向入口驶去。 | after choosing "proceed" | …All right. Let’s go in. ▸ The ship clears the channel. The far shore slips astern, and… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 65/15 |
| `inner_d24_07_decide#0.proceed.2` · src NL_SS_D24_07_010 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | The ship clears the channel. The far shore slips astern, and you log the passage time. | 船实际通过水道，远处岸线从侧窗向后退去。你记下通过时刻。 | after choosing "proceed" | …heelhouse falls quiet as the ship heads toward the entrance. ▸ Wait another twenty minutes.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 86/28 |
| `inner_d24_07_decide#0.wait1` · src NL_SS_D24_07_006 | inner_d24_07_decide · inner_d24_07_decide | Captain (player choice) / 船长（玩家选项） | Wait another twenty minutes. | 再等二十分钟。 | state:gullcan.WAIT_1 | …l. The far shore slips astern, and you log the passage time. ▸ The watch continues; you log this interval of waiting.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 28/7 · short UI |
| `inner_d24_07_decide#0.wait1.0` · src NL_SS_D24_07_011 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | The watch continues; you log this interval of waiting. | 值班照常继续，你记下这轮等待的时间。 | after choosing "wait1" | …Wait another twenty minutes. ▸ The latest observations line up. We can enter on the updated… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 54/18 |
| `inner_d24_07_decide#0.wait1.1` · src NL_SS_D24_07_012 | inner_d24_07_decide · inner_d24_07_decide | Claire | The latest observations line up. We can enter on the updated plan. | 现在对上了，可以按更新后的计划进。 | after choosing "wait1" & state:gullmain & state:gullchange | …The watch continues; you log this interval of waiting. ▸ Much the same as before. No new restriction. The original pl… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/17 |
| `inner_d24_07_decide#0.wait1.2` · src NL_SS_D24_07_014 | inner_d24_07_decide · inner_d24_07_decide | Claire | Much the same as before. No new restriction. The original plan still applies. | 跟刚才差不多，没多出新的限制。原来的计划还适用。 | after choosing "wait1" & state:gullmain & !state:gullchange | …test observations line up. We can enter on the updated plan. ▸ We’ve checked again. Still not enough.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/24 |
| `inner_d24_07_decide#0.wait1.3` · src NL_SS_D24_07_026 | inner_d24_07_decide · inner_d24_07_decide | Claire | We’ve checked again. Still not enough. | 又看过一次，还没补齐。 | after choosing "wait1" & !state:gullmain | …before. No new restriction. The original plan still applies. ▸ Wait another twenty minutes.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/11 |
| `inner_d24_07_decide#0.wait2` · src NL_SS_D24_07_006 | inner_d24_07_decide · inner_d24_07_decide | Captain (player choice) / 船长（玩家选项） | Wait another twenty minutes. | 再等二十分钟。 | state:gullcan.WAIT_2 | …We’ve checked again. Still not enough. ▸ The watch continues; you log this interval of waiting.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 28/7 · short UI |
| `inner_d24_07_decide#0.wait2.0` · src NL_SS_D24_07_011 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | The watch continues; you log this interval of waiting. | 值班照常继续，你记下这轮等待的时间。 | after choosing "wait2" | …Wait another twenty minutes. ▸ The latest observations line up. We can enter on the updated… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 54/18 |
| `inner_d24_07_decide#0.wait2.1` · src NL_SS_D24_07_012 | inner_d24_07_decide · inner_d24_07_decide | Claire | The latest observations line up. We can enter on the updated plan. | 现在对上了，可以按更新后的计划进。 | after choosing "wait2" & state:gullmain & state:gullchange | …The watch continues; you log this interval of waiting. ▸ Much the same as before. No new restriction. The original pl… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/17 |
| `inner_d24_07_decide#0.wait2.2` · src NL_SS_D24_07_014 | inner_d24_07_decide · inner_d24_07_decide | Claire | Much the same as before. No new restriction. The original plan still applies. | 跟刚才差不多，没多出新的限制。原来的计划还适用。 | after choosing "wait2" & state:gullmain & !state:gullchange | …test observations line up. We can enter on the updated plan. ▸ We’ve checked again. Still not enough.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/24 |
| `inner_d24_07_decide#0.wait2.3` · src NL_SS_D24_07_026 | inner_d24_07_decide · inner_d24_07_decide | Claire | We’ve checked again. Still not enough. | 又看过一次，还没补齐。 | after choosing "wait2" & !state:gullmain | …before. No new restriction. The original plan still applies. ▸ Review sources and unknowns… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/11 |
| `inner_d24_07_decide#0.review` · src NL_SS_D24_07_028 | inner_d24_07_decide · inner_d24_07_decide | Captain (player choice) / 船长（玩家选项） | Review sources and unknowns | 展开当前来源与未知 |  | …We’ve checked again. Still not enough. ▸ Ship time: {{currentShipTimeDisplay}} \| Confirmed: {{gullCu… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 27/9 · short UI |
| `inner_d24_07_decide#0.review.0` · src NL_SS_D24_07_004 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | Ship time: {{currentShipTimeDisplay}} \| Confirmed: {{gullCutConfirmedConditions}} \| Unknown: {{gullCutUnknowns}} \| Next review: {{gullCutNextInfoSource}} \| Wait: {{gullCutWaitDuration}} \| Approach and transit: {{gullCutMainDuration}} | 船时：{{currentShipTimeDisplay}}｜已确认：{{gullCutConfirmedConditions}}｜未知：{{gullCutUnknowns}}｜下次复核：{{gullCutNextInfoSource}}｜等待：{{gullCutWaitDuration}}｜接近及通航：{{gullCutMainDuration}} | after choosing "review" | …Review sources and unknowns ▸ Remain under the overnight holding plan; review again tomorr… | {{currentShipTimeDisplay}} & {{gullCutConfirmedConditions}} & {{gullCutUnknowns}} & {{gullCutNextInfoSource}} & {{gullCutWaitDuration}} & {{gullCutMainDuration}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 233/175 |
| `inner_d24_07_decide#0.hold` · src NL_SS_D24_07_020 | inner_d24_07_decide · inner_d24_07_decide | Captain (player choice) / 船长（玩家选项） | Remain under the overnight holding plan; review again tomorrow morning. | 按预定夜间待航安排留下，明早重新核查。 | state:gullcan.HOLD | …tDuration}} \| Approach and transit: {{gullCutMainDuration}} ▸ Remaining here delays passage. The next planned review is Da… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 71/19 |
| `inner_d24_07_decide#0.hold.0` · src NL_SS_D24_07_029 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | Remaining here delays passage. The next planned review is Day 25 at 07:30; if passage is then possible, the crossing will be at least 15 hours 10 minutes later than the baseline. | 继续待航将推迟航程；下一次计划复核为 第 25 天 07:30。与正常航程相比，若届时可通过，将晚至少15小时10分钟。 | after choosing "hold" | …r the overnight holding plan; review again tomorrow morning. ▸ You log the actual holding position and delay. Required moni… |  | 25 & 07:30 & 15 h & 10 min | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 178/60 |
| `inner_d24_07_decide#0.hold.1` · src NL_SS_D24_07_021 | inner_d24_07_decide · inner_d24_07_decide | Narration / 旁白 | You log the actual holding position and delay. Required monitoring continues. | 你将实际待航位置和延期记入日志。必要监测照常进行。 | after choosing "hold" | …ill be at least 15 hours 10 minutes later than the baseline. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/25 |

## inner_d24_07_decide_last

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_07_decide_last#0.proceed` · src NL_SS_D24_07_005 | inner_d24_07_decide_last · inner_d24_07_decide_last | Captain (player choice) / 船长（玩家选项） | Proceed as planned. | 按计划进。 | state:gullcan.PROCEED | ▸ All right. Let’s go in.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 19/5 · short UI |
| `inner_d24_07_decide_last#0.proceed.0` · src NL_SS_D24_07_008 | inner_d24_07_decide_last · inner_d24_07_decide_last | Captain / 船长 (zh: 船长) | All right. Let’s go in. | 好，进水道。 | after choosing "proceed" | …Proceed as planned. ▸ The wheelhouse falls quiet as the ship heads toward the entr… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 23/6 |
| `inner_d24_07_decide_last#0.proceed.1` · src NL_SS_D24_07_009 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | The wheelhouse falls quiet as the ship heads toward the entrance. | 驾驶台安静下来，船向入口驶去。 | after choosing "proceed" | …All right. Let’s go in. ▸ The ship clears the channel. The far shore slips astern, and… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 65/15 |
| `inner_d24_07_decide_last#0.proceed.2` · src NL_SS_D24_07_010 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | The ship clears the channel. The far shore slips astern, and you log the passage time. | 船实际通过水道，远处岸线从侧窗向后退去。你记下通过时刻。 | after choosing "proceed" | …heelhouse falls quiet as the ship heads toward the entrance. ▸ Wait another twenty minutes.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 86/28 |
| `inner_d24_07_decide_last#0.wait1` · src NL_SS_D24_07_006 | inner_d24_07_decide_last · inner_d24_07_decide_last | Captain (player choice) / 船长（玩家选项） | Wait another twenty minutes. | 再等二十分钟。 | state:gullcan.WAIT_1 | …l. The far shore slips astern, and you log the passage time. ▸ The watch continues; you log this interval of waiting.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 28/7 · short UI |
| `inner_d24_07_decide_last#0.wait1.0` · src NL_SS_D24_07_011 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | The watch continues; you log this interval of waiting. | 值班照常继续，你记下这轮等待的时间。 | after choosing "wait1" | …Wait another twenty minutes. ▸ The latest observations line up. We can enter on the updated… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 54/18 |
| `inner_d24_07_decide_last#0.wait1.1` · src NL_SS_D24_07_012 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | The latest observations line up. We can enter on the updated plan. | 现在对上了，可以按更新后的计划进。 | after choosing "wait1" & state:gullmain & state:gullchange | …The watch continues; you log this interval of waiting. ▸ Much the same as before. No new restriction. The original pl… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/17 |
| `inner_d24_07_decide_last#0.wait1.2` · src NL_SS_D24_07_014 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | Much the same as before. No new restriction. The original plan still applies. | 跟刚才差不多，没多出新的限制。原来的计划还适用。 | after choosing "wait1" & state:gullmain & !state:gullchange | …test observations line up. We can enter on the updated plan. ▸ We’ve checked again. Still not enough.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/24 |
| `inner_d24_07_decide_last#0.wait1.3` · src NL_SS_D24_07_026 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | We’ve checked again. Still not enough. | 又看过一次，还没补齐。 | after choosing "wait1" & !state:gullmain | …before. No new restriction. The original plan still applies. ▸ Wait another twenty minutes.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/11 |
| `inner_d24_07_decide_last#0.wait2` · src NL_SS_D24_07_006 | inner_d24_07_decide_last · inner_d24_07_decide_last | Captain (player choice) / 船长（玩家选项） | Wait another twenty minutes. | 再等二十分钟。 | state:gullcan.WAIT_2 | …We’ve checked again. Still not enough. ▸ The watch continues; you log this interval of waiting.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 28/7 · short UI |
| `inner_d24_07_decide_last#0.wait2.0` · src NL_SS_D24_07_011 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | The watch continues; you log this interval of waiting. | 值班照常继续，你记下这轮等待的时间。 | after choosing "wait2" | …Wait another twenty minutes. ▸ The latest observations line up. We can enter on the updated… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 54/18 |
| `inner_d24_07_decide_last#0.wait2.1` · src NL_SS_D24_07_012 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | The latest observations line up. We can enter on the updated plan. | 现在对上了，可以按更新后的计划进。 | after choosing "wait2" & state:gullmain & state:gullchange | …The watch continues; you log this interval of waiting. ▸ Much the same as before. No new restriction. The original pl… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/17 |
| `inner_d24_07_decide_last#0.wait2.2` · src NL_SS_D24_07_014 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | Much the same as before. No new restriction. The original plan still applies. | 跟刚才差不多，没多出新的限制。原来的计划还适用。 | after choosing "wait2" & state:gullmain & !state:gullchange | …test observations line up. We can enter on the updated plan. ▸ We’ve checked again. Still not enough.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/24 |
| `inner_d24_07_decide_last#0.wait2.3` · src NL_SS_D24_07_026 | inner_d24_07_decide_last · inner_d24_07_decide_last | Claire | We’ve checked again. Still not enough. | 又看过一次，还没补齐。 | after choosing "wait2" & !state:gullmain | …before. No new restriction. The original plan still applies. ▸ Remain under the overnight holding plan; review again tomorr… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/11 |
| `inner_d24_07_decide_last#0.hold` · src NL_SS_D24_07_020 | inner_d24_07_decide_last · inner_d24_07_decide_last | Captain (player choice) / 船长（玩家选项） | Remain under the overnight holding plan; review again tomorrow morning. | 按预定夜间待航安排留下，明早重新核查。 | state:gullcan.HOLD | …We’ve checked again. Still not enough. ▸ Remaining here delays passage. The next planned review is Da… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 71/19 |
| `inner_d24_07_decide_last#0.hold.0` · src NL_SS_D24_07_029 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | Remaining here delays passage. The next planned review is Day 25 at 07:30; if passage is then possible, the crossing will be at least 15 hours 10 minutes later than the baseline. | 继续待航将推迟航程；下一次计划复核为 第 25 天 07:30。与正常航程相比，若届时可通过，将晚至少15小时10分钟。 | after choosing "hold" | …r the overnight holding plan; review again tomorrow morning. ▸ You log the actual holding position and delay. Required moni… |  | 25 & 07:30 & 15 h & 10 min | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 178/60 |
| `inner_d24_07_decide_last#0.hold.1` · src NL_SS_D24_07_021 | inner_d24_07_decide_last · inner_d24_07_decide_last | Narration / 旁白 | You log the actual holding position and delay. Required monitoring continues. | 你将实际待航位置和延期记入日志。必要监测照常进行。 | after choosing "hold" | …ill be at least 15 hours 10 minutes later than the baseline. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/25 |

## inner_d24_08_summary

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_08_summary#0` · src NL_SS_D24_08_001 | inner_d24_08_summary · inner_d24_08_summary | Claire | Old repairs are signed off and the foredeck’s cleared. Marek’s free tomorrow, and we can put our heads into the freshwater numbers and the next stretch. | 旧维修都签结了，甲板也腾清归位。明早 Marek 可以接别的活，咱们也能专心把后段航程和淡水算清楚。 | state:maint=CLEARED & state:deck=RESOLVED | ▸ Below decks is finally clear, so Marek has open hands tomorr… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 152/50 |
| `inner_d24_08_summary#1` · src NL_SS_D24_08_002 | inner_d24_08_summary · inner_d24_08_summary | Claire | Below decks is finally clear, so Marek has open hands tomorrow. The deck gear’s still on the board, though—needs wrapping before Day 26. | 底舱的旧账总算清干净了，明天 Marek 能腾出手。不过甲板那片器材还在清单上，得在 第 26 天靠泊前收完。 | state:maint=CLEARED & !state:deck=RESOLVED | … our heads into the freshwater numbers and the next stretch. ▸ Clearing the deck today will save us time tomorrow. The rema… |  | 26 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 136/55 |
| `inner_d24_08_summary#2` · src NL_SS_D24_08_003 | inner_d24_08_summary · inner_d24_08_summary | Claire | Clearing the deck today will save us time tomorrow. The remaining repair hits day three in the morning, so Marek’s spoken for first thing. | 甲板腾清了，明天取东西能省不少劲。底舱剩下的维修明天到第三天了，一早得先排给 Marek。 | !state:maint=CLEARED & state:deck=RESOLVED | …r’s still on the board, though—needs wrapping before Day 26. ▸ Marek has to take the remaining repair first thing tomorrow,… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 138/45 |
| `inner_d24_08_summary#3` · src NL_SS_D24_08_004 | inner_d24_08_summary · inner_d24_08_summary | Claire | Marek has to take the remaining repair first thing tomorrow, deck gear’s still open, and new work’s coming onto the board. Tomorrow’s going to be tight. | 明天 Marek 一早就得先顶剩下的维修，甲板整理也还没收尾，加上新到的事，明天人手会紧一些。 | !state:maint=CLEARED & !state:deck=RESOLVED | …day three in the morning, so Marek’s spoken for first thing. ▸ Step out on deck for Cape Wren at dusk… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 152/47 |
| `inner_d24_08_summary#4.cape` · src NL_SS_D24_08_005 | inner_d24_08_summary · inner_d24_08_summary | Captain (player choice) / 船长（玩家选项） | Step out on deck for Cape Wren at dusk | 去甲板看看傍晚的 Cape Wren | state:capephoto | … work’s coming onto the board. Tomorrow’s going to be tight. ▸ Step into the mess before night-watch handover… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 38/18 · short UI |
| `inner_d24_08_summary#4.mess` · src NL_SS_D24_08_006 | inner_d24_08_summary · inner_d24_08_summary | Captain (player choice) / 船长（玩家选项） | Step into the mess before night-watch handover | 先去餐厅歇一会儿，准备夜班交接 | !state:capephoto | …Step out on deck for Cape Wren at dusk ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 46/15 · short UI |

## inner_d24_09_cape

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_09_cape#0` · src NL_SS_D24_09_001 | inner_d24_09_cape · inner_d24_09_cape | Narration / 旁白 | The lighthouse comes into view beyond the slope. | 灯塔从山坡侧面露出来。 |  | ▸ Twenty-four days out, and this is still the best part of the… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 48/11 |
| `inner_d24_09_cape#1` · src NL_D24_10_002 | inner_d24_09_cape · inner_d24_09_cape | Claire | Twenty-four days out, and this is still the best part of the passage. | 出海二十四天了，这依然是整趟航程最舒服的一刻。 |  | …The lighthouse comes into view beyond the slope. ▸ Quiet, too. Even the hull stops complaining for a minute.… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 69/23 |
| `inner_d24_09_cape#2` · src NL_D24_10_003 | inner_d24_09_cape · inner_d24_09_cape | Marek | Quiet, too. Even the hull stops complaining for a minute. | 也清静，连船壳听着都没那么闹脾气了。 |  | …ur days out, and this is still the best part of the passage. ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 57/18 |

## inner_d24_09_photo

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_09_photo#0` · src NL_SS_D24_09_003 | inner_d24_09_photo · inner_d24_09_photo | Sam | The tower’s clear of the slope now. Shall we keep a picture? | 现在能把塔和后面的坡分开了。要留一张吗？ |  | ▸ He glances down at the instant camera, then back at the shor… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 60/20 |
| `inner_d24_09_photo#1` · src NL_SS_D24_09_004 | inner_d24_09_photo · inner_d24_09_photo | Narration / 旁白 | He glances down at the instant camera, then back at the shore, leaving the call to you. | 他看了一眼手里那台拍立得相机，又看向岸线，没有伸手替你决定。 |  | …The tower’s clear of the slope now. Shall we keep a picture? ▸ Take a Photo (Shared film left: {{sharedFilmRemaining}})… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 87/30 |
| `inner_d24_09_photo#2.take` · src NL_D24_03_005 | inner_d24_09_photo · inner_d24_09_photo | Captain (player choice) / 船长（玩家选项） | Take a Photo (Shared film left: {{sharedFilmRemaining}}) | 拍一张留念（共用相纸余 {{sharedFilmRemaining}} 张） | state:canphoto.inner_photo_ss_d24_cape_wren & state:capephoto | …ant camera, then back at the shore, leaving the call to you. ▸ Looked big when I took it. Tiny on the print. I’d better wri… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 56/38 · short UI |
| `inner_d24_09_photo#2.take.0` · src NL_SS_D24_09_005 | inner_d24_09_photo · inner_d24_09_photo | Sam | Looked big when I took it. Tiny on the print. I’d better write the place down now. | 拍的时候看着挺大，出来就这么一点。我得趁现在写上地点。 | after choosing "take" | …Take a Photo (Shared film left: {{sharedFilmRemaining}}) ▸ Out of Film (Take a moment to look)… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 82/27 |
| `inner_d24_09_photo#2.no_film` · src NL_D24_03_006 | inner_d24_09_photo · inner_d24_09_photo | Captain (player choice) / 船长（玩家选项） | Out of Film (Take a moment to look) | 相纸已用完（静静看一会儿） | state:film=0 & !state:photo.inner_photo_ss_d24_cape_wren | … it. Tiny on the print. I’d better write the place down now. ▸ All out. The ones in the mess ought to hold us for a while, … |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 35/13 · short UI |
| `inner_d24_09_photo#2.no_film.0` · src NL_SS_D24_09_006 | inner_d24_09_photo · inner_d24_09_photo | Sam | All out. The ones in the mess ought to hold us for a while, anyway. | 没有新的了。餐厅那几张倒是够看一阵。 | after choosing "no_film" | …Out of Film (Take a moment to look) ▸ Watch a minute longer, skip the photo… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 67/18 |
| `inner_d24_09_photo#2.skip` · src NL_SS_D24_09_007 | inner_d24_09_photo · inner_d24_09_photo | Captain (player choice) / 船长（玩家选项） | Watch a minute longer, skip the photo | 再看一会儿，不拍 |  | …. The ones in the mess ought to hold us for a while, anyway. ▸ Fair enough. Don’t have to take every place home in a pocket… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 37/8 · short UI |
| `inner_d24_09_photo#2.skip.0` · src NL_SS_D24_09_008 | inner_d24_09_photo · inner_d24_09_photo | Sam | Fair enough. Don’t have to take every place home in a pocket. | 也行。不是每个地方都得带走一张。 | after choosing "skip" | …Watch a minute longer, skip the photo ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 61/16 |

## inner_d24_09_sam

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_09_sam#0` · src NL_D24_10_007 | inner_d24_09_sam · inner_d24_09_sam | Sam | We’ve got {{sharedFilmRemaining}} sheets left in the pack. If we’re selective, that’ll carry us all the way to Northlight. | 船上这盒相纸还剩 {{sharedFilmRemaining}} 张，省着点够咱们拍到 Northlight 研究站。 | state:filmband=SIX_PLUS | ▸ Down to {{sharedFilmRemaining}} sheets left in the pack—we’l… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 122/59 |
| `inner_d24_09_sam#1` · src NL_D24_10_008 | inner_d24_09_sam · inner_d24_09_sam | Sam | Down to {{sharedFilmRemaining}} sheets left in the pack—we’ll have to pick our shots from here. | 这盒相纸只剩 {{sharedFilmRemaining}} 张了，后面得挑着拍。 | state:filmband=TWO_TO_FIVE | …we’re selective, that’ll carry us all the way to Northlight. ▸ Only one sheet left. Better save it for the Northlight pier.… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 95/41 |
| `inner_d24_09_sam#2` · src NL_D24_10_009 | inner_d24_09_sam · inner_d24_09_sam | Sam | Only one sheet left. Better save it for the Northlight pier. | 只剩最后一张相纸了，留给 Northlight 研究站码头吧。 | state:filmband=ONE | …ets left in the pack—we’ll have to pick our shots from here. ▸ All ten sheets gone. Mess wall’s looking pretty full, though… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 60/31 |
| `inner_d24_09_sam#3` · src NL_D24_10_010 | inner_d24_09_sam · inner_d24_09_sam | Sam | All ten sheets gone. Mess wall’s looking pretty full, though—we’ll keep the rest of the trip in our heads. | 十张相纸全用光了，不过餐厅墙上贴得挺热闹的——剩下的风景用眼睛记吧。 | state:filmband=NONE | …Only one sheet left. Better save it for the Northlight pier. ▸ With the hold braced, it’s nice watching a lighthouse come u… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 106/34 |
| `inner_d24_09_sam#4` · src NL_SS_D24_09_009 | inner_d24_09_sam · inner_d24_09_sam | Sam | With the hold braced, it’s nice watching a lighthouse come up without thinking about straps down below. | 货舱稳住了，傍晚站这儿看灯塔也不用老惦记底下的绑带。 | state:h2=TOOL_SECURED_RESOLVED | …y full, though—we’ll keep the rest of the trip in our heads. ▸ Half my head’s still down on that loose frame, and then you … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 103/26 |
| `inner_d24_09_sam#5` · src NL_SS_D24_09_010 | inner_d24_09_sam · inner_d24_09_sam | Sam | Half my head’s still down on that loose frame, and then you look up and there’s a quiet lighthouse like that. Funny how both fit in the same day. | 脑子里还在惦记楼下那个松动的支架，抬头却看着这么安静的一座灯塔。真奇妙，两件事居然能塞在同一天里。 | state:h2=INSPECTED_UNRESOLVED | …lighthouse come up without thinking about straps down below. ▸ Still feels a bit unsettled not having formally checked Hold… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 145/49 |
| `inner_d24_09_sam#6` · src NL_SS_D24_09_011 | inner_d24_09_sam · inner_d24_09_sam | Sam | Still feels a bit unsettled not having formally checked Hold 2 yet—then the shore lights come on out here and everything slows down. | 楼下2 号货舱还没正经查过，心里总悬着点。可站在甲板上看着岸边亮起来的灯，又觉得挺踏实的。 | state:h2=NOT_INSPECTED | …et lighthouse like that. Funny how both fit in the same day. ▸  |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 132/45 |

## inner_d24_09_plain

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_09_plain#0` · src NL_SS_D24_09_012 | inner_d24_09_plain · inner_d24_09_plain | Narration / 旁白 | Dusk settles while the Cormorant holds outside Gull Cut. The deck is quiet, with warm light spilling from the mess porthole. | 暮色压了下来，Cormorant 仍在 Gull Cut 外侧待航。甲板上安静得很，只有餐厅舷窗透出一点暖光。 | !state:transited | ▸ Gull Cut is astern. The lighthouse is not available to view … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/55 |
| `inner_d24_09_plain#1` · src NL_SS_D24_09_013 | inner_d24_09_plain · inner_d24_09_plain | Narration / 旁白 | Gull Cut is astern. The lighthouse is not available to view now; you can take a break in the mess. | 船已经通过 Gull Cut。现在不具备灯塔观景条件，你可以去餐厅休息。 | state:transited | …k is quiet, with warm light spilling from the mess porthole. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 98/36 |

## inner_d24_10_jonas

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d24_10_jonas#0` · src NL_SS_D24_10_001 | inner_d24_10_jonas · inner_d24_10_jonas | Narration / 旁白 | Cape Wren’s light drops astern to starboard, sweeping across the dark water every few seconds. The wheelhouse settles under red night lamps as Jonas steps up to the wheel. | Cape Wren 的灯塔光束落在右舷后方，隔几秒扫过一次深色水面。驾驶台切回暗红夜灯，Jonas 接过舵轮。 | state:cape | ▸ Night closes in around the channel, dark shore shadows press… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 171/55 |
| `inner_d24_10_jonas#1` · src NL_SS_D24_10_002 | inner_d24_10_jonas · inner_d24_10_jonas | Narration / 旁白 | Night closes in around the channel, dark shore shadows pressing close outside the glass. The wheelhouse settles under red night lamps as Jonas takes the watch. | 水道被夜色收紧，两岸黑影静静压在舷外。驾驶台切回暗红夜灯，Jonas 接过值守。 | !state:cape | …ettles under red night lamps as Jonas steps up to the wheel. ▸ I have the wheel, Captain. Today’s logs are all filed on the… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 159/40 |
| `inner_d24_10_jonas#2` · src NL_D24_11_001 | inner_d24_10_jonas · inner_d24_10_jonas | Jonas | I have the wheel, Captain. Today’s logs are all filed on the chart table. | 舵轮交给我吧，船长。今天所有的记录都归档在海图桌上了。 |  | …ouse settles under red night lamps as Jonas takes the watch. ▸ Marek’s going to be straight back on the remaining work belo… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 73/27 |
| `inner_d24_10_jonas#3` · src NL_D24_11_002 | inner_d24_10_jonas · inner_d24_10_jonas | Jonas | Marek’s going to be straight back on the remaining work below at first light. Get some rest. | 明早 Marek 一起床就得先接底舱剩下的活，你早点歇着。 | state:maint=BACKLOG | …eel, Captain. Today’s logs are all filed on the chart table. ▸ Rare night without an open work sheet hanging over the lower… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 92/29 |
| `inner_d24_10_jonas#4` · src NL_D24_11_003 | inner_d24_10_jonas · inner_d24_10_jonas | Jonas | Rare night without an open work sheet hanging over the lower deck. Tomorrow morning might actually breathe a little. | 难得今晚底舱没挂着未完的检修单。明早应该能喘口气。 | state:maint=CLEARED | …k on the remaining work below at first light. Get some rest. ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 116/25 |

## inner_d25_01_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_01_open#0` · src NL_SS_D25_01_001 | inner_d25_01_open · inner_d25_01_open | Narration / 旁白 | Day 25. Gull Cut lies astern now, and Sherrard Sound widens slightly under damp pine-scented air. With less than three days left to the Day 28 · 07:30 delivery target, today’s board feeds straight into the final run. | 第 25 天。Gull Cut 已经落在船尾，Sherrard Sound 的岸线比昨天开阔了些，空气里带着潮湿的松木味。距离 第 28 天 · 07:30 的交付目标只剩不到三天，今天的安排直接连着后段航程。 | state:transited | ▸ Day 25. Holding outside Gull Cut overnight cost time. The sh… |  | 25 & 28 & 07:30 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 216/105 |
| `inner_d25_01_open#1` · src NL_SS_D25_01_005 | inner_d25_01_open · inner_d25_01_open | Narration / 旁白 | Day 25. Holding outside Gull Cut overnight cost time. The ship is still awaiting a lawful passage window, and today’s run needs reassessing. | 第 25 天。昨晚在 Gull Cut 外侧待航耗去了时间。船仍在等待合法通航窗口，今天的航程安排需要重新核对。 | !state:transited | …ery target, today’s board feeds straight into the final run. ▸  |  | 25 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 140/56 |

## inner_d25_01_review

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_01_review#0` · src NL_SS_D25_01_006 | inner_d25_01_review · inner_d25_01_review | Narration / 旁白 | Current passage conditions: {{gullCutConfirmedConditions}}. Still unconfirmed: {{gullCutUnknowns}}. | 当前通航条件：{{gullCutConfirmedConditions}}。仍未确认：{{gullCutUnknowns}}。 |  | ▸ Proceed through Gull Cut on the verified conditions.… | {{gullCutConfirmedConditions}} & {{gullCutUnknowns}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 99/63 |
| `inner_d25_01_review#1.proceed` · src NL_SS_D25_01_007 | inner_d25_01_review · inner_d25_01_review | Captain (player choice) / 船长（玩家选项） | Proceed through Gull Cut on the verified conditions. | 按现已核实的条件通过 Gull Cut。 | state:gullcan.PROCEED | …nfirmedConditions}}. Still unconfirmed: {{gullCutUnknowns}}. ▸ Passage complete. The bow turns toward the next reach, and y… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 52/20 · short UI |
| `inner_d25_01_review#1.proceed.0` · src NL_SS_D25_01_010 | inner_d25_01_review · inner_d25_01_review | Narration / 旁白 | Passage complete. The bow turns toward the next reach, and you record the actual transit time. | 通航完成，船头转向下一段水道。你在日志中记下实际通过时间。 | after choosing "proceed" | …Proceed through Gull Cut on the verified conditions. ▸ Remain on hold; log the delay and plan today’s work from the… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 94/29 |
| `inner_d25_01_review#1.hold` · src NL_SS_D25_01_009 | inner_d25_01_review · inner_d25_01_review | Captain (player choice) / 船长（玩家选项） | Remain on hold; log the delay and plan today’s work from the actual position. | 继续待航；记录延期，按新的船位安排今日工作。 | state:gullcan.HOLD | …ward the next reach, and you record the actual transit time. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 77/22 |

## inner_d25_01_brief

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_01_brief#0` · src NL_D25_01_002 | inner_d25_01_brief · inner_d25_01_brief | Jonas | Morning, Captain. Steady night—log’s on the chart table. | 早，船长。昨晚平稳，日志放在海图桌上了。 |  | ▸ Hold 2 and the sea-chest are both wrapped up, Captain. I’m f… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 56/20 |
| `inner_d25_01_brief#1` · src NL_D25_01_003 | inner_d25_01_brief · inner_d25_01_brief | Marek | Hold 2 and the sea-chest are both wrapped up, Captain. I’m free for whatever else you need today. | 2 号货舱和海底门都收尾了，船长。今天可以给我安排别的活。 | state:lock=FREE | …Morning, Captain. Steady night—log’s on the chart table. ▸ Hold 2 is into day three now, Captain. That job takes my pri… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 97/29 |
| `inner_d25_01_brief#2` · src NL_D25_01_004 | inner_d25_01_brief · inner_d25_01_brief | Marek | Hold 2 is into day three now, Captain. That job takes my primary shift first—I’ll head down, check what we have, and handle what the inspection turns up. | 2 号货舱今天到第三天了，船长。这项维修得先占我的主班，我下去确认情况，再按检查结果处理。 | state:lock=LOCKED_SINGLE & state:lockdue.HOLD2 & state:h2=NOT_INSPECTED | …pped up, Captain. I’m free for whatever else you need today. ▸ {{overdueSingleCoreName}} is into day three now, Captain. Th… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 153/45 |
| `inner_d25_01_brief#3` · src NL_D25_01_005 | inner_d25_01_brief · inner_d25_01_brief | Marek | {{overdueSingleCoreName}} is into day three now, Captain. That has to take my shift first today—what gets signed off depends on the actual check and work down there. | {{overdueSingleCoreName}}今天到第三天了，船长。今天这项工作必须先排给我，具体能收完哪些阶段，得照实际检查和进度记。 | state:lock=LOCKED_SINGLE & state:lockdue.HOLD2 & state:h2=INSPECTED_UNRESOLVED | …check what we have, and handle what the inspection turns up. ▸ {{overdueSingleCoreName}} is into day three now, Captain. Th… | {{overdueSingleCoreName}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 165/70 |
| `inner_d25_01_brief#4` · src NL_D25_01_005 | inner_d25_01_brief · inner_d25_01_brief | Marek | {{overdueSingleCoreName}} is into day three now, Captain. That has to take my shift first today—what gets signed off depends on the actual check and work down there. | {{overdueSingleCoreName}}今天到第三天了，船长。今天这项工作必须先排给我，具体能收完哪些阶段，得照实际检查和进度记。 | state:lock=LOCKED_SINGLE & state:lockdue.SEA_CHEST | … signed off depends on the actual check and work down there. ▸ Both Hold 2 and the sea-chest hit day three today, Captain. … | {{overdueSingleCoreName}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 165/70 |
| `inner_d25_01_brief#5` · src NL_D25_01_006 | inner_d25_01_brief · inner_d25_01_brief | Marek | Both Hold 2 and the sea-chest hit day three today, Captain. I only have one day shift—you’ll need to decide which one I take first. The other stays open as overdue. | 2 号货舱和海底门今天都到第三天了，船长。我只有一个白班，你得决定让我先做哪项；另一项只能继续留在逾期记录里。 | state:lock=LOCKED_DUAL_CHOOSE | … signed off depends on the actual check and work down there. ▸ We need to match the latest passage estimate against our wat… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 164/55 |
| `inner_d25_01_brief#6` · src NL_SS_D25_01_002 | inner_d25_01_brief · inner_d25_01_brief | Claire | We need to match the latest passage estimate against our water. Sam mentioned a batch of spare transit boxes waiting to be washed. Check what they’re for and where the wash water comes from before putting anything on a deferral list. | 航程现在按哪一版走，得和水量重新对一下。Sam 提过后舱有一批备用周转箱待洗；先核实用途和用水来源，能延期的再单列。 |  | …ide which one I take first. The other stays open as overdue. ▸ Also, coastal radio started airing the latest local notices.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 233/58 |
| `inner_d25_01_brief#7` · src NL_SS_D25_01_003 | inner_d25_01_brief · inner_d25_01_brief | Claire | Also, coastal radio started airing the latest local notices. Essential navigation warnings still come through automatically, but if we want local work zones and callouts sorted cleanly, someone needs to sit on it. | 另外，近岸电台今早开始播最新一批地方通告。必要的航行通告驾驶台会照常收，但如果想把沿途作业点和地方信息理清，得专门派人盯一趟。 |  | …water comes from before putting anything on a deferral list. ▸ Yesterday’s deck stowing isn’t finished yet—the remaining zo… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 213/63 |
| `inner_d25_01_brief#8` · src NL_SS_D25_01_004 | inner_d25_01_brief · inner_d25_01_brief | Claire | Yesterday’s deck stowing isn’t finished yet—the remaining zone hits its Day 26 deadline tomorrow, so keep it on your radar. | 昨天甲板器材整理还没收完，剩下划出来的那片明天就到期了，别忘在板子上。 | !state:deck=RESOLVED | …nes and callouts sorted cleanly, someone needs to sit on it. ▸  |  | 26 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 123/35 |

## inner_d25_02_wall

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_02_wall#0` · src NL_SS_D25_02_001 | inner_d25_02_wall · inner_d25_02_wall | Sam | That slope looks smaller in the photo than it did yesterday. | 照片里那道坡，比昨天看着小。 | state:photo.inner_photo_ss_d24_cape_wren | ▸ “Always looks different from the rail.”… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 60/14 |
| `inner_d25_02_wall#1.differ` · src NL_SS_D25_02_002 | inner_d25_02_wall · inner_d25_02_wall | Captain (player choice) / 船长（玩家选项） | “Always looks different from the rail.” | “站在船上看，是另一回事。” | state:photo.inner_photo_ss_d24_cape_wren | …That slope looks smaller in the photo than it did yesterday. ▸ It developed even deeper than it looked yesterday. Keep it u… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 39/14 · short UI |
| `inner_d25_02_wall#1.differ.0` · src NL_D25_02_002 | inner_d25_02_wall · inner_d25_02_wall | Sam | It developed even deeper than it looked yesterday. Keep it up there—once we’re back in port, it’ll show people what we saw out here. | 昨天那张显影出来比肉眼看着还沉。留着吧，回港后给谁看都有说服力。 | after choosing "differ" | …“Always looks different from the rail.” ▸ “At least you wrote the place down this time.”… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 132/32 |
| `inner_d25_02_wall#1.wrote` · src NL_SS_D25_02_003 | inner_d25_02_wall · inner_d25_02_wall | Captain (player choice) / 船长（玩家选项） | “At least you wrote the place down this time.” | “至少这回地点写上了。” | state:photo.inner_photo_ss_d24_cape_wren | … we’re back in port, it’ll show people what we saw out here. ▸ Sure did. Saves the four of us from naming four different sp… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 46/12 · short UI |
| `inner_d25_02_wall#1.wrote.0` · src NL_SS_D25_02_004 | inner_d25_02_wall · inner_d25_02_wall | Sam | Sure did. Saves the four of us from naming four different spots next week. | 写了。免得过几天我们四个人说出四个地方。 | after choosing "wrote" | …“At least you wrote the place down this time.” ▸ Just look at the print without saying anything.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 74/20 |
| `inner_d25_02_wall#1.look` · src NL_SS_D25_02_005 | inner_d25_02_wall · inner_d25_02_wall | Captain (player choice) / 船长（玩家选项） | Just look at the print without saying anything. | 只看照片，不说话。 | state:photo.inner_photo_ss_d24_cape_wren | …s the four of us from naming four different spots next week. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 47/9 · short UI |

## inner_d25_02_wall_plain

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_02_wall_plain#0` · src NL_D25_02_002 | inner_d25_02_wall_plain · inner_d25_02_wall_plain | Sam | It developed even deeper than it looked yesterday. Keep it up there—once we’re back in port, it’ll show people what we saw out here. | 昨天那张显影出来比肉眼看着还沉。留着吧，回港后给谁看都有说服力。 | state:photo.inner_photo_ss_d24_shore_cabin | ▸ Earlier prints sit quietly on the corkboard.… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 132/32 |
| `inner_d25_02_wall_plain#1` · src NL_SS_D25_02_009 | inner_d25_02_wall_plain · inner_d25_02_wall_plain | Narration / 旁白 | Earlier prints sit quietly on the corkboard. | 软木板上安静地留着先前拍下的照片。 | !state:photo.inner_photo_ss_d24_shore_cabin & !state:film=10 | … we’re back in port, it’ll show people what we saw out here. ▸ A few empty pushpins and an old routing note sit on the cork… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 44/17 |
| `inner_d25_02_wall_plain#2` · src NL_SS_D25_02_010 | inner_d25_02_wall_plain · inner_d25_02_wall_plain | Narration / 旁白 | A few empty pushpins and an old routing note sit on the corkboard. | 软木板上只有几枚空图钉和一张旧航线备忘条。 | state:film=10 | …Earlier prints sit quietly on the corkboard. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/21 |

## inner_d25_02_coffee

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_02_coffee#0` · src NL_D25_02_004 | inner_d25_02_coffee · inner_d25_02_coffee | Marek | First morning I haven’t had to carry my cup down a ladder. | 头一回不用端着杯子往底舱跑。 | state:lock=FREE | ▸ Only his empty red thermos sits on the table where he left i… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 58/14 |
| `inner_d25_02_coffee#1` · src NL_D25_02_005 | inner_d25_02_coffee · inner_d25_02_coffee | Narration / 旁白 | Only his empty red thermos sits on the table where he left it in a hurry—he’s already at the companionway getting ready to head below. | 桌上只留着他匆忙放下的空红保温杯，人已经在梯口准备下舱。 | !state:lock=FREE | …First morning I haven’t had to carry my cup down a ladder. ▸ On the doorway rack, yesterday’s coiled lines and dry bags h… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 134/28 |
| `inner_d25_02_coffee#2` · src NL_SS_D25_02_007 | inner_d25_02_coffee · inner_d25_02_coffee | Narration / 旁白 | On the doorway rack, yesterday’s coiled lines and dry bags hang cleanly under fresh labels, right within easy reach. | 门口架子上，昨天归位好的缆具和防水袋整整齐齐贴着标签，顺手就能拿取，再也不用翻找。 | state:deck=RESOLVED & state:deckacc=OPTIMIZED_REACH | …e’s already at the companionway getting ready to head below. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 116/41 |

## inner_d25_02_parts

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_02_parts#0` · src NL_SS_D25_02_011 | inner_d25_02_parts · inner_d25_02_parts | Narration / 旁白 | A small box of old parts sits in the toolbox. Marek rests his hand on the lid. | 工具箱里有个装旧零件的小盒子。Marek 顺手把盖子按住。 |  | ▸ Are those still useful?… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 78/29 |
| `inner_d25_02_parts#1` · src NL_SS_D25_02_012 | inner_d25_02_parts · inner_d25_02_parts | Captain / 船长 (zh: 船长) | Are those still useful? | 这些还用得上？ |  | … parts sits in the toolbox. Marek rests his hand on the lid. ▸ Some of them.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 23/7 |
| `inner_d25_02_parts#2` · src NL_SS_D25_02_013 | inner_d25_02_parts · inner_d25_02_parts | Marek | Some of them. | 有的。 |  | …Are those still useful? ▸ And the rest?… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 13/3 |
| `inner_d25_02_parts#3` · src NL_SS_D25_02_014 | inner_d25_02_parts · inner_d25_02_parts | Captain / 船长 (zh: 船长) | And the rest? | 剩下的呢？ |  | …Some of them. ▸ Till I remember to throw them out.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 13/5 |
| `inner_d25_02_parts#4` · src NL_SS_D25_02_015 | inner_d25_02_parts · inner_d25_02_parts | Marek | Till I remember to throw them out. | 等我想起来扔。 |  | …And the rest? ▸ Not today, then.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 34/7 |
| `inner_d25_02_parts#5` · src NL_SS_D25_02_016 | inner_d25_02_parts · inner_d25_02_parts | Captain / 船长 (zh: 船长) | Not today, then. | 看来今天也想不起来。 |  | …Till I remember to throw them out. ▸ Let’s get to work.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 16/10 |
| `inner_d25_02_parts#6` · src NL_SS_D25_02_017 | inner_d25_02_parts · inner_d25_02_parts | Marek | Let’s get to work. | 先干活吧。 |  | …Not today, then. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 18/5 |

## inner_d25_02_mist

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_02_mist#0.take` · src NL_D24_03_005 | inner_d25_02_mist · inner_d25_02_mist | Captain (player choice) / 船长（玩家选项） | Take a Photo (Shared film left: {{sharedFilmRemaining}}) | 拍一张留念（共用相纸余 {{sharedFilmRemaining}} 张） | state:canphoto.inner_photo_ss_d25_channel_mist | ▸ Out of Film (Take a moment to look)… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 56/38 · short UI |
| `inner_d25_02_mist#0.no_film` · src NL_D24_03_006 | inner_d25_02_mist · inner_d25_02_mist | Captain (player choice) / 船长（玩家选项） | Out of Film (Take a moment to look) | 相纸已用完（静静看一会儿） | state:film=0 & !state:photo.inner_photo_ss_d25_channel_mist | …Take a Photo (Shared film left: {{sharedFilmRemaining}}) ▸ Skip Photo, Return… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 35/13 · short UI |
| `inner_d25_02_mist#0.skip` · src NL_D25_02_007 | inner_d25_02_mist · inner_d25_02_mist | Captain (player choice) / 船长（玩家选项） | Skip Photo, Return | 先不拍，返回 |  | …Out of Film (Take a moment to look) ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 18/6 · short UI |

## inner_d25_04_progress

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_04_progress#0` · src NL_SS_D25_04_001 | inner_d25_04_progress · inner_d25_04_progress | Marek | Working through Hold 2 step by step, Captain. Once the cross-brace is tight I’ll double-check the sheet—nothing’s signed until it’s done. | 2 号货舱正在按步走，船长。打完横撑再把记录核一遍，签结前先不算完。 | state:on.MAREK=HOLD2 | ▸ Filter was already cleared earlier, so I’m straight on the c… |  | 2 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 137/34 |
| `inner_d25_04_progress#1` · src NL_SS_D25_04_002 | inner_d25_04_progress · inner_d25_04_progress | Marek | Filter was already cleared earlier, so I’m straight on the cooling-flow gauges. I’ll come up to sign once the readings hold. | 滤网先前已经清过，今天专门盯冷却水流读数。等整段跑稳了我再上来签字。 | state:on.MAREK=SEA_CHEST & state:sc1e | …’ll double-check the sheet—nothing’s signed until it’s done. ▸ Filter’s clear and going back together now; cooling-flow che… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/34 |
| `inner_d25_04_progress#2` · src NL_SS_D25_04_003 | inner_d25_04_progress · inner_d25_04_progress | Marek | Filter’s clear and going back together now; cooling-flow check next. I’ll sign off once both stages are through. | 滤网刚清完在复装，马上接水流测试。两步都跑完才给你签结。 | state:on.MAREK=SEA_CHEST & !state:sc1e | …ng-flow gauges. I’ll come up to sign once the readings hold. ▸ Reserve gauge logs, consumption sheets, and passage tables s… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 112/28 |
| `inner_d25_04_progress#3` · src NL_SS_D25_04_004 | inner_d25_04_progress · inner_d25_04_progress | Narration / 旁白 | Reserve gauge logs, consumption sheets, and passage tables spread across one corner of the chart table, a faint mug ring marking the paper edge as the numbers come together. | 海图桌一角摊开了储量读数、近期消耗单和航程表，纸角压着一个水杯留下的浅圆印，核对还在进行中。 | !state:team.FRESHWATER_PLAN=NONE | …flow check next. I’ll sign off once both stages are through. ▸ Local place names, work hours, and call signs drift intermit… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 173/46 |
| `inner_d25_04_progress#4` · src NL_SS_D25_04_005 | inner_d25_04_progress · inner_d25_04_progress | Narration / 旁白 | Local place names, work hours, and call signs drift intermittently from the handset while a pen scratches steadily across the pad. | 听筒里断断续续传来地方地名、作业时段和呼号，笔尖在记录本上沙沙划过。 | !state:team.COASTAL_RADIO=NONE | …ug ring marking the paper edge as the numbers come together. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/34 |

## inner_d25_05_results

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_05_results#0` · src NL_D25_06_001 | inner_d25_05_results · inner_d25_05_results | Marek | Checked down there today, Captain—turned out the third support bay had about six millimeters of lateral looseness. Tool bracing’s done and logged now, though nobody’s opened the crate to check the instruments inside. | 船长，今天下去检查，才查出第三排支架有六毫米左右的横向松动。工具加固已经做完、记录也签了，但货箱里面的仪器没拆开查过。 | state:res.HOLD2=RESOLVED & state:h2e=NOT_INSPECTED | ▸ Hold 2’s braced and signed off. With the sea-chest already b… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 216/59 |
| `inner_d25_05_results#1` · src NL_D25_06_002 | inner_d25_05_results · inner_d25_05_results | Marek | Hold 2’s braced and signed off. With the sea-chest already behind us, I might actually drink a hot mug of tea sitting down tomorrow—assuming nothing else decides to shake loose overnight. | 2 号货舱已经加固并签结了。海底门也早就收尾，我明天兴许真能坐着喝上一杯热茶——前提是今晚别又有什么东西松了。 | state:res.HOLD2=RESOLVED & !state:h2e=NOT_INSPECTED & state:sc=RESOLVED | …h nobody’s opened the crate to check the instruments inside. ▸ Hold 2’s braced and logged. One heavy job off the list, anyw… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 187/55 |
| `inner_d25_05_results#2` · src NL_D25_06_009 | inner_d25_05_results · inner_d25_05_results | Marek | Hold 2’s braced and logged. One heavy job off the list, anyway. The sea-chest is still waiting below, so I’m not putting the coveralls away just yet. | 2 号货舱加固并记进日志了。至少清掉了一件重活。下面海底门还等着呢，我这身工装暂时还脱不了。 | state:res.HOLD2=RESOLVED & !state:h2e=NOT_INSPECTED & state:sc=OPEN | …rrow—assuming nothing else decides to shake loose overnight. ▸ Hold 2 took my shift today, Captain. I’ve logged the inspect… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 149/46 |
| `inner_d25_05_results#3` · src NL_D25_06_003 | inner_d25_05_results · inner_d25_05_results | Marek | Hold 2 took my shift today, Captain. I’ve logged the inspection and tool work that actually got done; the unsigned stage stays open in the log. | 2 号货舱今天先排给我了，船长。检查和工具记录我都按今天实际做完的部分写下；没签结的阶段还得留在日志里。 | state:on.MAREK=HOLD2 & !state:res.HOLD2=RESOLVED | …iting below, so I’m not putting the coveralls away just yet. ▸ No need to pull the filter again since it was cleaned earlie… |  | 2 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 143/52 |
| `inner_d25_05_results#4` · src NL_D25_06_004 | inner_d25_05_results · inner_d25_05_results | Marek | No need to pull the filter again since it was cleaned earlier. I finished the cooling-flow check and signed the whole job off, Captain. Won’t be hanging over us tomorrow. | 昨天清好的滤网不用再拆。今天我把冷却水流核查完、把整项签结了，船长。明天不用再挂着这活了。 | state:res.SEA_CHEST=RESOLVED & state:sc1e & state:stageday.SEA_CHEST.CLEAN_FILTER=24 | …actually got done; the unsigned stage stays open in the log. ▸ The filter was already cleared earlier, so no need to pull i… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 170/45 |
| `inner_d25_05_results#5` · src NL_SS_D25_05_029 | inner_d25_05_results · inner_d25_05_results | Marek | The filter was already cleared earlier, so no need to pull it again. I finished the cooling-flow check and signed the whole job off, Captain. Won’t be hanging over us tomorrow. | 之前清好的滤网不用再拆。今天我把冷却水流核查完、把整项签结了，船长。明天不用再挂着这活了。 | state:res.SEA_CHEST=RESOLVED & state:sc1e & state:stageday.SEA_CHEST.CLEAN_FILTER=23 | …e whole job off, Captain. Won’t be hanging over us tomorrow. ▸ Filter cleaning and cooling-flow check are both wrapped up, … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 176/45 |
| `inner_d25_05_results#6` · src NL_D25_06_005 | inner_d25_05_results · inner_d25_05_results | Marek | Filter cleaning and cooling-flow check are both wrapped up, Captain—sea-chest is signed off. Won’t be hanging over us tomorrow. | 滤网清理和冷却水流核查都收尾了，船长，海底门彻底签结。明天不用再挂着这活了。 | state:res.SEA_CHEST=RESOLVED & !state:sc1e | …e whole job off, Captain. Won’t be hanging over us tomorrow. ▸ Sea-chest took my primary shift today, Captain. Completed st… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 127/38 |
| `inner_d25_05_results#7` · src NL_D25_06_006 | inner_d25_05_results · inner_d25_05_results | Marek | Sea-chest took my primary shift today, Captain. Completed stages keep their records; whatever isn’t signed off stays on tomorrow’s maintenance sheet. | 海底门今天占了我的主班，船长。已经做过的阶段我都保留原记录，没签完的还挂在明天的维修清单上。 | state:on.MAREK=SEA_CHEST & !state:res.SEA_CHEST=RESOLVED | …—sea-chest is signed off. Won’t be hanging over us tomorrow. ▸ A quiet line sits at the foot of the log: {{queuedCoreName}}… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 149/46 |
| `inner_d25_05_results#8` · src NL_D25_06_007 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | A quiet line sits at the foot of the log: {{queuedCoreName}} remains unresolved and enters the overdue queue at the end of Day 25, carrying into Day 26. | 日志底端安静记着：{{queuedCoreName}} 仍未解决，第 25 天结束时进入逾期队列，带入 第 26 天。 | state:lockwas=LOCKED_DUAL_CHOOSE & state:lockchose=HOLD2 & state:sc=OPEN | …ever isn’t signed off stays on tomorrow’s maintenance sheet. ▸ A quiet line sits at the foot of the log: {{queuedCoreName}}… | {{queuedCoreName}} | 25 & 26 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 152/59 |
| `inner_d25_05_results#9` · src NL_D25_06_007 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | A quiet line sits at the foot of the log: {{queuedCoreName}} remains unresolved and enters the overdue queue at the end of Day 25, carrying into Day 26. | 日志底端安静记着：{{queuedCoreName}} 仍未解决，第 25 天结束时进入逾期队列，带入 第 26 天。 | state:lockwas=LOCKED_DUAL_CHOOSE & state:lockchose=SEA_CHEST & !state:h2=TOOL_SECURED_RESOLVED | …he overdue queue at the end of Day 25, carrying into Day 26. ▸ Cleared the rest of yesterday’s section. Everyday gear’s rig… | {{queuedCoreName}} | 25 & 26 | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 152/59 |
| `inner_d25_05_results#10` · src NL_SS_D25_05_001 | inner_d25_05_results · inner_d25_05_results | Sam | Cleared the rest of yesterday’s section. Everyday gear’s right within reach and the working lanes are wide open. | 昨天剩下的那片也清利索了。常用器材都在顺手的位置，甲板通道和系泊区全腾出来了。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=SAM | …he overdue queue at the end of Day 25, carrying into Day 26. ▸ Everything left is lashed down tight with plenty of working … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 112/39 |
| `inner_d25_05_results#11` · src NL_SS_D25_05_002 | inner_d25_05_results · inner_d25_05_results | Marek | Everything left is lashed down tight with plenty of working room. Won’t be tripping over stray crates during arrival prep. | 剩下的器材全上绳固定好了，工作区留得够宽。明天靠泊准备不会绊手绊脚。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=MAREK | …ar’s right within reach and the working lanes are wide open. ▸ You finish stowing and lashing the leftover zone by priority… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 122/34 |
| `inner_d25_05_results#12` · src NL_SS_D25_05_003 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You finish stowing and lashing the leftover zone by priority and update the deck list. | 你按优先级把昨天留下的剩余范围收尾固定，顺手更新了甲板存放清单。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=CAPTAIN | …om. Won’t be tripping over stray crates during arrival prep. ▸ Worked straight down yesterday’s remaining list, tagged and … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 86/32 |
| `inner_d25_05_results#13` · src NL_SS_D25_05_004 | inner_d25_05_results · inner_d25_05_results | Claire | Worked straight down yesterday’s remaining list, tagged and logged every piece. Everything matches the sheet now. | 照着昨天的遗留清单逐件补齐贴号了。整片范围现在都对得上账。 | state:res.DECK_TIDY=RESOLVED & state:by.DECK_TIDY=CLAIRE | …hing the leftover zone by priority and update the deck list. ▸ Progress on the remaining deck section is saved; the task re… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/29 |
| `inner_d25_05_results#14` · src NL_SS_D25_05_005 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Progress on the remaining deck section is saved; the task reaches its Day 26 deadline tomorrow. | 剩余甲板整理范围继续保留进度，将于明天 第 26 天到期。 | state:res.DECK_TIDY=OPEN | …ed and logged every piece. Everything matches the sheet now. ▸ No one was assigned to reconcile freshwater reserves today; … |  | 26 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 95/29 |
| `inner_d25_05_results#15` · src NL_SS_D25_05_030 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | No one was assigned to reconcile freshwater reserves today; the task remains open (Due Day 27). | 今日未安排淡水储量与剩余航程核对，该项保持未完成状态（第 27 天到期）。 | state:water=UNASSIGNED | …ion is saved; the task reaches its Day 26 deadline tomorrow. ▸ Key verification figures are still missing from the table. Y… |  | 27 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 95/37 |
| `inner_d25_05_results#16` · src NL_SS_D25_05_022 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Key verification figures are still missing from the table. You log what’s confirmed alongside the gaps and hold off signing a complete plan; work carries forward (Due Day 27). | 桌上的记录仍缺关键核对项。你把已经查清的读数与缺口一并留存，暂不签发完整方案，明天继续补齐（第 27 天到期）。 | state:water=ASSIGNED_DATA_INSUFFICIENT | …eshwater reserves today; the task remains open (Due Day 27). ▸ Reserve, usage and remaining passage have been checked, but … |  | 27 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 175/56 |
| `inner_d25_05_results#17` · src NL_SS_D25_05_033 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Reserve, usage and remaining passage have been checked, but no available plan currently meets the reserve target. Log the projected shortfall and keep the task open. | 储量、用量和剩余航程已经核对，但当前没有满足储备目标的可行方案。记录预计缺口，留待后续处理。 | state:water=VERIFIED_NO_FEASIBLE_PLAN | … signing a complete plan; work carries forward (Due Day 27). ▸ You lay the tank gauges beside the passage tables and cross … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 165/46 |
| `inner_d25_05_results#18` · src NL_SS_D25_05_006 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You lay the tank gauges beside the passage tables and cross out the double-counted entries one by one. The verified figures are ready—all that remains is signing off the operating plan. | 你把实际储量读数与现有航程资料并排放开，逐项划去重复计算的部分。桌上已经摆出有依据的核对结果，只差把执行方案定下来。 | state:res.FRESHWATER_PLAN=OPEN & state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY & state:by.FRESHWATER_PLAN=CAPTAIN | … target. Log the projected shortfall and keep the task open. ▸ I separated the uses. The spare boxes and their cleaning pla… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 185/58 |
| `inner_d25_05_results#19` · src NL_SS_D25_05_007 | inner_d25_05_results · inner_d25_05_results | Sam | I separated the uses. The spare boxes and their cleaning plan have been checked too. The sheet shows whether they can wait. | 我把用途分开记了。那批备用周转箱的用途和清洗计划也核过，能不能延后看这张单子。 | state:res.FRESHWATER_PLAN=OPEN & state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY & state:by.FRESHWATER_PLAN=SAM | …re ready—all that remains is signing off the operating plan. ▸ Tank readings and usage records are checked. Measured values… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 123/39 |
| `inner_d25_05_results#20` · src NL_SS_D25_05_008 | inner_d25_05_results · inner_d25_05_results | Marek | Tank readings and usage records are checked. Measured values go in one column and passage estimates in another. | 水舱读数和用水记录核过了。实测值和航程估算分开写，免得混在一起。 | state:res.FRESHWATER_PLAN=OPEN & state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY & state:by.FRESHWATER_PLAN=MAREK | …ave been checked too. The sheet shows whether they can wait. ▸ The cleaning allowance was counted twice. I found the origin… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 111/32 |
| `inner_d25_05_results#21` · src NL_SS_D25_05_009 | inner_d25_05_results · inner_d25_05_results | Claire | The cleaning allowance was counted twice. I found the original sheet and corrected it. This is the checked version. | 清洁这笔预算重复加了。我找到原单，已经改过，这张才是核对后的。 | state:res.FRESHWATER_PLAN=OPEN & state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY & state:by.FRESHWATER_PLAN=CLAIRE | …ed values go in one column and passage estimates in another. ▸ She draws a clean revision mark across the old draft rather … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 115/31 |
| `inner_d25_05_results#22` · src NL_SS_D25_05_010 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | She draws a clean revision mark across the old draft rather than slipping it out of sight beneath the new one. | 她在旧稿上划了一道清晰的标记，没有把它塞到新稿下面假装没有发生。 | state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY & state:by.FRESHWATER_PLAN=CLAIRE | …riginal sheet and corrected it. This is the checked version. ▸ Confirmed Reserve: {{waterConfirmedReserve}} \| Recent Consu… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 110/32 |
| `inner_d25_05_results#23` · src NL_SS_D25_05_011 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Confirmed Reserve: {{waterConfirmedReserve}} \| Recent Consumption: {{waterRecentUsage}} \| Passage Basis: {{waterPassageBasis}} \| Recheck Triggers: {{waterRecheckTriggers}} | 已确认可用储量：{{waterConfirmedReserve}} \| 已核对近期消耗：{{waterRecentUsage}} \| 剩余航程估算依据：{{waterPassageBasis}} \| 需重新核对的触发条件：{{waterRecheckTriggers}} | state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY | …ft rather than slipping it out of sight beneath the new one. ▸ Projected reserve, normal: {{normalArrivalReserve}} \| With … | {{waterConfirmedReserve}} & {{waterRecentUsage}} & {{waterPassageBasis}} & {{waterRecheckTriggers}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 171/135 |
| `inner_d25_05_results#24` · src NL_SS_D25_05_034 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Projected reserve, normal: {{normalArrivalReserve}} \| With cleaning deferred: {{deferredArrivalReserve}} \| Target: {{arrivalReserveTarget}} | 正常预计抵达余量：{{normalArrivalReserve}}｜延期清洗预计余量：{{deferredArrivalReserve}}｜储备目标：{{arrivalReserveTarget}} | state:did.FRESHWATER_PLAN.GATHER_AND_VERIFY | …PassageBasis}} \| Recheck Triggers: {{waterRecheckTriggers}} ▸ They called it the Old Shed on the radio. Our local notes ma… | {{normalArrivalReserve}} & {{deferredArrivalReserve}} & {{arrivalReserveTarget}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 139/99 |
| `inner_d25_05_results#25` · src NL_SS_D25_05_023 | inner_d25_05_results · inner_d25_05_results | Sam | They called it the Old Shed on the radio. Our local notes match it to the North Shore work site. It’s not a new site. | 电台上说的是‘旧棚屋’。我对了船上的地方资料，就是北岸作业点。不是新地点。 | state:res.COASTAL_RADIO=DONE & state:by.COASTAL_RADIO=SAM & state:lradio.E25-ALIAS & state:lradio.E25-LOCAL-02 | …deferredArrivalReserve}} \| Target: {{arrivalReserveTarget}} ▸ He writes the chart name beside the local callout without er… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 117/37 |
| `inner_d25_05_results#26` · src NL_SS_D25_05_024 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | He writes the chart name beside the local callout without erasing the original phrasing. | 他在原称呼旁注上正式海图名，没有删掉广播里的原话。 | state:res.COASTAL_RADIO=DONE & state:by.COASTAL_RADIO=SAM & state:lradio.E25-ALIAS & state:lradio.E25-LOCAL-02 | … match it to the North Shore work site. It’s not a new site. ▸ The original notice ran until 15:00. The 10:40 update extend… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 88/25 |
| `inner_d25_05_results#27` · src NL_SS_D25_05_025 | inner_d25_05_results · inner_d25_05_results | Claire | The original notice ran until 15:00. The 10:40 update extends it to 17:00. I kept the original and used the latest record in the summary. | 原通告到15:00；10:40收到的更新改到17:00。我留了原文，摘要按最新记录写。 | state:res.COASTAL_RADIO=DONE & state:by.COASTAL_RADIO=CLAIRE & state:lradio.E25-LOCAL-02 | …ide the local callout without erasing the original phrasing. ▸ I pulled the relevant working hours and scope from the recor… |  | 15:00 & 10:40 & 17:00 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 137/43 |
| `inner_d25_05_results#28` · src NL_SS_D25_05_026 | inner_d25_05_results · inner_d25_05_results | Marek | I pulled the relevant working hours and scope from the records we actually received. Kept the rest brief. | 收到的记录里，跟本船有关的时段和作业范围都摘出来了。其他信息没展开。 | state:res.COASTAL_RADIO=DONE & state:by.COASTAL_RADIO=MAREK & state:lradio.E25-LOCAL-01 | …kept the original and used the latest record in the summary. ▸ You find the summary still uses the original 15:00 cutoff. Y… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 105/34 |
| `inner_d25_05_results#29` · src NL_SS_D25_05_027 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You find the summary still uses the original 15:00 cutoff. You replace it with 17:00 from the 10:40 update, retaining the original record. | 你发现摘要仍沿用15:00的旧时段，将它改为10:40更新中的17:00，保留原始记录。 | state:res.COASTAL_RADIO=DONE & state:by.COASTAL_RADIO=CAPTAIN & state:lradio.E25-LOCAL-02 | … from the records we actually received. Kept the rest brief. ▸ Only the received records are available. Unverified names or… |  | 15:00 & 17:00 & 10:40 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 138/44 |
| `inner_d25_05_results#30` · src NL_SS_D25_05_036 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Only the received records are available. Unverified names or time windows remain open. | 目前只有已收到的原始记录；尚未核实的地名或时段仍留作待核。 | state:res.COASTAL_RADIO=DONE & !state:lradio.E25-LOCAL-02 | … 17:00 from the 10:40 update, retaining the original record. ▸ No one was assigned to sort local coastal broadcasts today, … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 86/29 |
| `inner_d25_05_results#31` · src NL_SS_D25_05_028 | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | No one was assigned to sort local coastal broadcasts today, so no extra local clues are logged; mandatory navigation safety warnings continue arriving normally. | 今天没有专人整理近岸地方通告，不生成额外地方线索；必要航行安全通告仍按常规流程正常接收。 | state:res.COASTAL_RADIO=NONE | …are available. Unverified names or time windows remain open. ▸ Route activity notes gathered before dispatch are scattered … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 160/44 |
| `inner_d25_05_results#32` · src NL_SS_OP_D25_O1_INTRO | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Route activity notes gathered before dispatch are scattered across separate logs and need consolidating—without prematurely pulling in today’s unfinished radio results. | 派工前散落在多份记录里的沿途作业点信息需要汇总对照，绝不预支今天尚未完成的电台结果。 | state:res.25-O1=DONE | …atory navigation safety warnings continue arriving normally. ▸ Sources, hours, and active boundaries are all reconciled—no … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 168/42 |
| `inner_d25_05_results#33` · src NL_SS_OP_D25_O1_CLA | inner_d25_05_results · inner_d25_05_results | Claire | Sources, hours, and active boundaries are all reconciled—no risk of mixing up stretches. | 来源、时段和适用海域全对清了，拿来做参考不会串台。 | state:res.25-O1=DONE & state:by.25-O1=CLAIRE | …out prematurely pulling in today’s unfinished radio results. ▸ Put the local work habits next to the tide windows—makes it … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 88/25 |
| `inner_d25_05_results#34` · src NL_SS_OP_D25_O1_SAM | inner_d25_05_results · inner_d25_05_results | Sam | Put the local work habits next to the tide windows—makes it clear at a glance who’s actually out there and when. | 把地方作业习惯和潮汐时段合在一起看，哪儿什么点有人忙活一下就清楚了。 | state:res.25-O1=DONE & state:by.25-O1=SAM | …oundaries are all reconciled—no risk of mixing up stretches. ▸ You pull the work zones closest to the Cormorant’s track ont… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 112/34 |
| `inner_d25_05_results#35` · src NL_SS_OP_D25_O1_CAP | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You pull the work zones closest to the Cormorant’s track onto one reference page, skipping broader shore context. | 你把紧贴本船航线的几处作业点择出来汇成一页，其余沿岸背景没多铺陈。 | state:res.25-O1=DONE & state:by.25-O1=CAPTAIN | …akes it clear at a glance who’s actually out there and when. ▸ Red-flagged every clearance limit and handling restriction. … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/33 |
| `inner_d25_05_results#36` · src NL_SS_OP_D25_O1_MAR | inner_d25_05_results · inner_d25_05_results | Marek | Red-flagged every clearance limit and handling restriction. Kept the rest of the notes short. | 有操作限制和净空要求的地方我都标红了，其余资料记的比较简略。 | state:res.25-O1=DONE & state:by.25-O1=MAREK | …ack onto one reference page, skipping broader shore context. ▸ Deck gear moved during stowing, and the formal supply ledger… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 93/30 |
| `inner_d25_05_results#37` · src NL_SS_OP_D25_O2_INTRO | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Deck gear moved during stowing, and the formal supply ledger needs bringing in line with the new racks. | 甲板器材挪了新位置，正式台账还没跟上，需要核对数量与实际取用点。 | state:res.25-O2=DONE | … and handling restriction. Kept the rest of the notes short. ▸ Actual positions, counts, and ledger entries match down the … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 103/32 |
| `inner_d25_05_results#38` · src NL_SS_OP_D25_O2_CLA | inner_d25_05_results · inner_d25_05_results | Claire | Actual positions, counts, and ledger entries match down the line. Skipped repeating the rows already synced yesterday. | 实际位置、数量和台账现在全对上了。昨天已经同步过的那几栏没重做。 | state:res.25-O2=DONE & state:by.25-O2=CLAIRE | …mal supply ledger needs bringing in line with the new racks. ▸ Reordered the ledger around how people actually pull gear on… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 118/32 |
| `inner_d25_05_results#39` · src NL_SS_OP_D25_O2_SAM | inner_d25_05_results · inner_d25_05_results | Sam | Reordered the ledger around how people actually pull gear on shift—one glance and you know where to walk. | 按大家平时真会怎么拿东西顺手改了台账，翻开一眼就能找到。 | state:res.25-O2=DONE & state:by.25-O2=SAM | …e line. Skipped repeating the rows already synced yesterday. ▸ You update the main gear positions and counts in the ledger,… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 105/28 |
| `inner_d25_05_results#40` · src NL_SS_OP_D25_O2_CAP | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You update the main gear positions and counts in the ledger, leaving minor items for later. | 你把变动最大的几项主器材位置和数量更新进了台账，细节留待后续补充。 | state:res.25-O2=DONE & state:by.25-O2=CAPTAIN | …ly pull gear on shift—one glance and you know where to walk. ▸ Tools and repair gear are matched accurately on the books; j… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 91/33 |
| `inner_d25_05_results#41` · src NL_SS_OP_D25_O2_MAR | inner_d25_05_results · inner_d25_05_results | Marek | Tools and repair gear are matched accurately on the books; just ticked off the general supplies. | 工具和维修器材对应的台账全对准了，非技术类的日用物资我只顺手勾了一下。 | state:res.25-O2=DONE & state:by.25-O2=MAREK | …ons and counts in the ledger, leaving minor items for later. ▸ Manifests still show unmatched cargo accessories and outer t… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 96/35 |
| `inner_d25_05_results#42` · src NL_SS_OP_D25_O3_INTRO | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Manifests still show unmatched cargo accessories and outer tags that need reconciling—without opening the instrument crates. | 清单里仍有部分货物附件与外箱标签未完全对应，需补齐归属记录，不拆开科研仪器箱。 | state:res.25-O3=DONE | …curately on the books; just ticked off the general supplies. ▸ Every accessory, tag, and crate number is paired cleanly. In… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 124/39 |
| `inner_d25_05_results#43` · src NL_SS_OP_D25_O3_CLA | inner_d25_05_results · inner_d25_05_results | Claire | Every accessory, tag, and crate number is paired cleanly. Instrument interiors remain logged as unopened. | 附件、标签和货箱编号逐项对上了。仪器内部情况保持未开箱记录。 | state:res.25-O3=DONE & state:by.25-O3=CLAIRE | …that need reconciling—without opening the instrument crates. ▸ Grouped the accessories by unloading order and purpose so no… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 105/30 |
| `inner_d25_05_results#44` · src NL_SS_OP_D25_O3_SAM | inner_d25_05_results · inner_d25_05_results | Sam | Grouped the accessories by unloading order and purpose so nobody’s scrambling at the pier. | 按卸货和用途把附件归了位，还写清了取用顺序，靠岸卸货时省得抓瞎。 | state:res.25-O3=DONE & state:by.25-O3=SAM | …red cleanly. Instrument interiors remain logged as unopened. ▸ You sort the high-priority accessories and tags first, keepi… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 90/32 |
| `inner_d25_05_results#45` · src NL_SS_OP_D25_O3_CAP | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You sort the high-priority accessories and tags first, keeping cross-reference notes brief. | 你按卸货优先级把要紧的附件和标签归了类，关联说明写得比较紧凑。 | state:res.25-O3=DONE & state:by.25-O3=CAPTAIN | …oading order and purpose so nobody’s scrambling at the pier. ▸ Matched all the mounting brackets and technical fittings to … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 91/31 |
| `inner_d25_05_results#46` · src NL_SS_OP_D25_O3_MAR | inner_d25_05_results · inner_d25_05_results | Marek | Matched all the mounting brackets and technical fittings to their crates; grouped the plain packing gear roughly. | 带接口和支架的技术附件我都核准归箱了，普通打包件归类粗了点。 | state:res.25-O3=DONE & state:by.25-O3=MAREK | …ssories and tags first, keeping cross-reference notes brief. ▸ Open maintenance still calls for verifying technical-grade s… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/30 |
| `inner_d25_05_results#47` · src NL_SS_OP_D25_O4_INTRO | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | Open maintenance still calls for verifying technical-grade spares and separating confirmed stock from unverified parts. | 针对仍未解决的维修需求，还有一批偏技术规格的备件需要核清可用与待确认项。 | state:res.25-O4=DONE | …ngs to their crates; grouped the plain packing gear roughly. ▸ Checked markings against actual shelf bins down the list and… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 119/36 |
| `inner_d25_05_results#48` · src NL_SS_OP_D25_O4_CLA | inner_d25_05_results · inner_d25_05_results | Claire | Checked markings against actual shelf bins down the list and flagged the missing specs separately. | 按清单逐条核对了标记和实际存放格，缺的规格也单独列出来了。 | state:res.25-O4=DONE & state:by.25-O4=CLAIRE | …spares and separating confirmed stock from unverified parts. ▸ Matched sizes and pressure ratings to the open jobs—ready-to… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 98/29 |
| `inner_d25_05_results#49` · src NL_SS_OP_D25_O4_MAR | inner_d25_05_results · inner_d25_05_results | Marek | Matched sizes and pressure ratings to the open jobs—ready-to-use stock is up front, unverified parts set aside. | 尺寸、耐压等级和维修需求全对上号了，能直接顶用的放最前面，待确认的单独隔开。 | state:res.25-O4=DONE & state:by.25-O4=MAREK | …bins down the list and flagged the missing specs separately. ▸ Staged the boxes and tools within easy reach; left two techn… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 111/38 |
| `inner_d25_05_results#50` · src NL_SS_OP_D25_O4_SAM | inner_d25_05_results · inner_d25_05_results | Sam | Staged the boxes and tools within easy reach; left two technical specs flagged for verification rather than guessing. | 箱子和工具都搬到顺手的位置准备好了，有两件技术规格我没把握，留着标了待确认。 | state:res.25-O4=DONE & state:by.25-O4=SAM | …—ready-to-use stock is up front, unverified parts set aside. ▸ You locate and mark the primary spares on the list, leaving … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 117/38 |
| `inner_d25_05_results#51` · src NL_SS_OP_D25_O4_CAP | inner_d25_05_results · inner_d25_05_results | Narration / 旁白 | You locate and mark the primary spares on the list, leaving detailed spec checks for when tools come out. | 你把清单上的主要备件位置找齐标出，详细技术参数留待开工核验。 | state:res.25-O4=DONE & state:by.25-O4=CAPTAIN | …chnical specs flagged for verification rather than guessing. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 105/30 |

## inner_d25_05_water

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_05_water#0` · src NL_SS_D25_05_031 | inner_d25_05_water · inner_d25_05_water | Narration / 旁白 | Verification supports one workable operating plan: {{waterSinglePlanSummary}}. | 核对结果显示当前仅有一项可执行方案：{{waterSinglePlanSummary}}。 | state:water=VERIFIED_SINGLE_PLAN | ▸ Confirm this freshwater plan and sign off… | {{waterSinglePlanSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 78/45 |
| `inner_d25_05_water#1.confirm` · src NL_SS_D25_05_032 | inner_d25_05_water · inner_d25_05_water | Captain (player choice) / 船长（玩家选项） | Confirm this freshwater plan and sign off | 确认该用水安排并签结归档 | state:water=VERIFIED_SINGLE_PLAN & state:waterok.NORMAL | …rts one workable operating plan: {{waterSinglePlanSummary}}. ▸ Confirm this freshwater plan and sign off… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 41/12 · short UI |
| `inner_d25_05_water#1.confirm_wider` · src NL_SS_D25_05_032 | inner_d25_05_water · inner_d25_05_water | Captain (player choice) / 船长（玩家选项） | Confirm this freshwater plan and sign off | 确认该用水安排并签结归档 | state:water=VERIFIED_SINGLE_PLAN & state:waterok.WIDER_MARGIN | …Confirm this freshwater plan and sign off ▸ Keep the original plan and review when the listed conditions… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 41/12 · short UI |
| `inner_d25_05_water#1.keep` · src NL_SS_D25_05_012 | inner_d25_05_water · inner_d25_05_water | Captain (player choice) / 船长（玩家选项） | Keep the original plan and review when the listed conditions change. | 保持原安排，按写明的条件复核。 | state:water=VERIFIED_TWO_PLANS | …Confirm this freshwater plan and sign off ▸ Then let’s write out the actual uses. People follow a clear … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 68/15 |
| `inner_d25_05_water#1.keep.0` · src NL_SS_D25_05_013 | inner_d25_05_water · inner_d25_05_water | Sam | Then let’s write out the actual uses. People follow a clear sheet better than a vague ‘go easy on the tap.‘ | 那就把用途写清楚。大家知道按什么用，比只说一句‘省着点’有用。 | after choosing "keep" & state:by.FRESHWATER_PLAN=SAM | … original plan and review when the listed conditions change. ▸ Works for me. If conditions shift, we recalculate—no pretend… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 107/31 |
| `inner_d25_05_water#1.keep.1` · src NL_SS_D25_05_014 | inner_d25_05_water · inner_d25_05_water | Marek | Works for me. If conditions shift, we recalculate—no pretending today’s sheet is carved in stone. | 行。条件变了就重算，不拿今天这张单子一直硬套到最后。 | after choosing "keep" & state:by.FRESHWATER_PLAN=MAREK | …llow a clear sheet better than a vague ‘go easy on the tap.‘ ▸ I’ll list the exact recheck triggers cleanly at the bottom.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 97/26 |
| `inner_d25_05_water#1.keep.2` · src NL_SS_D25_05_015 | inner_d25_05_water · inner_d25_05_water | Claire | I’ll list the exact recheck triggers cleanly at the bottom. | 我会把需要重新核对的条件清清楚楚写在结尾。 | after choosing "keep" & state:by.FRESHWATER_PLAN=CLAIRE | … recalculate—no pretending today’s sheet is carved in stone. ▸ You enter the normal plan and its recheck triggers into the … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 59/21 |
| `inner_d25_05_water#1.keep.3` · src NL_SS_D25_05_016 | inner_d25_05_water · inner_d25_05_water | Narration / 旁白 | You enter the normal plan and its recheck triggers into the log together. | 你把正常用水安排与复核条件一并落进日志。 | after choosing "keep" & state:by.FRESHWATER_PLAN=CAPTAIN | …I’ll list the exact recheck triggers cleanly at the bottom. ▸ Defer this batch of spare-box cleaning and mark it as outsta… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 73/20 |
| `inner_d25_05_water#1.defer` · src NL_SS_D25_05_017 | inner_d25_05_water · inner_d25_05_water | Captain (player choice) / 船长（玩家选项） | Defer this batch of spare-box cleaning and mark it as outstanding. | 这批备用周转箱清洗延后，标好待办。 | state:water=VERIFIED_TWO_PLANS | … normal plan and its recheck triggers into the log together. ▸ All right. Keep the boxes separate; don’t count them as clea… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 66/17 |
| `inner_d25_05_water#1.defer.0` · src NL_SS_D25_05_018 | inner_d25_05_water · inner_d25_05_water | Sam | All right. Keep the boxes separate; don’t count them as clean spares. Carry the job into the handover. | 行。箱子单放着，别当成已经洗好的备用箱。交接时把待办带过去。 | after choosing "defer" & state:by.FRESHWATER_PLAN=SAM | …this batch of spare-box cleaning and mark it as outstanding. ▸ Just defer this batch. Essential drinking, hygiene and safet… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 102/30 |
| `inner_d25_05_water#1.defer.1` · src NL_SS_D25_05_019 | inner_d25_05_water · inner_d25_05_water | Marek | Just defer this batch. Essential drinking, hygiene and safety uses stay as planned. | 只推迟这一批箱子。必要的饮用、卫生和安全用水照旧。 | after choosing "defer" & state:by.FRESHWATER_PLAN=MAREK | …count them as clean spares. Carry the job into the handover. ▸ I’ll keep the deferred list and the conditions for lifting i… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 83/25 |
| `inner_d25_05_water#1.defer.2` · src NL_SS_D25_05_020 | inner_d25_05_water · inner_d25_05_water | Claire | I’ll keep the deferred list and the conditions for lifting it in two separate columns. | 我把暂缓范围和之后重新放开的触发条件分开记好。 | after choosing "defer" & state:by.FRESHWATER_PLAN=CLAIRE | …Essential drinking, hygiene and safety uses stay as planned. ▸ You note the exact deferrals beside the plan without turning… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 86/23 |
| `inner_d25_05_water#1.defer.3` · src NL_SS_D25_05_021 | inner_d25_05_water · inner_d25_05_water | Narration / 旁白 | You note the exact deferrals beside the plan without turning it into a blanket restriction. | 你在安排旁写清了暂缓范围，没有把它扩大成笼统禁令。 | after choosing "defer" & state:by.FRESHWATER_PLAN=CAPTAIN | …t and the conditions for lifting it in two separate columns. ▸ Leave the plan unconfirmed; keep the verified figures.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 91/25 |
| `inner_d25_05_water#1.leave` · src NL_SS_D25_05_035 | inner_d25_05_water · inner_d25_05_water | Captain (player choice) / 船长（玩家选项） | Leave the plan unconfirmed; keep the verified figures. | 暂不确认，保留核对成果。 |  | …side the plan without turning it into a blanket restriction. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 54/12 · short UI |

## inner_d25_07_sam

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_07_sam#0` · src NL_SS_D25_07_001 | inner_d25_07_sam · inner_d25_07_sam | Sam | Like we said out by Cape Wren yesterday, we still have {{sharedFilmRemaining}} sheets left—plenty to save for Northlight. | 昨天在 Cape Wren 那会儿聊起相机，这盒相纸现在还剩 {{sharedFilmRemaining}} 张，够留给北光站了。 | state:filmband=SIX_PLUS & inner_sam_photo_talk_d24 | ▸ Still have {{sharedFilmRemaining}} sheets left in the pack. … | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 121/65 |
| `inner_d25_07_sam#1` · src NL_D25_07_004 | inner_d25_07_sam · inner_d25_07_sam | Sam | Still have {{sharedFilmRemaining}} sheets left in the pack. Figured we’d save a few for the Northlight pier. | 这盒相纸还剩 {{sharedFilmRemaining}} 张，打算挑几张留给 Northlight 研究站码头。 | state:filmband=SIX_PLUS & !inner_sam_photo_talk_d24 | …edFilmRemaining}} sheets left—plenty to save for Northlight. ▸ Yesterday by the lighthouse we said we’d pick our shots—down… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 108/58 |
| `inner_d25_07_sam#2` · src NL_SS_D25_07_002 | inner_d25_07_sam · inner_d25_07_sam | Sam | Yesterday by the lighthouse we said we’d pick our shots—down to {{sharedFilmRemaining}} sheets now. Better keep at least one for Northlight. | 昨天在灯塔边还说挑着拍，现在就剩 {{sharedFilmRemaining}} 张相纸了，最后得留一张给北光站。 | state:filmband=TWO_TO_FIVE & inner_sam_photo_talk_d24 | …n the pack. Figured we’d save a few for the Northlight pier. ▸ Down to {{sharedFilmRemaining}} sheets left. We should stret… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 140/57 |
| `inner_d25_07_sam#3` · src NL_D25_07_006 | inner_d25_07_sam · inner_d25_07_sam | Sam | Down to {{sharedFilmRemaining}} sheets left. We should stretch them so there’s one left for Northlight. | 相纸只剩 {{sharedFilmRemaining}} 张了，后面得省着点留给 Northlight 研究站。 | state:filmband=TWO_TO_FIVE & !inner_sam_photo_talk_d24 | …ining}} sheets now. Better keep at least one for Northlight. ▸ Remember talking film by Cape Wren yesterday? Down to the ve… | {{sharedFilmRemaining}} |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 103/56 |
| `inner_d25_07_sam#4` · src NL_SS_D25_07_003 | inner_d25_07_sam · inner_d25_07_sam | Sam | Remember talking film by Cape Wren yesterday? Down to the very last sheet now—let’s save it for Northlight. | 记得昨天在 Cape Wren 聊相纸吗？现在真就只剩最后一张了，留着拍北光站吧。 | state:filmband=ONE & inner_sam_photo_talk_d24 | …. We should stretch them so there’s one left for Northlight. ▸ Only one sheet left in the pack. Let’s save it for the North… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 107/41 |
| `inner_d25_07_sam#5` · src NL_D25_07_008 | inner_d25_07_sam · inner_d25_07_sam | Sam | Only one sheet left in the pack. Let’s save it for the Northlight pier. | 这盒相纸只剩最后一张了，留着拍 Northlight 研究站码头吧。 | state:filmband=ONE & !inner_sam_photo_talk_d24 | …own to the very last sheet now—let’s save it for Northlight. ▸ All ten sheets used up. Glanced at the mess photo wall earli… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 71/34 |
| `inner_d25_07_sam#6` · src NL_D25_07_009 | inner_d25_07_sam · inner_d25_07_sam | Sam | All ten sheets used up. Glanced at the mess photo wall earlier, though—it’s pretty full. We’ll remember the approach by eye. | 十张相纸全拍完了。刚才抬头看了一眼餐厅照片墙，贴得挺满的——最后靠岸那段咱们用眼睛记吧。 | state:filmband=NONE | …eet left in the pack. Let’s save it for the Northlight pier. ▸  |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 124/44 |

## inner_d25_07_marek

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_07_marek#0` · src NL_SS_D25_07_004 | inner_d25_07_marek · inner_d25_07_marek | Narration / 旁白 | Marek comes through the mess after shift, sets his red thermos squarely on the table, and pulls out a chair. | Marek 结束工作后经过餐厅，把红保温杯稳稳放在桌上，拉出椅子坐下。 | state:maint=CLEARED | ▸ No half-finished repair left on the books tonight.… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 108/35 |
| `inner_d25_07_marek#1` · src NL_SS_D25_07_005 | inner_d25_07_marek · inner_d25_07_marek | Marek | No half-finished repair left on the books tonight. | 今天没留半截维修。 | state:maint=CLEARED | …is red thermos squarely on the table, and pulls out a chair. ▸ Marek pauses by the mess doorway, wiping his hands dry with … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 50/9 |
| `inner_d25_07_marek#2` · src NL_SS_D25_07_006 | inner_d25_07_marek · inner_d25_07_marek | Narration / 旁白 | Marek pauses by the mess doorway, wiping his hands dry with his red thermos tucked under one arm, matter-of-fact. | Marek 擦干手从餐厅门口经过，手里拎着红保温杯，神色平静。 | !state:maint=CLEARED & state:on.MAREK=HOLD2 & state:res.HOLD2=RESOLVED | …No half-finished repair left on the books tonight. ▸ Today’s job is done. The next one’s still in the log—I’ll pi… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/31 |
| `inner_d25_07_marek#3` · src NL_SS_D25_07_007 | inner_d25_07_marek · inner_d25_07_marek | Marek | Today’s job is done. The next one’s still in the log—I’ll pick it up tomorrow. | 今天这项做完了。下一项还在日志上，明天接着来。 | !state:maint=CLEARED & state:on.MAREK=HOLD2 & state:res.HOLD2=RESOLVED | …y with his red thermos tucked under one arm, matter-of-fact. ▸ Marek pauses by the mess doorway, wiping his hands dry with … |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 78/23 |
| `inner_d25_07_marek#4` · src NL_SS_D25_07_006 | inner_d25_07_marek · inner_d25_07_marek | Narration / 旁白 | Marek pauses by the mess doorway, wiping his hands dry with his red thermos tucked under one arm, matter-of-fact. | Marek 擦干手从餐厅门口经过，手里拎着红保温杯，神色平静。 | !state:maint=CLEARED & state:on.MAREK=SEA_CHEST & state:res.SEA_CHEST=RESOLVED | …e. The next one’s still in the log—I’ll pick it up tomorrow. ▸ Today’s job is done. The next one’s still in the log—I’ll pi… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 113/31 |
| `inner_d25_07_marek#5` · src NL_SS_D25_07_007 | inner_d25_07_marek · inner_d25_07_marek | Marek | Today’s job is done. The next one’s still in the log—I’ll pick it up tomorrow. | 今天这项做完了。下一项还在日志上，明天接着来。 | !state:maint=CLEARED & state:on.MAREK=SEA_CHEST & state:res.SEA_CHEST=RESOLVED | …y with his red thermos tucked under one arm, matter-of-fact. ▸ Marek passes through the mess with his red thermos, steady a… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 78/23 |
| `inner_d25_07_marek#6` · src NL_SS_D25_07_010 | inner_d25_07_marek · inner_d25_07_marek | Narration / 旁白 | Marek passes through the mess with his red thermos, steady and matter-of-fact: “Today’s progress is in the log. Whatever wasn’t signed off stays open for tomorrow.” | Marek 端着红保温杯经过餐厅，神色沉稳：“今天的进度都记在日志里了，没签结的部分明天接着收。” | !state:maint=CLEARED & !state:res.HOLD2=RESOLVED & !state:res.SEA_CHEST=RESOLVED | …e. The next one’s still in the log—I’ll pick it up tomorrow. ▸ Spare line clips and waterproof lamps hang neatly on the cle… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 164/49 |
| `inner_d25_07_marek#7` · src NL_SS_D25_07_008 | inner_d25_07_marek · inner_d25_07_marek | Narration / 旁白 | Spare line clips and waterproof lamps hang neatly on the cleared companionway hooks, ready to grab without digging through crates. | 过道角落的备用缆扣和防水灯都挂在腾出来的钩子上，随手就能取下，不必翻箱倒柜。 | state:deck=RESOLVED & state:deckacc=OPTIMIZED_REACH | …he log. Whatever wasn’t signed off stays open for tomorrow.” ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/38 |

## inner_d25_07_jonas

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_07_jonas#0` · src NL_D25_07_010 | inner_d25_07_jonas · inner_d25_07_jonas | Narration / 旁白 | Night lamps come on as Jonas climbs to the wheelhouse with a fresh mug of coffee, getting ready to take the night watch. | 夜灯亮了起来，Jonas 端着一杯刚泡好的热咖啡走上驾驶台，准备接夜班。 |  | ▸ Almost time to take over. Funny thing—every time we get with… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 120/36 |
| `inner_d25_07_jonas#1` · src NL_D25_07_011 | inner_d25_07_jonas · inner_d25_07_jonas | Jonas | Almost time to take over. Funny thing—every time we get within two days of port, the ship goes quieter. Nobody’s even sighted the pier yet, and half the crew’s already packing in their heads. | 快到点接班了。挺有意思的，每次离靠岸还剩两天，船上反而会静下来。连码头影儿还没见着，大伙儿心里就已经开始收拾行李了。 |  | … fresh mug of coffee, getting ready to take the night watch. ▸ That red mug of Marek’s goes wherever he does. A hot drink h… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 191/58 |
| `inner_d25_07_jonas#2` · src NL_SS_D25_07_011 | inner_d25_07_jonas · inner_d25_07_jonas | Jonas | That red mug of Marek’s goes wherever he does. A hot drink has to wait until the work’s done. | Marek 的红杯子倒是一直跟着他。活忙完了，才有空喝口热的。 | !state:lockwas=FREE | …ier yet, and half the crew’s already packing in their heads. ▸ Not as much old work hanging over the engine room today. Hop… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 93/31 |
| `inner_d25_07_jonas#3` · src NL_SS_D25_07_012 | inner_d25_07_jonas · inner_d25_07_jonas | Jonas | Not as much old work hanging over the engine room today. Hope he gets a hot cup of tea. | 今天底舱没那么多旧活压着了。希望他能喝上口热茶。 | state:lockwas=FREE | …ever he does. A hot drink has to wait until the work’s done. ▸ Same coastline—all trees and rock in daylight, then after da… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 87/24 |
| `inner_d25_07_jonas#4` · src NL_SS_D25_07_009 | inner_d25_07_jonas · inner_d25_07_jonas | Jonas | Same coastline—all trees and rock in daylight, then after dark it’s just water noise and a couple of scattered lights. Get some sleep, Captain. | 同一段岸线，白天看全是山坡和树，到了夜里就只剩水声和几处零星灯火。你早点歇着吧，船长。 |  | …g over the engine room today. Hope he gets a hot cup of tea. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 143/43 |

## inner_d25_08_log

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `inner_d25_08_log#0` · src NL_SS_D25_08_001 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Day 25 · Night · Sherrard Sound — The channel widens as dark shore shadows slide steadily astern. The Cormorant holds her northerly heading with just over two days remaining to the Day 28 · 07:30 delivery target. | 第 25 天 · 夜间 · Sherrard Sound — 水道趋于宽阔，两岸暗影平稳向船尾退去。Cormorant 保持向北航向，距离 第 28 天 · 07:30 交付目标还有最后两天多。 | state:transited | ▸ Day 25 · Night · Sherrard Sound — Still holding outside Gull… |  | 25 & 28 & 07:30 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 212/97 |
| `inner_d25_08_log#1` · src NL_SS_D25_08_012 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Day 25 · Night · Sherrard Sound — Still holding outside Gull Cut. Position and delay are logged; the delivery target remains Day 28 · 07:30. | 第 25 天 · 夜间 · Sherrard Sound — 船仍在 Gull Cut 外待航。实际位置与延误已记入日志，交付目标仍是 第 28 天 · 07:30。 | !state:transited | …er two days remaining to the Day 28 · 07:30 delivery target. ▸ Below-Decks Maintenance: {{d25WorkSummary}}… |  | 25 & 28 & 07:30 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 140/83 |
| `inner_d25_08_log#2` · src NL_SS_D25_08_002 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Below-Decks Maintenance: {{d25WorkSummary}} | 底舱维修：{{d25WorkSummary}} |  | …elay are logged; the delivery target remains Day 28 · 07:30. ▸ Deck Gear Stowing: {{d25DeckSummary}}… | {{d25WorkSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 43/23 |
| `inner_d25_08_log#3` · src NL_SS_D25_08_003 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Deck Gear Stowing: {{d25DeckSummary}} | 甲板整理：{{d25DeckSummary}} |  | …Below-Decks Maintenance: {{d25WorkSummary}} ▸ Freshwater Plan: {{d25WaterSummary}}… | {{d25DeckSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 37/23 |
| `inner_d25_08_log#4` · src NL_SS_D25_08_004 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Freshwater Plan: {{d25WaterSummary}} | 淡水安排：{{d25WaterSummary}} |  | …Deck Gear Stowing: {{d25DeckSummary}} ▸ Coastal Radio & Route Notes: {{d25RadioSummary}}… | {{d25WaterSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 36/24 |
| `inner_d25_08_log#5` · src NL_SS_D25_08_005 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Coastal Radio & Route Notes: {{d25RadioSummary}} | 近岸电台与沿途记录：{{d25RadioSummary}} |  | …Freshwater Plan: {{d25WaterSummary}} ▸ Gull Cut Transit: {{d25GullCutSummary}}… | {{d25RadioSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 48/29 |
| `inner_d25_08_log#6` · src NL_SS_D25_08_006 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Gull Cut Transit: {{d25GullCutSummary}} | Gull Cut 航迹：{{d25GullCutSummary}} |  | …Coastal Radio & Route Notes: {{d25RadioSummary}} ▸ {{queuedCoreName}} enters the overdue queue carrying into Da… | {{d25GullCutSummary}} |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 39/33 |
| `inner_d25_08_log#7` · src NL_SS_D25_08_007 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | {{queuedCoreName}} enters the overdue queue carrying into Day 26 and must be prioritized with downstream operational consequences. | {{queuedCoreName}} 已进入逾期队列并带入 第 26 天，须优先处理并承担后续运营影响。 | state:maint=BACKLOG | …Gull Cut Transit: {{d25GullCutSummary}} ▸ Non-essential deck gear stowing hits its Day 26 deadline tom… | {{queuedCoreName}} | 26 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 130/52 |
| `inner_d25_08_log#8` · src NL_SS_D25_08_008 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Non-essential deck gear stowing hits its Day 26 deadline tomorrow; finish the remaining scope. | 甲板器材整理将于明天 第 26 天到期，须完成剩余范围。 | !state:deck=RESOLVED | …ust be prioritized with downstream operational consequences. ▸ Freshwater reserve and passage plan remains incomplete; fini… |  | 26 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 94/28 |
| `inner_d25_08_log#9` · src NL_SS_D25_08_009 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Freshwater reserve and passage plan remains incomplete; finish before the Day 27 deadline. | 淡水储量与剩余航程安排尚未齐备，须在 第 27 天到期前补全。 | !state:water=RESOLVED | …ts its Day 26 deadline tomorrow; finish the remaining scope. ▸ Current core jobs are signed off and filed; the ship enters … |  | 27 | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 90/31 |
| `inner_d25_08_log#10` · src NL_SS_D25_08_011 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | Current core jobs are signed off and filed; the ship enters the final coastal stretch with a clean board. | 前两天的核心工作都已签结归档，明天可以轻装进入最后一段近岸航程。 | state:maint=CLEARED & state:deck=RESOLVED & state:water=RESOLVED & state:transited | … plan remains incomplete; finish before the Day 27 deadline. ▸ You close the logbook and switch off the chart-table lamp. B… |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 105/32 |
| `inner_d25_08_log#11` · src NL_D25_08_011 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | You close the logbook and switch off the chart-table lamp. Below decks, the diesel hums evenly as the Cormorant holds north. | 你合上日志本，关掉海图桌上的小灯。甲板下柴油机平稳地低鸣着，Cormorant 继续向北航行。 | state:transited | …he ship enters the final coastal stretch with a clean board. ▸ You close the log and switch off the chart-table lamp. Jonas… |  |  | content/route-inner.js · f30a266 | reused V3.3 catalogue line | 124/47 |
| `inner_d25_08_log#12` · src NL_SS_D25_08_013 | inner_d25_08_log · inner_d25_08_log | Narration / 旁白 | You close the log and switch off the chart-table lamp. Jonas takes the watch; the ship remains in the holding area. | 你合上日志本，关掉海图桌上的小灯。Jonas 接过值守，船仍留在待航水域。 | !state:transited | … decks, the diesel hums evenly as the Cormorant holds north. ▸  |  |  | content/route-inner.js · f30a266 | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 115/37 |

## d24_inner

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d24_inner.day` | d24_inner · d24_inner |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.d24_inner.place` | d24_inner · d24_inner |  | Sherrard Sound · inner passage | Sherrard 海峡 · 内侧水道 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 30/18 · short UI |
| `scenes.d24_inner.time` | d24_inner · d24_inner |  | Morning | 早晨 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 7/2 · short UI |
| `scenes.d24_inner.title.kicker` | d24_inner · d24_inner |  | Day 24 · Morning | 第 24 天 · 早晨 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 16/11 · short UI |
| `scenes.d24_inner.title.text` | d24_inner · d24_inner |  | SHERRARD SOUND | SHERRARD 海峡 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 14/11 · short UI |
| `scenes.d24_inner.linger.caption` | d24_inner · d24_inner |  | The coastline comes into view on either side as the Cormorant follows the inner passage. | Cormorant 号沿内侧水道前行，两侧的海岸线渐渐进入视野。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 88/32 |

## End cards (Day 24 preview / Day 25 end of build)

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.d24_inner.end.kicker` | d24_inner · End cards (Day 24 preview / Day 25 end of build) |  | End of playtest preview | 试玩预览到此结束 | !state:playable |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 23/8 · short UI |
| `scenes.d24_inner.end.text` | d24_inner · End cards (Day 24 preview / Day 25 end of build) |  | DAY 24 | 第 24 天 | !state:playable |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.d24_inner.end.sub` | d24_inner · End cards (Day 24 preview / Day 25 end of build) |  | The day’s work and its outcomes are not part of this build. | 这一天的工作和结果不在这个版本里。 | !state:playable |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 59/17 · short UI |
| `scenes.inner_d25_log.end.kicker` | inner_d25_log · End cards (Day 24 preview / Day 25 end of build) |  | End of this build | 这个版本到此为止 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 17/8 · short UI |
| `scenes.inner_d25_log.end.text` | inner_d25_log · End cards (Day 24 preview / Day 25 end of build) |  | DAY 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_log.end.sub` | inner_d25_log · End cards (Day 24 preview / Day 25 end of build) |  | Day 26 is not part of this build. | 第 26 天还不在这个版本里。 |  |  |  | 26 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 33/15 · short UI |

## inner_d24_dawn

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_dawn.day` | inner_d24_dawn · inner_d24_dawn |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_dawn.place` | inner_d24_dawn · inner_d24_dawn |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_dawn.time` | inner_d24_dawn · inner_d24_dawn |  | 06:15 ST | 船时 06:15 |  |  |  | 06:15 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d24_handover

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_handover.day` | inner_d24_handover · inner_d24_handover |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_handover.place` | inner_d24_handover · inner_d24_handover |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_handover.time` | inner_d24_handover · inner_d24_handover |  | 07:45 ST | 船时 07:45 |  |  |  | 07:45 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d24_walk_bridge

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_walk_bridge.day` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_walk_bridge.place` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_walk_bridge.time` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | 08:00 ST | 船时 08:00 |  |  |  | 08:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_walk_bridge.hotspots.inner_board_d24` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Open today’s assignment board (09:00) | 直接打开今日派工板（09:00） |  |  |  | 09:00 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 37/16 · short UI |
| `scenes.inner_d24_walk_bridge.hotspots.inner_door_deck` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Door · out to the foredeck | 舱门 · 去前甲板 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/9 · short UI |
| `scenes.inner_d24_walk_bridge.hotspots.inner_stairs_mess` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Stairs · down to the mess | 楼梯 · 下到餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/9 · short UI |
| `scenes.inner_d24_walk_bridge.hotspots.inner_ladder_engine` | inner_d24_walk_bridge · inner_d24_walk_bridge |  | Ladder · down to the engine room | 梯道 · 下到轮机舱 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 32/10 · short UI |

## inner_d24_walk_deck

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_walk_deck.day` | inner_d24_walk_deck · inner_d24_walk_deck |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_walk_deck.place` | inner_d24_walk_deck · inner_d24_walk_deck |  | Foredeck | 前甲板 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/3 · short UI |
| `scenes.inner_d24_walk_deck.time` | inner_d24_walk_deck · inner_d24_walk_deck |  | 08:00 ST | 船时 08:00 |  |  |  | 08:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_walk_deck.hotspots.inner_sam_cabin` | inner_d24_walk_deck · inner_d24_walk_deck |  | Sam & the shore cabin | Sam 与岸边小屋 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 21/9 · short UI |
| `scenes.inner_d24_walk_deck.hotspots.inner_claire_sketchbook` | inner_d24_walk_deck · inner_d24_walk_deck |  | Claire’s sketchbook | Claire 的素描本 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 19/11 · short UI |
| `scenes.inner_d24_walk_deck.back` | inner_d24_walk_deck · inner_d24_walk_deck |  | Back to the wheelhouse | 返回驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 22/5 · short UI |

## inner_d24_walk_mess

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_walk_mess.day` | inner_d24_walk_mess · inner_d24_walk_mess |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_walk_mess.place` | inner_d24_walk_mess · inner_d24_walk_mess |  | Mess | 餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 4/2 · short UI |
| `scenes.inner_d24_walk_mess.time` | inner_d24_walk_mess · inner_d24_walk_mess |  | 08:00 ST | 船时 08:00 |  |  |  | 08:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_walk_mess.hotspots.inner_coffee_corner` | inner_d24_walk_mess · inner_d24_walk_mess |  | Coffee corner | 咖啡角 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 13/3 · short UI |
| `scenes.inner_d24_walk_mess.hotspots.inner_wall_d24` | inner_d24_walk_mess · inner_d24_walk_mess |  | Photo wall | 照片墙 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/3 · short UI |
| `scenes.inner_d24_walk_mess.back` | inner_d24_walk_mess · inner_d24_walk_mess |  | Back up to the wheelhouse | 回到驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/5 · short UI |

## inner_d24_walk_engine

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_walk_engine.day` | inner_d24_walk_engine · inner_d24_walk_engine |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_walk_engine.place` | inner_d24_walk_engine · inner_d24_walk_engine |  | Engine room | 轮机舱 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 11/3 · short UI |
| `scenes.inner_d24_walk_engine.time` | inner_d24_walk_engine · inner_d24_walk_engine |  | 08:00 ST | 船时 08:00 |  |  |  | 08:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_walk_engine.hotspots.inner_cassette` | inner_d24_walk_engine · inner_d24_walk_engine |  | Marek’s cassette player | Marek 的卡带机 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 23/10 · short UI |
| `scenes.inner_d24_walk_engine.back` | inner_d24_walk_engine · inner_d24_walk_engine |  | Back up to the wheelhouse | 回到驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/5 · short UI |

## inner_d24_board

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_board.day` | inner_d24_board · inner_d24_board |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_board.place` | inner_d24_board · inner_d24_board |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_board.time` | inner_d24_board · inner_d24_board |  | 09:00 ST | 船时 09:00 |  |  |  | 09:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d24_1400

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_1400.day` | inner_d24_1400 · inner_d24_1400 |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_1400.place` | inner_d24_1400 · inner_d24_1400 |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_1400.time` | inner_d24_1400 · inner_d24_1400 |  | 14:00 ST | 船时 14:00 |  |  |  | 14:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_1400.title.text` | inner_d24_1400 · inner_d24_1400 |  | 14:00 ST | 船时 14:00 |  |  |  | 14:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_1400.title.sub` | inner_d24_1400 · inner_d24_1400 |  | Intercom | 内部通话 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/4 · short UI |

## inner_d24_results

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_results.day` | inner_d24_results · inner_d24_results |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_results.place` | inner_d24_results · inner_d24_results |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_results.time` | inner_d24_results · inner_d24_results |  | 15:45 ST | 船时 15:45 |  |  |  | 15:45 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_results.title.text` | inner_d24_results · inner_d24_results |  | {{dayResultsTo}} ST | 船时 {{dayResultsTo}} |  |  | {{dayResultsTo}} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 19/19 · short UI |
| `scenes.inner_d24_results.title.sub` | inner_d24_results · inner_d24_results |  | Work results | 工作结果 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 12/4 · short UI |

## inner_d24_gull

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_gull.day` | inner_d24_gull · inner_d24_gull |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_gull.place` | inner_d24_gull · inner_d24_gull |  | Gull Cut · H0 | Gull Cut · H0 待航水域 |  |  |  | H0 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 13/18 · short UI |
| `scenes.inner_d24_gull.time` | inner_d24_gull · inner_d24_gull |  | 16:20 ST | 船时 16:20 |  |  |  | 16:20 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d24_gull.title.text` | inner_d24_gull · inner_d24_gull |  | {{gullClock}} ST | 船时 {{gullClock}} |  |  | {{gullClock}} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 16/16 · short UI |
| `scenes.inner_d24_gull.title.sub` | inner_d24_gull · inner_d24_gull |  | Gull Cut | Gull Cut |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d24_summary

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_summary.day` | inner_d24_summary · inner_d24_summary |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_summary.place` | inner_d24_summary · inner_d24_summary |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_summary.time` | inner_d24_summary · inner_d24_summary |  | 17:45 ST | 船时 17:45 |  |  |  | 17:45 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d24_dusk

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_dusk.day` | inner_d24_dusk · inner_d24_dusk |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_dusk.place` | inner_d24_dusk · inner_d24_dusk |  | Foredeck · Cape Wren | 前甲板 · Cape Wren |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 20/15 · short UI |
| `scenes.inner_d24_dusk.time` | inner_d24_dusk · inner_d24_dusk |  | Dusk | 黄昏 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 4/2 · short UI |
| `scenes.inner_d24_dusk.hotspots.inner_spot_cape` | inner_d24_dusk · inner_d24_dusk |  | Watch & Photograph Cape Wren Lighthouse | 观望并拍摄 Cape Wren 灯塔 | !state:photo.inner_photo_ss_d24_cape_wren |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 39/18 · short UI |
| `scenes.inner_d24_dusk.hotspots.inner_sam_camera` | inner_d24_dusk · inner_d24_dusk |  | Talk with Sam (Holding the Camera) | 和拿相机的 Sam 聊两句 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 34/13 · short UI |
| `scenes.inner_d24_dusk.hotspots.inner_wall_dusk` | inner_d24_dusk · inner_d24_dusk |  | Check the Photo Wall in the Mess | 去餐厅看看照片墙 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 32/8 · short UI |
| `scenes.inner_d24_dusk.back` | inner_d24_dusk · inner_d24_dusk |  | End Day, Hand Over to Night Watch | 结束今日，进入夜班交接 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 33/11 · short UI |

## inner_d24_dusk_plain

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_dusk_plain.day` | inner_d24_dusk_plain · inner_d24_dusk_plain |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_dusk_plain.place` | inner_d24_dusk_plain · inner_d24_dusk_plain |  | Foredeck | 前甲板 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/3 · short UI |
| `scenes.inner_d24_dusk_plain.time` | inner_d24_dusk_plain · inner_d24_dusk_plain |  | Dusk | 黄昏 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 4/2 · short UI |
| `scenes.inner_d24_dusk_plain.hotspots.inner_wall_dusk_plain` | inner_d24_dusk_plain · inner_d24_dusk_plain |  | Check the Photo Wall in the Mess | 去餐厅看看照片墙 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 32/8 · short UI |
| `scenes.inner_d24_dusk_plain.back` | inner_d24_dusk_plain · inner_d24_dusk_plain |  | End Day, Hand Over to Night Watch | 结束今日，进入夜班交接 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 33/11 · short UI |

## inner_d24_night

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d24_night.day` | inner_d24_night · inner_d24_night |  | Day 24 | 第 24 天 |  |  |  | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d24_night.place` | inner_d24_night · inner_d24_night |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d24_night.time` | inner_d24_night · inner_d24_night |  | Night | 夜间 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 5/2 · short UI |

## inner_d25_morning

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_morning.day` | inner_d25_morning · inner_d25_morning |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_morning.place` | inner_d25_morning · inner_d25_morning |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_morning.time` | inner_d25_morning · inner_d25_morning |  | 07:30 ST | 船时 07:30 |  |  |  | 07:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_morning.title.kicker` | inner_d25_morning · inner_d25_morning |  | Sherrard Sound | Sherrard Sound 内海航线 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 14/19 · short UI |
| `scenes.inner_d25_morning.title.text` | inner_d25_morning · inner_d25_morning |  | DAY 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_morning.title.sub` | inner_d25_morning · inner_d25_morning |  | 07:30 ST | 船时 07:30 |  |  |  | 07:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d25_walk_bridge

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_walk_bridge.day` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_walk_bridge.place` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_walk_bridge.time` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_walk_bridge.hotspots.inner_board_d25` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | Open Day 25 assignment board (09:00) | 直接打开 第 25 天派工板（09:00） |  |  |  | 25 & 09:00 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 36/21 · short UI |
| `scenes.inner_d25_walk_bridge.hotspots.inner_door_deck_d25` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | Door · out to the foredeck | 舱门 · 去前甲板 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/9 · short UI |
| `scenes.inner_d25_walk_bridge.hotspots.inner_stairs_mess_d25` | inner_d25_walk_bridge · inner_d25_walk_bridge |  | Stairs · down to the mess | 楼梯 · 下到餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/9 · short UI |

## inner_d25_walk_deck

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_walk_deck.day` | inner_d25_walk_deck · inner_d25_walk_deck |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_walk_deck.place` | inner_d25_walk_deck · inner_d25_walk_deck |  | Foredeck | 前甲板 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/3 · short UI |
| `scenes.inner_d25_walk_deck.time` | inner_d25_walk_deck · inner_d25_walk_deck |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_walk_deck.hotspots.inner_spot_mist` | inner_d25_walk_deck · inner_d25_walk_deck |  | Morning Channel Mist | 清晨水道薄雾 | !state:photo.inner_photo_ss_d25_channel_mist |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 20/6 · short UI |
| `scenes.inner_d25_walk_deck.back` | inner_d25_walk_deck · inner_d25_walk_deck |  | Back to the wheelhouse | 返回驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 22/5 · short UI |

## inner_d25_walk_mess

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_walk_mess.day` | inner_d25_walk_mess · inner_d25_walk_mess |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_walk_mess.place` | inner_d25_walk_mess · inner_d25_walk_mess |  | Mess | 餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 4/2 · short UI |
| `scenes.inner_d25_walk_mess.time` | inner_d25_walk_mess · inner_d25_walk_mess |  | 08:30 ST | 船时 08:30 |  |  |  | 08:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_walk_mess.hotspots.inner_wall_d25` | inner_d25_walk_mess · inner_d25_walk_mess |  | Photo wall | 照片墙 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/3 · short UI |
| `scenes.inner_d25_walk_mess.hotspots.inner_coffee_d25` | inner_d25_walk_mess · inner_d25_walk_mess |  | Coffee corner | 咖啡角 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 13/3 · short UI |
| `scenes.inner_d25_walk_mess.hotspots.inner_parts_box` | inner_d25_walk_mess · inner_d25_walk_mess |  | Old parts box | 旧零件盒 | state:lock=FREE |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 13/4 · short UI |
| `scenes.inner_d25_walk_mess.back` | inner_d25_walk_mess · inner_d25_walk_mess |  | Back up to the wheelhouse | 回到驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/5 · short UI |

## inner_d25_board

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_board.day` | inner_d25_board · inner_d25_board |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_board.place` | inner_d25_board · inner_d25_board |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_board.time` | inner_d25_board · inner_d25_board |  | 09:00 ST | 船时 09:00 |  |  |  | 09:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |

## inner_d25_1400

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_1400.day` | inner_d25_1400 · inner_d25_1400 |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_1400.place` | inner_d25_1400 · inner_d25_1400 |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_1400.time` | inner_d25_1400 · inner_d25_1400 |  | 13:30 ST | 船时 13:30 |  |  |  | 13:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_1400.title.text` | inner_d25_1400 · inner_d25_1400 |  | 13:30 ST | 船时 13:30 |  |  |  | 13:30 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_1400.title.sub` | inner_d25_1400 · inner_d25_1400 |  | Progress | 进度 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/2 · short UI |

## inner_d25_results

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_results.day` | inner_d25_results · inner_d25_results |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_results.place` | inner_d25_results · inner_d25_results |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_results.time` | inner_d25_results · inner_d25_results |  | 15:45 ST | 船时 15:45 |  |  |  | 15:45 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/8 · short UI |
| `scenes.inner_d25_results.title.text` | inner_d25_results · inner_d25_results |  | {{dayResultsTo}} ST | 船时 {{dayResultsTo}} |  |  | {{dayResultsTo}} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 19/19 · short UI |
| `scenes.inner_d25_results.title.sub` | inner_d25_results · inner_d25_results |  | Work results | 工作结果 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 12/4 · short UI |

## inner_d25_evening_bridge

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_evening_bridge.day` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_evening_bridge.place` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_evening_bridge.time` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Evening | 傍晚 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 7/2 · short UI |
| `scenes.inner_d25_evening_bridge.hotspots.inner_jonas_talk` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Jonas | Jonas |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 5/5 · short UI |
| `scenes.inner_d25_evening_bridge.hotspots.inner_night_log` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Write Night Log | 写夜班航行日志 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 15/7 · short UI |
| `scenes.inner_d25_evening_bridge.hotspots.inner_stairs_mess_eve` | inner_d25_evening_bridge · inner_d25_evening_bridge |  | Stairs · down to the mess | 楼梯 · 下到餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/9 · short UI |

## inner_d25_evening_mess

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_evening_mess.day` | inner_d25_evening_mess · inner_d25_evening_mess |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_evening_mess.place` | inner_d25_evening_mess · inner_d25_evening_mess |  | Mess | 餐厅 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 4/2 · short UI |
| `scenes.inner_d25_evening_mess.time` | inner_d25_evening_mess · inner_d25_evening_mess |  | Evening | 傍晚 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 7/2 · short UI |
| `scenes.inner_d25_evening_mess.hotspots.inner_sam_film` | inner_d25_evening_mess · inner_d25_evening_mess |  | Sam | Sam |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 3/3 · short UI |
| `scenes.inner_d25_evening_mess.hotspots.inner_marek_eve` | inner_d25_evening_mess · inner_d25_evening_mess |  | Marek | Marek |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 5/5 · short UI |
| `scenes.inner_d25_evening_mess.hotspots.inner_wall_eve` | inner_d25_evening_mess · inner_d25_evening_mess |  | Photo wall | 照片墙 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 10/3 · short UI |
| `scenes.inner_d25_evening_mess.back` | inner_d25_evening_mess · inner_d25_evening_mess |  | Back up to the wheelhouse | 回到驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 25/5 · short UI |

## inner_d25_log

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `scenes.inner_d25_log.day` | inner_d25_log · inner_d25_log |  | Day 25 | 第 25 天 |  |  |  | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/6 · short UI |
| `scenes.inner_d25_log.place` | inner_d25_log · inner_d25_log |  | Wheelhouse | 驾驶台 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 10/3 · short UI |
| `scenes.inner_d25_log.time` | inner_d25_log · inner_d25_log |  | Night | 夜间 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 5/2 · short UI |

## inner_d24_jonas_note

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.inner_d24_jonas_note.title` | inner_d24_jonas_note · inner_d24_jonas_note |  | Jonas’s night watch report | Jonas 的夜班报告 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/11 |
| `notes.inner_d24_jonas_note.heading` | inner_d24_jonas_note · inner_d24_jonas_note |  | Wheelhouse · night watch · Jonas · reported Day 24, 07:45 | 驾驶台 · 夜间值班 · Jonas · 第 24 天 07:45 报告 |  |  |  | 24 & 07:45 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 57/36 |
| `notes.inner_d24_jonas_note.text` | inner_d24_jonas_note · inner_d24_jonas_note |  | OBSERVED<br>Morning, Captain. Could still make out that far slope a few minutes back, then we came around the bend and the headland cut it right off. Engine ran steady all night.<br><br>Looks about the same right here as it did half an hour ago. As for what’s behind the point—we’ll know when the bow clears it. | 观察到<br>早，船长。刚才还能看见后面那道坡，转过弯以后全让前面的岬角挡住了。主机声音一夜都稳。<br><br>这边看着跟半小时前差不多。转过岬角那一段，等船头探过去再说。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 302/78 |

## inner_d24_shore_note

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.inner_d24_shore_note.title` | inner_d24_shore_note · inner_d24_shore_note |  | Shoreline & visibility log | 岸线与能见度记录 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/8 |
| `notes.inner_d24_shore_note.heading` | inner_d24_shore_note · inner_d24_shore_note |  | Wheelhouse · Day 24 · 15:30 | 驾驶台 · 第 24 天 · 15:30 |  |  |  | 24 & 15:30 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 27/20 |
| `notes.inner_d24_shore_note.text` | inner_d24_shore_note · inner_d24_shore_note |  | OBSERVED<br>The near rocky shore outside the wheelhouse glass stays crisp, while a distant ridgeline landmark that was plain twenty minutes ago has quietly vanished.<br><br>UNRESOLVED<br>Observations not matched to a position stay separate; a fresh check is needed at the channel. | 观察到<br>窗外的近岸礁石依然清晰，远处那道原本能望见的山脊地标却不知什么时候隐没了。<br><br>未确认<br>未能对应船位的观察单独列出；进水道前需要重新核查。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 268/72 |

## inner_d25_water_note

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.inner_d25_water_note.title` | inner_d25_water_note · inner_d25_water_note |  | Freshwater verification sheet | 淡水核对表 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 29/5 |
| `notes.inner_d25_water_note.heading` | inner_d25_water_note · inner_d25_water_note |  | Galley tanks · Day 25 · 16:00 | 厨房水舱 · 第 25 天 · 16:00 |  |  |  | 25 & 16:00 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 29/21 |
| `notes.inner_d25_water_note.text` | inner_d25_water_note · inner_d25_water_note |  | VERIFIED<br>The 16:00 tank reading, recent consumption and the passage forecast were checked against each other. Measured values and projections are kept in separate columns.<br><br>NOT YET<br>The operating plan is signed only when the Captain confirms it. | 已核实<br>16:00 水舱读数、近期消耗与航程预测已相互核对；实测值与推算值分栏记录。<br><br>尚未完成<br>运行方案须由船长确认后才算签认。 |  |  |  | 16:00 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 244/65 |

## inner_d25_radio_note

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `notes.inner_d25_radio_note.title` | inner_d25_radio_note · inner_d25_radio_note |  | Local radio log | 本地无线电记录 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 15/7 |
| `notes.inner_d25_radio_note.heading` | inner_d25_radio_note · inner_d25_radio_note |  | Wheelhouse · Day 25 · 16:30 | 驾驶台 · 第 25 天 · 16:30 |  |  |  | 25 & 16:30 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 27/20 |
| `notes.inner_d25_radio_note.text` | inner_d25_radio_note · inner_d25_radio_note |  | RECEIVED<br>07:10 · North Shore work site: supply work is expected to finish at 15:00 today; changes will be reported.<br><br>ONBOARD GAZETTEER<br>Old Shed = North Shore work site | 收到<br>07:10 · 北岸作业点：今天补给作业预计15:00结束，变更另报。<br><br>船上地名簿<br>旧棚屋＝北岸作业点 |  |  |  | 07:10 & 15:00 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 167/55 |

## inner_d24_board_when

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_d24_board_when` | inner_d24_board_when · inner_d24_board_when |  | Day 24 · 09:00 ST | 第 24 天 · 船时 09:00 |  |  |  | 24 & 09:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 17/17 · short UI |

## inner_d25_board_when

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_d25_board_when` | inner_d25_board_when · inner_d25_board_when |  | Day 25 · 09:00 ST | 第 25 天 · 船时 09:00 |  |  |  | 25 & 09:00 ST | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 17/17 · short UI |

## inner_board_confirm

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_board_confirm` | inner_board_confirm · inner_board_confirm |  | Confirm Assignments & Advance | 确认派工，推进航程 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 29/9 · short UI |

## inner_card_h2_inspect_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_h2_inspect_t` | inner_card_h2_inspect_t · inner_card_h2_inspect_t |  | Hold 2: Inspect & Secure | 2 号货舱：检查与加固 |  |  |  | 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 24/11 · short UI |

## inner_card_h2_inspect_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_h2_inspect_b` | inner_card_h2_inspect_b · inner_card_h2_inspect_b |  | Hold 2 has not had a formal inspection yet. Check the crates and support structure and secure as needed. If left unfinished today, it becomes mandatory tomorrow. Eligible: Sam (inspection and temporary securing; cannot complete structural tool securing) / Marek (structural inspection and tool securing); Hold 2 accepts up to 2 crew: Sam + Marek, Sam + Captain (Captain assist only), or Marek + Captain (Captain assist only). | 2 号货舱尚未正式检查，需确认货箱与支撑结构状态并按需加固。若今日未处理，明天须优先安排。可执行：Sam（检查与临时收紧，不可完成结构工具加固）/ Marek（结构检查与工具加固）；2 号货舱同时最多两人，可 Sam+Marek、Sam+船长（船长仅协助）、Marek+船长（船长仅协助）。 |  |  |  | 2 h & 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 425/145 |

## inner_card_h2_secure_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_h2_secure_t` | inner_card_h2_secure_t · inner_card_h2_secure_t |  | Hold 2: Tool-Secure Support Frame | 2 号货舱：支架工具加固 |  |  |  | 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 33/12 · short UI |

## inner_card_h2_secure_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_h2_secure_b` | inner_card_h2_secure_b · inner_card_h2_secure_b |  | Yesterday’s inspection found 6 mm of lateral looseness in the support frame, not yet tool-secured. If left unfinished today, it becomes mandatory tomorrow. Tool securing requires Marek (Captain may join as second crew to assist). | 昨天查出支架存在 6 毫米横向松动，尚未用工具加固。若今日未处理，明天须优先安排。工具加固必须由 Marek 完成（可携船长作为第二人协助）。 |  |  |  | 6 mm | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 229/71 |

## inner_card_sc_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_sc_t` | inner_card_sc_t · inner_card_sc_t |  | Sea-Chest Maintenance | 海底门维护 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 21/5 · short UI |

## inner_card_sc_half_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_sc_half_b` | inner_card_sc_half_b · inner_card_sc_half_b |  | Filter was cleaned and reassembled yesterday; cooling-flow check still pending. If left unfinished today, it becomes mandatory tomorrow. Eligible: Marek only. | 滤网昨天已清理复装，还差冷却水流核查。若今日未收尾，明天须优先安排。可执行：仅 Marek。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 158/46 |

## inner_card_sc_full_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_sc_full_b` | inner_card_sc_full_b · inner_card_sc_full_b |  | Requires both filter cleaning/reassembly and cooling-flow check. If left unfinished today, it becomes mandatory tomorrow. Eligible: Marek only. | 需完成滤网清理复装与冷却水流核查两阶段。若今日未处理，明天须优先安排。可执行：仅 Marek。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 143/47 |

## inner_card_deck24_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_deck24_t` | inner_card_deck24_t · inner_card_deck24_t |  | Non-Essential Deck Gear Stowing | 甲板非必要器材整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 31/9 · short UI |

## inner_card_deck24_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_deck24_b` | inner_card_deck24_b · inner_card_deck24_b |  | The designated spare gear is already secured and clear of passageways. Sort, label and improve access by Day 26. Report and address any immediate hazard separately. | 指定备用器材已满足基本系固与通行安全。整理、标记并优化取用位置，第 26 天到期。发现即时危险须另行报告和处置。 |  |  |  | 26 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 164/56 |

## inner_card_shore_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_shore_t` | inner_card_shore_t · inner_card_shore_t |  | Shoreline & Local Visibility Log | 岸线与局部能见度记录 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 32/10 · short UI |

## inner_card_shore_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_shore_b` | inner_card_shore_b · inner_card_shore_b |  | Headlands and localized fog bands keep cutting landmarks in and out. Run continuous position, timestamp, and visibility observations to support this afternoon’s channel passage. | 沿岸地标被岬角与局部雾带频繁遮挡。连续对照船位、时间与岸线可见范围，为下午过窄水道留出参考记录。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 177/48 |

## inner_card_o24_1_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_1_t` | inner_card_o24_1_t · inner_card_o24_1_t |  | Coastal Observation Gear Check | 近岸观察器材检查 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 30/8 · short UI |

## inner_card_o24_1_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_1_b` | inner_card_o24_1_b · inner_card_o24_1_b |  | Coastal watch demands are up, and current inventory doesn’t confirm whether designated optics and spares are serviceable. Inspect, verify, and log usable vs. backup sets. | 内海沿岸观察频次增加，现有清单无法说明指定观察器材的可用与备用状态，需逐项清点检查并标明可用范围。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 170/49 |

## inner_card_o24_2_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_2_t` | inner_card_o24_2_t · inner_card_o24_2_t |  | Spare Maintenance Supplies Locator | 备用维修物资定位 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 34/8 · short UI |

## inner_card_o24_2_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_2_b` | inner_card_o24_2_b · inner_card_o24_2_b |  | Unresolved maintenance remains on the board, and exact locations, counts, and markings for required spare parts haven’t been verified. Locate, count, and label. | 船上仍有未解决维修，相关备用物资的实际存放位置、数量与标记尚未核实，需定位清点并做好取用标记。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/47 |

## inner_card_o24_3_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_3_t` | inner_card_o24_3_t · inner_card_o24_3_t |  | Handover Log Timestamp Audit | 交接记录时间核对 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 28/8 · short UI |

## inner_card_o24_3_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_3_b` | inner_card_o24_3_b · inner_card_o24_3_b |  | Two logged records have missing timestamps or source entries. Trace the original sheets, fill in provenance, and note which discrepancies are explained. | 已有两份记录存在时间或来源缺项，需追溯原始记录并补齐来源，确认哪些差异已可解释。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 152/40 |

## inner_card_o24_4_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_4_t` | inner_card_o24_4_t · inner_card_o24_4_t |  | Designated Small-Items Moisture Stowing | 指定小件防潮整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 39/8 · short UI |

## inner_card_o24_4_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o24_4_b` | inner_card_o24_4_b · inner_card_o24_4_b |  | Coastal dampness is setting in; a specific batch of paper tags, wrappings, and small attachments needs dry stowing and updated location notes. | 近岸湿气偏重，一批明确待整理的标签、包装及小件附件需要重新归位防潮并登记存放位置。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 142/41 |

## inner_card_deck25_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_deck25_t` | inner_card_deck25_t · inner_card_deck25_t |  | Deck Gear Stowing Wrap-Up | 甲板整理收尾 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 25/6 · short UI |

## inner_card_deck25_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_deck25_b` | inner_card_deck25_b · inner_card_deck25_b |  | Finish clearing, lashing, and marking the remaining deck scope left over from yesterday. | 继续清理昨天标出的剩余甲板范围，完成收纳、固定与取用安排。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 88/29 |

## inner_card_water_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_water_t` | inner_card_water_t · inner_card_water_t |  | Freshwater Reserves & Passage Plan | 淡水储量与剩余航程安排 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 34/11 · short UI |

## inner_card_water_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_water_b` | inner_card_water_b · inner_card_water_b |  | Verify usable freshwater reserves, recent consumption, and remaining passage needs to produce an actionable plan. | 核实船上可用淡水储量、近期消耗与剩余航程需求，形成有依据的可执行用水安排。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 113/37 |

## inner_card_radio_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_radio_t` | inner_card_radio_t · inner_card_radio_t |  | Latest Coastal Radio Notices | 近岸电台最新通告 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 28/8 · short UI |

## inner_card_radio_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_radio_b` | inner_card_radio_b · inner_card_radio_b |  | Monitor and sort local coastal radio notices, checking timestamps, active zones, and local work names. Essential safety notices are still received if unassigned. | 接收并整理地方近岸电台通告，核对发布时间、适用区域与地方作业称呼。未派遣时必要航行通告仍照常接收。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 161/49 |

## inner_card_o25_1_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_1_t` | inner_card_o25_1_t · inner_card_o25_1_t |  | Route Work-Zone Notes Compilation | 沿途作业点资料整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 33/9 · short UI |

## inner_card_o25_1_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_1_b` | inner_card_o25_1_b · inner_card_o25_1_b |  | Existing route activity notes are scattered across several sheets. Consolidate positions, hours, and validity into a single reference. | 派工前已取得的沿途资料分散在不同记录里，需汇总并对照位置、时段与有效性形成参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 134/40 |

## inner_card_o25_2_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_2_t` | inner_card_o25_2_t · inner_card_o25_2_t |  | Supply Access Ledger Sync | 物资取用记录核对 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 25/8 · short UI |

## inner_card_o25_2_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_2_b` | inner_card_o25_2_b · inner_card_o25_2_b |  | Gear locations shifted after stowing, but the formal ledger isn’t synced yet. Check new positions and update counts. | 甲板器材位置已调整但正式台账尚未同步，需对照新位置核清数量并更新记录。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 116/35 |

## inner_card_o25_3_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_3_t` | inner_card_o25_3_t · inner_card_o25_3_t |  | Cargo Accessories & Tagging | 货物附件与标签整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 27/9 · short UI |

## inner_card_o25_3_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_3_b` | inner_card_o25_3_b · inner_card_o25_3_b |  | Records show remaining loose cargo accessories and outer tags that need matching and logging—without opening instrument crates. | 现有记录显示仍有货物附件对应或标签工作未完，需核对归属并补齐存放记录，不打开仪器箱。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/42 |

## inner_card_o25_4_t

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_4_t` | inner_card_o25_4_t · inner_card_o25_4_t |  | Technical Spare Supplies Locator | 备用维修物资定位 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 32/8 · short UI |

## inner_card_o25_4_b

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_o25_4_b` | inner_card_o25_4_b · inner_card_o25_4_b |  | Open technical maintenance still requires verifying specific spare specs, separating confirmed usable parts from unverified stock. | 仍有真实未完维修的偏技术规格备件待核对，需定位清点并区分可用与待确认项。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 130/36 |

## inner_card_lock_single

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_lock_single` | inner_card_lock_single · inner_card_lock_single |  | This inherited maintenance task has entered its mandatory shift today. Marek is assigned to cover it; actual completion will be settled this afternoon based on work performed. | 这项旧维修今天已进入必须执行的班次。Marek 已被安排负责；完成情况将在下午按实际工作记录结算。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 175/49 |

## inner_card_lock_dual

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_lock_dual` | inner_card_lock_dual · inner_card_lock_dual |  | Both Hold 2 and the sea-chest have entered their mandatory shift today. Marek can only take one primary job per day—choose which he prioritizes first. | 2 号货舱与海底门今天都已进入必须执行的班次。Marek 一天只能承担一个主项，请决定今天先处理哪一个。 |  |  |  | 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 150/52 |

## inner_card_choose_h2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_choose_h2` | inner_card_choose_h2 · inner_card_choose_h2 |  | Prioritize Hold 2 | 先处理 2 号货舱 |  |  |  | 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 17/9 · short UI |

## inner_card_choose_sc

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_card_choose_sc` | inner_card_choose_sc · inner_card_choose_sc |  | Prioritize Sea-Chest | 先处理海底门 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 20/6 · short UI |

## inner_res_h2_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_h2_done` | inner_res_h2_done · inner_res_h2_done |  | Completed — Hold 2 has been tool-secured; this Core will not lock Marek on Day 25. | 已完成 — 2 号货舱已正式加固，第 25 天不再因本项强制占用 Marek。 |  |  |  | 2 h & 25 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 82/39 |

## inner_res_h2_done_d25

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_h2_done_d25` | inner_res_h2_done_d25 · inner_res_h2_done_d25 |  | Completed — Hold 2 has been tool-secured | 已完成 — 2 号货舱已正式加固 |  |  |  | 2 h | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 40/16 · short UI |

## inner_res_h2_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_h2_open` | inner_res_h2_open · inner_res_h2_open |  | Inspection complete — Marek’s tool securing is still pending; if unresolved at day end, Day 25 mandatory assignment applies. | 已完成检查 — 工具加固仍待 Marek；若 第 24 天末仍未解决，第 25 天将强制派工。 |  |  |  | 25 m | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 124/47 |

## inner_res_sc_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_sc_done` | inner_res_sc_done · inner_res_sc_done |  | Completed — Sea-chest filter and cooling-flow stages are signed off. | 已完成 — 海底门滤网与冷却水流核查均已签结。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 68/23 |

## inner_res_sc_stage1

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_sc_stage1` | inner_res_sc_stage1 · inner_res_sc_stage1 |  | Filter cleaned and reassembled (Stage 1 complete); cooling flow pending. | 滤网已清理复装（第一阶段完成），冷却水流待查。 |  |  |  | 1 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 72/23 |

## inner_res_deck_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_deck_done` | inner_res_deck_done · inner_res_deck_done |  | Completed — the designated deck gear is stowed, lashed and marked. | 已完成——指定的甲板杂物已整理、绑扎并标记。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 66/22 |

## inner_res_deck_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_deck_open` | inner_res_deck_open · inner_res_deck_open |  | Part of the deck scope is stowed; the remaining scope is marked on the sheet (due Day 26). | 甲板整理完成了一部分，剩余范围已在清单上标明（第 26 天到期）。 |  |  |  | 26 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 90/33 |

## inner_res_shore_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_shore_done` | inner_res_shore_done · inner_res_shore_done |  | Shoreline and local visibility observations are logged against the ship’s position and time. | 岸线与局部能见度观察已按船位和时间记录。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 92/20 |

## inner_res_water_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_water_open` | inner_res_water_open · inner_res_water_open |  | Freshwater figures gathered; the plan is not signed off yet (due Day 27). | 淡水数据已汇总；计划尚未签认（第 27 天到期）。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 73/25 |

## inner_res_radio_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_radio_done` | inner_res_radio_done · inner_res_radio_done |  | Local coastal radio notices received today are sorted and logged. | 今天实际收到的近岸本地广播已整理入档。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 65/19 |

## inner_res_op_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_res_op_done` | inner_res_op_done · inner_res_op_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_results_go

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_results_go` | inner_results_go · inner_results_go |  | Continue | 继续 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 8/2 · short UI |

## inner_wall_empty

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_wall_empty` | inner_wall_empty · inner_wall_empty |  | A few empty pushpins and an old routing note sit on the corkboard. | 软木板上只有几枚空图钉和一张旧航线备忘条。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 66/21 |

## inner_d24_results_when

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_d24_results_when` | inner_d24_results_when · inner_d24_results_when |  | Day 24 · {{dayResultsFrom}}–{{dayResultsTo}} ST | 第 24 天 · 船时 {{dayResultsFrom}}–{{dayResultsTo}} |  |  | {{dayResultsFrom}} & {{dayResultsTo}} | 24 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 47/47 · short UI |

## inner_d25_results_when

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_d25_results_when` | inner_d25_results_when · inner_d25_results_when |  | Day 25 · {{dayResultsFrom}}–{{dayResultsTo}} ST | 第 25 天 · 船时 {{dayResultsFrom}}–{{dayResultsTo}} |  |  | {{dayResultsFrom}} & {{dayResultsTo}} | 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 47/47 · short UI |

## inner_rec_jonas

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_rec_jonas` | inner_rec_jonas · inner_rec_jonas |  | Jonas’s night watch report | Jonas 的夜班报告 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/11 · short UI |

## inner_rec_shore

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_rec_shore` | inner_rec_shore · inner_rec_shore |  | Shoreline & visibility log | 岸线与能见度记录 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/8 · short UI |

## inner_rec_water

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_rec_water` | inner_rec_water · inner_rec_water |  | Freshwater verification sheet | 淡水核对表 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 29/5 · short UI |

## inner_rec_radio

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_rec_radio` | inner_rec_radio · inner_rec_radio |  | Local radio log | 本地无线电记录 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 15/7 · short UI |

## inner_jr_task_hold2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_hold2` | inner_jr_task_hold2 · inner_jr_task_hold2 |  | Hold 2: Tool-Secure Support Frame | 2 号货舱：支架工具加固 |  |  |  | 2 | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 33/12 · short UI |

## inner_jr_task_sea_chest

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_sea_chest` | inner_jr_task_sea_chest · inner_jr_task_sea_chest |  | Sea-Chest Maintenance | 海底门维护 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 21/5 · short UI |

## inner_jr_task_deck_tidy

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_deck_tidy` | inner_jr_task_deck_tidy · inner_jr_task_deck_tidy |  | Non-Essential Deck Gear Stowing | 甲板非必要器材整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 31/9 · short UI |

## inner_jr_task_shoreline_vis

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_shoreline_vis` | inner_jr_task_shoreline_vis · inner_jr_task_shoreline_vis |  | Shoreline & Local Visibility Log | 岸线与局部能见度记录 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 32/10 · short UI |

## inner_jr_task_freshwater_plan

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_freshwater_plan` | inner_jr_task_freshwater_plan · inner_jr_task_freshwater_plan |  | Freshwater Reserves & Passage Plan | 淡水储量与剩余航程安排 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 34/11 · short UI |

## inner_jr_task_coastal_radio

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_coastal_radio` | inner_jr_task_coastal_radio · inner_jr_task_coastal_radio |  | Latest Coastal Radio Notices | 近岸电台最新通告 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 28/8 · short UI |

## inner_jr_task_24_o1

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_24_o1` | inner_jr_task_24_o1 · inner_jr_task_24_o1 |  | Coastal Observation Gear Check | 近岸观察器材检查 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 30/8 · short UI |

## inner_jr_task_24_o2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_24_o2` | inner_jr_task_24_o2 · inner_jr_task_24_o2 |  | Spare Maintenance Supplies Locator | 备用维修物资定位 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 34/8 · short UI |

## inner_jr_task_24_o3

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_24_o3` | inner_jr_task_24_o3 · inner_jr_task_24_o3 |  | Handover Log Timestamp Audit | 交接记录时间核对 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 28/8 · short UI |

## inner_jr_task_24_o4

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_24_o4` | inner_jr_task_24_o4 · inner_jr_task_24_o4 |  | Designated Small-Items Moisture Stowing | 指定小件防潮整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 39/8 · short UI |

## inner_jr_task_25_o1

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_25_o1` | inner_jr_task_25_o1 · inner_jr_task_25_o1 |  | Route Work-Zone Notes Compilation | 沿途作业点资料整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 33/9 · short UI |

## inner_jr_task_25_o2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_25_o2` | inner_jr_task_25_o2 · inner_jr_task_25_o2 |  | Supply Access Ledger Sync | 物资取用记录核对 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 25/8 · short UI |

## inner_jr_task_25_o3

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_25_o3` | inner_jr_task_25_o3 · inner_jr_task_25_o3 |  | Cargo Accessories & Tagging | 货物附件与标签整理 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 27/9 · short UI |

## inner_jr_task_25_o4

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_task_25_o4` | inner_jr_task_25_o4 · inner_jr_task_25_o4 |  | Technical Spare Supplies Locator | 备用维修物资定位 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 32/8 · short UI |

## inner_jr_res_hold2_resolved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_hold2_resolved` | inner_jr_res_hold2_resolved · inner_jr_res_hold2_resolved |  | Completed — Hold 2 has been tool-secured; this Core will not lock Marek on Day 25. | 已完成 — 2 号货舱已正式加固，第 25 天不再因本项强制占用 Marek。 |  |  |  | 2 h & 25 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 82/39 |

## inner_jr_res_hold2_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_hold2_open` | inner_jr_res_hold2_open · inner_jr_res_hold2_open |  | Inspection complete — Marek’s tool securing is still pending; if unresolved at day end, Day 25 mandatory assignment applies. | 已完成检查 — 工具加固仍待 Marek；若 第 24 天末仍未解决，第 25 天将强制派工。 |  |  |  | 25 m | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 124/47 |

## inner_jr_res_sea_chest_resolved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_sea_chest_resolved` | inner_jr_res_sea_chest_resolved · inner_jr_res_sea_chest_resolved |  | Completed — Sea-chest filter and cooling-flow stages are signed off. | 已完成 — 海底门滤网与冷却水流核查均已签结。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 68/23 |

## inner_jr_res_sea_chest_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_sea_chest_open` | inner_jr_res_sea_chest_open · inner_jr_res_sea_chest_open |  | Filter cleaned and reassembled (Stage 1 complete); cooling flow pending. | 滤网已清理复装（第一阶段完成），冷却水流待查。 |  |  |  | 1 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 72/23 |

## inner_jr_res_deck_tidy_resolved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_deck_tidy_resolved` | inner_jr_res_deck_tidy_resolved · inner_jr_res_deck_tidy_resolved |  | Completed — the designated deck gear is stowed, lashed and marked. | 已完成——指定的甲板杂物已整理、绑扎并标记。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 66/22 |

## inner_jr_res_deck_tidy_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_deck_tidy_open` | inner_jr_res_deck_tidy_open · inner_jr_res_deck_tidy_open |  | Part of the deck scope is stowed; the remaining scope is marked on the sheet (due Day 26). | 甲板整理完成了一部分，剩余范围已在清单上标明（第 26 天到期）。 |  |  |  | 26 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 90/33 |

## inner_jr_res_shoreline_vis_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_shoreline_vis_done` | inner_jr_res_shoreline_vis_done · inner_jr_res_shoreline_vis_done |  | Shoreline and local visibility observations are logged against the ship’s position and time. | 岸线与局部能见度观察已按船位和时间记录。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 92/20 |

## inner_jr_res_freshwater_plan_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_freshwater_plan_open` | inner_jr_res_freshwater_plan_open · inner_jr_res_freshwater_plan_open |  | Freshwater figures gathered; the plan is not signed off yet (due Day 27). | 淡水数据已汇总；计划尚未签认（第 27 天到期）。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 73/25 |

## inner_jr_res_coastal_radio_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_coastal_radio_done` | inner_jr_res_coastal_radio_done · inner_jr_res_coastal_radio_done |  | Local coastal radio notices received today are sorted and logged. | 今天实际收到的近岸本地广播已整理入档。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 65/19 |

## inner_jr_res_24_o1_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_24_o1_done` | inner_jr_res_24_o1_done · inner_jr_res_24_o1_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_24_o2_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_24_o2_done` | inner_jr_res_24_o2_done · inner_jr_res_24_o2_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_24_o3_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_24_o3_done` | inner_jr_res_24_o3_done · inner_jr_res_24_o3_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_24_o4_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_24_o4_done` | inner_jr_res_24_o4_done · inner_jr_res_24_o4_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_25_o1_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_25_o1_done` | inner_jr_res_25_o1_done · inner_jr_res_25_o1_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_25_o2_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_25_o2_done` | inner_jr_res_25_o2_done · inner_jr_res_25_o2_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_25_o3_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_25_o3_done` | inner_jr_res_25_o3_done · inner_jr_res_25_o3_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_jr_res_25_o4_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_jr_res_25_o4_done` | inner_jr_res_25_o4_done · inner_jr_res_25_o4_done |  | Completed — the full scope of this task is done. | 已完成——这项任务的全部范围已完成。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/18 · short UI |

## inner_val_na

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_na` | inner_val_na · inner_val_na |  | N/A | 不适用 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 3/3 · short UI |

## inner_val_minutes

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_minutes` | inner_val_minutes · inner_val_minutes |  | {n} min | {n} 分钟 |  |  | {n} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 7/6 · short UI |

## inner_val_litres

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_litres` | inner_val_litres · inner_val_litres |  | {l} L | {l} 升 |  |  | {l} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 5/5 · short UI |

## inner_val_ship_time

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_ship_time` | inner_val_ship_time · inner_val_ship_time |  | Day {day} {time} ST | 第 {day} 天 船时 {time} |  |  | {day} & {time} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 19/19 · short UI |

## inner_val_gull_next_wait

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_gull_next_wait` | inner_val_gull_next_wait · inner_val_gull_next_wait |  | routine wheelhouse check at {time} | {time} 驾驶台例行核查 |  |  | {time} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 34/14 · short UI |

## inner_val_gull_next_review

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_gull_next_review` | inner_val_gull_next_review · inner_val_gull_next_review |  | Day {day} {time} review | 第 {day} 天 {time} 复核 |  |  | {day} & {time} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 23/19 · short UI |

## inner_val_water_reserve

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_reserve` | inner_val_water_reserve · inner_val_water_reserve |  | {l} L usable (measured {time}) | 可用 {l} 升（{time} 实测） |  |  | {l} & {time} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 30/19 · short UI |

## inner_val_water_usage

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_usage` | inner_val_water_usage · inner_val_water_usage |  | {l} L/day; cleaning batch {batch} L counted separately | 每日 {l} 升；清洗批次 {batch} 升单列 |  |  | {l} & {batch} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 54/25 · short UI |

## inner_val_water_basis

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_basis` | inner_val_water_basis · inner_val_water_basis |  | forecast arrival Day {day} {time} ST, {h} h of passage remaining from the measurement | 预计第 {day} 天 船时 {time} 抵达，自测量时起剩余航程 {h} 小时 |  |  | {day} & {time} & {h} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 85/41 |

## inner_val_water_basis_none

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_basis_none` | inner_val_water_basis_none · inner_val_water_basis_none |  | no passage forecast yet (still holding); no projection is made | 尚无航程预测（仍在待航）；不作推算 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 62/17 |

## inner_val_water_triggers

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_triggers` | inner_val_water_triggers · inner_val_water_triggers |  | arrival 6 h later or more; a same-time shortfall of {short} L; a projected reserve below {l} L; any material change | 抵达推迟 6 小时及以上；同时刻短缺 {short} 升；预计余量低于 {l} 升；任何重大变化 |  |  | {short} & {l} | 6 h | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 115/48 |

## inner_val_water_plan_normal

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_plan_normal` | inner_val_water_plan_normal · inner_val_water_plan_normal |  | the normal plan, {l} L projected at arrival | 正常计划，预计抵达余量 {l} 升 |  |  | {l} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 43/17 · short UI |

## inner_val_water_plan_wider_margin

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_plan_wider_margin` | inner_val_water_plan_wider_margin · inner_val_water_plan_wider_margin |  | the wider-margin plan with the cleaning batch deferred, {l} L projected at arrival | 延后清洗批次的加大余量计划，预计抵达余量 {l} 升 |  |  | {l} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 82/26 |

## inner_val_core_hold2

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_core_hold2` | inner_val_core_hold2 · inner_val_core_hold2 |  | Hold 2 | 2 号货舱 |  |  |  | 2 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 6/5 · short UI |

## inner_val_core_sea_chest

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_core_sea_chest` | inner_val_core_sea_chest · inner_val_core_sea_chest |  | The sea-chest | 海底门 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 13/3 · short UI |

## inner_val_work_hold2_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_work_hold2_done` | inner_val_work_hold2_done · inner_val_work_hold2_done |  | Hold 2 signed off. | 2 号货舱已签结。 |  |  |  | 2 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 18/9 · short UI |

## inner_val_work_hold2_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_work_hold2_open` | inner_val_work_hold2_open · inner_val_work_hold2_open |  | Hold 2 open ({stages} of {of} stages signed). | 2 号货舱未结（已签 {stages}/{of} 阶段）。 |  |  | {stages} & {of} | 2 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 45/29 · short UI |

## inner_val_work_sea_chest_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_work_sea_chest_done` | inner_val_work_sea_chest_done · inner_val_work_sea_chest_done |  | Sea-chest signed off. | 海底门已签结。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 21/7 · short UI |

## inner_val_work_sea_chest_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_work_sea_chest_open` | inner_val_work_sea_chest_open · inner_val_work_sea_chest_open |  | Sea-chest open ({stages} of {of} stages signed). | 海底门未结（已签 {stages}/{of} 阶段）。 |  |  | {stages} & {of} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 48/27 · short UI |

## inner_val_deck_resolved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_deck_resolved` | inner_val_deck_resolved · inner_val_deck_resolved |  | stowed, lashed and marked. | 已整理、绑扎并标记。 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 26/10 · short UI |

## inner_val_deck_partial

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_deck_partial` | inner_val_deck_partial · inner_val_deck_partial |  | part of the scope stowed; the rest is due Day 26. | 已完成部分范围，其余第 26 天到期。 |  |  |  | 26 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 49/19 · short UI |

## inner_val_deck_open

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_deck_open` | inner_val_deck_open · inner_val_deck_open |  | not started; due Day 26. | 尚未开始；第 26 天到期。 |  |  |  | 26 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 24/14 · short UI |

## inner_val_water_sum_unassigned

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_unassigned` | inner_val_water_sum_unassigned · inner_val_water_sum_unassigned |  | not assigned today; due Day 27. | 今天未派人；第 27 天到期。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 31/15 · short UI |

## inner_val_water_sum_assigned_data_insufficient

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_assigned_data_insufficient` | inner_val_water_sum_assigned_data_insufficient · inner_val_water_sum_assigned_data_insufficient |  | verification incomplete (no passage forecast); due Day 27. | 核对未完成（尚无航程预测）；第 27 天到期。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 58/23 · short UI |

## inner_val_water_sum_verified_no_feasible_plan

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_verified_no_feasible_plan` | inner_val_water_sum_verified_no_feasible_plan · inner_val_water_sum_verified_no_feasible_plan |  | verified; no plan meets the reserve target yet; due Day 27. | 已核对；暂无满足储备目标的方案；第 27 天到期。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 59/25 · short UI |

## inner_val_water_sum_verified_single_plan

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_verified_single_plan` | inner_val_water_sum_verified_single_plan · inner_val_water_sum_verified_single_plan |  | verified, one workable plan; not signed off; due Day 27. | 已核对，有一个可行方案；尚未签认；第 27 天到期。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 56/26 · short UI |

## inner_val_water_sum_verified_two_plans

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_verified_two_plans` | inner_val_water_sum_verified_two_plans · inner_val_water_sum_verified_two_plans |  | verified, two workable plans; not signed off; due Day 27. | 已核对，有两个可行方案；尚未签认；第 27 天到期。 |  |  |  | 27 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 57/26 · short UI |

## inner_val_water_sum_resolved

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_sum_resolved` | inner_val_water_sum_resolved · inner_val_water_sum_resolved |  | signed off: {mode}{deferred}. | 已签认：{mode}{deferred}。 |  |  | {mode} & {deferred} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 29/21 · short UI |

## inner_val_water_mode_normal

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_mode_normal` | inner_val_water_mode_normal · inner_val_water_mode_normal |  | normal plan | 正常计划 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 11/4 · short UI |

## inner_val_water_mode_wider_margin

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_mode_wider_margin` | inner_val_water_mode_wider_margin · inner_val_water_mode_wider_margin |  | wider margin | 加大余量 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 12/4 · short UI |

## inner_val_water_deferred

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_water_deferred` | inner_val_water_deferred · inner_val_water_deferred |  | ; cleaning batch deferred and outstanding | ；清洗批次延后、待办 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 41/10 · short UI |

## inner_val_radio_sum_done

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_radio_sum_done` | inner_val_radio_sum_done · inner_val_radio_sum_done |  | {n} local broadcast(s) received and sorted. | 收到并整理本地广播 {n} 条。 |  |  | {n} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 43/16 · short UI |

## inner_val_radio_sum_none

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_radio_sum_none` | inner_val_radio_sum_none · inner_val_radio_sum_none |  | no local watch kept; {n} broadcast(s) on the log, safety warnings as usual. | 未安排本地广播值守；日志有 {n} 条，安全警告照常接收。 |  |  | {n} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 75/29 |

## inner_val_gull_sum_passed

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_gull_sum_passed` | inner_val_gull_sum_passed · inner_val_gull_sum_passed |  | passed, clear of the exit at Day {day} {time} ST. | 已通过，第 {day} 天 船时 {time} 驶出出口。 |  |  | {day} & {time} |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 49/29 · short UI |

## inner_val_gull_sum_held

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_val_gull_sum_held` | inner_val_gull_sum_held · inner_val_gull_sum_held |  | holding at H0; next review Day {day} {time} ST. | 在 H0 待航；下次复核第 {day} 天 船时 {time}。 |  |  | {day} & {time} | H0 | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 47/32 · short UI |

## inner_gull_obs_ev_ss_gull_a_normal_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_a_normal_24_980` | inner_gull_obs_ev_ss_gull_a_normal_24_980 · inner_gull_obs_ev_ss_gull_a_normal_24_980 |  | Both entrance reference marks are visible; the latest position check agrees with the chart. The local mist does not obscure the marks used by this passage plan. | 两处入口导标均清楚可辨，最近船位核对与海图一致；入口雾带没有覆盖本次计划使用的参考标志。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/44 |

## inner_gull_unk_ev_ss_gull_a_normal_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_a_normal_24_980` | inner_gull_unk_ev_ss_gull_a_normal_24_980 · inner_gull_unk_ev_ss_gull_a_normal_24_980 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_a_normal_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_a_normal_24_1000` | inner_gull_obs_ev_ss_gull_a_normal_24_1000 · inner_gull_obs_ev_ss_gull_a_normal_24_1000 |  | Both entrance reference marks are visible; the latest position check agrees with the chart. The local mist does not obscure the marks used by this passage plan. | 两处入口导标均清楚可辨，最近船位核对与海图一致；入口雾带没有覆盖本次计划使用的参考标志。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/44 |

## inner_gull_unk_ev_ss_gull_a_normal_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_a_normal_24_1000` | inner_gull_unk_ev_ss_gull_a_normal_24_1000 · inner_gull_unk_ev_ss_gull_a_normal_24_1000 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_a_normal_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_a_normal_24_1020` | inner_gull_obs_ev_ss_gull_a_normal_24_1020 · inner_gull_obs_ev_ss_gull_a_normal_24_1020 |  | Both entrance reference marks are visible; the latest position check agrees with the chart. The local mist does not obscure the marks used by this passage plan. | 两处入口导标均清楚可辨，最近船位核对与海图一致；入口雾带没有覆盖本次计划使用的参考标志。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/44 |

## inner_gull_unk_ev_ss_gull_a_normal_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_a_normal_24_1020` | inner_gull_unk_ev_ss_gull_a_normal_24_1020 · inner_gull_unk_ev_ss_gull_a_normal_24_1020 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_a_normal_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_a_normal_25_450` | inner_gull_obs_ev_ss_gull_a_normal_25_450 · inner_gull_obs_ev_ss_gull_a_normal_25_450 |  | Both entrance reference marks are visible; the latest position check agrees with the chart. The local mist does not obscure the marks used by this passage plan. | 两处入口导标均清楚可辨，最近船位核对与海图一致；入口雾带没有覆盖本次计划使用的参考标志。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/44 |

## inner_gull_unk_ev_ss_gull_a_normal_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_a_normal_25_450` | inner_gull_unk_ev_ss_gull_a_normal_25_450 · inner_gull_unk_ev_ss_gull_a_normal_25_450 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_b_temporary_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_b_temporary_24_980` | inner_gull_obs_ev_ss_gull_b_temporary_24_980 · inner_gull_obs_ev_ss_gull_b_temporary_24_980 |  | Local mist obscures the inner entrance mark. The outer mark is visible, but the available position record does not confirm the approach line used in this ship’s plan. | 入口的内侧导标被局部雾带遮住；外侧导标可见，但现有位置记录不足以核实本船的计划接近线。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 166/43 |

## inner_gull_unk_ev_ss_gull_b_temporary_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_b_temporary_24_980` | inner_gull_unk_ev_ss_gull_b_temporary_24_980 · inner_gull_unk_ev_ss_gull_b_temporary_24_980 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_b_temporary_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_b_temporary_24_1000` | inner_gull_obs_ev_ss_gull_b_temporary_24_1000 · inner_gull_obs_ev_ss_gull_b_temporary_24_1000 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_b_temporary_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_b_temporary_24_1000` | inner_gull_unk_ev_ss_gull_b_temporary_24_1000 · inner_gull_unk_ev_ss_gull_b_temporary_24_1000 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_b_temporary_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_b_temporary_24_1020` | inner_gull_obs_ev_ss_gull_b_temporary_24_1020 · inner_gull_obs_ev_ss_gull_b_temporary_24_1020 |  | The mist has moved off the entrance reference line. Both marks are visible again, and the fresh position check agrees with the planned approach. | 雾带移出入口参考线，两处导标重新可见；新船位核对与计划接近线一致。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 144/33 |

## inner_gull_unk_ev_ss_gull_b_temporary_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_b_temporary_24_1020` | inner_gull_unk_ev_ss_gull_b_temporary_24_1020 · inner_gull_unk_ev_ss_gull_b_temporary_24_1020 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_b_temporary_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_b_temporary_25_450` | inner_gull_obs_ev_ss_gull_b_temporary_25_450 · inner_gull_obs_ev_ss_gull_b_temporary_25_450 |  | Both entrance reference marks are visible; the latest position check agrees with the chart. The local mist does not obscure the marks used by this passage plan. | 两处入口导标均清楚可辨，最近船位核对与海图一致；入口雾带没有覆盖本次计划使用的参考标志。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 160/44 |

## inner_gull_unk_ev_ss_gull_b_temporary_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_b_temporary_25_450` | inner_gull_unk_ev_ss_gull_b_temporary_25_450 · inner_gull_unk_ev_ss_gull_b_temporary_25_450 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_recover_next_day_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_recover_next_day_24_980` | inner_gull_obs_ev_ss_gull_c_recover_next_day_24_980 · inner_gull_obs_ev_ss_gull_c_recover_next_day_24_980 |  | Local mist obscures the inner entrance mark. The outer mark is visible, but the available position record does not confirm the approach line used in this ship’s plan. | 入口的内侧导标被局部雾带遮住；外侧导标可见，但现有位置记录不足以核实本船的计划接近线。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 166/43 |

## inner_gull_unk_ev_ss_gull_c_recover_next_day_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_recover_next_day_24_980` | inner_gull_unk_ev_ss_gull_c_recover_next_day_24_980 · inner_gull_unk_ev_ss_gull_c_recover_next_day_24_980 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1000` | inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1000 · inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1000 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1000` | inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1000 · inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1000 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1020` | inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1020 · inner_gull_obs_ev_ss_gull_c_recover_next_day_24_1020 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1020` | inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1020 · inner_gull_unk_ev_ss_gull_c_recover_next_day_24_1020 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_recover_next_day_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_recover_next_day_25_450` | inner_gull_obs_ev_ss_gull_c_recover_next_day_25_450 · inner_gull_obs_ev_ss_gull_c_recover_next_day_25_450 |  | The mist has moved off the entrance reference line. Both marks are visible again, and the fresh position check agrees with the planned approach. | 雾带移出入口参考线，两处导标重新可见；新船位核对与计划接近线一致。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 144/33 |

## inner_gull_unk_ev_ss_gull_c_recover_next_day_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_recover_next_day_25_450` | inner_gull_unk_ev_ss_gull_c_recover_next_day_25_450 · inner_gull_unk_ev_ss_gull_c_recover_next_day_25_450 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_persist_next_day_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_persist_next_day_24_980` | inner_gull_obs_ev_ss_gull_c_persist_next_day_24_980 · inner_gull_obs_ev_ss_gull_c_persist_next_day_24_980 |  | Local mist obscures the inner entrance mark. The outer mark is visible, but the available position record does not confirm the approach line used in this ship’s plan. | 入口的内侧导标被局部雾带遮住；外侧导标可见，但现有位置记录不足以核实本船的计划接近线。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 166/43 |

## inner_gull_unk_ev_ss_gull_c_persist_next_day_24_980

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_persist_next_day_24_980` | inner_gull_unk_ev_ss_gull_c_persist_next_day_24_980 · inner_gull_unk_ev_ss_gull_c_persist_next_day_24_980 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1000` | inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1000 · inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1000 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1000

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1000` | inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1000 · inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1000 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1020` | inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1020 · inner_gull_obs_ev_ss_gull_c_persist_next_day_24_1020 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1020

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1020` | inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1020 · inner_gull_unk_ev_ss_gull_c_persist_next_day_24_1020 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_gull_obs_ev_ss_gull_c_persist_next_day_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_obs_ev_ss_gull_c_persist_next_day_25_450` | inner_gull_obs_ev_ss_gull_c_persist_next_day_25_450 · inner_gull_obs_ev_ss_gull_c_persist_next_day_25_450 |  | The outer mark remains visible and the inner mark is still obscured. The latest position check has not supplied the missing reference for the original plan. | 外侧导标仍可见，内侧导标仍被雾遮住；新一轮位置核对未补足原计划所需的参考。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 156/37 |

## inner_gull_unk_ev_ss_gull_c_persist_next_day_25_450

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_gull_unk_ev_ss_gull_c_persist_next_day_25_450` | inner_gull_unk_ev_ss_gull_c_persist_next_day_25_450 · inner_gull_unk_ev_ss_gull_c_persist_next_day_25_450 |  | Conditions beyond the bend have not been directly observed; current position and propulsion still require a check before entry. | 弯后未直接观察的局部情况；通航前仍需核对当前船位和推进状态。 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 127/30 |

## inner_photo_inner_photo_ss_d24_shore_cabin

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_photo_inner_photo_ss_d24_shore_cabin` | inner_photo_inner_photo_ss_d24_shore_cabin · inner_photo_inner_photo_ss_d24_shore_cabin |  | Shore cabin beyond the headland | 岬角后的岸边小屋 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 31/8 · short UI |

## inner_photo_inner_photo_ss_d24_cape_wren

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_photo_inner_photo_ss_d24_cape_wren` | inner_photo_inner_photo_ss_d24_cape_wren · inner_photo_inner_photo_ss_d24_cape_wren |  | Cape Wren lighthouse | Cape Wren 灯塔 |  |  |  |  | content/route-inner.js · f30a266 | PROVISIONAL (tools/route-inner/README.md) | 20/12 · short UI |

## inner_photo_inner_photo_ss_d25_channel_mist

| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prompts.inner_photo_inner_photo_ss_d25_channel_mist` | inner_photo_inner_photo_ss_d25_channel_mist · inner_photo_inner_photo_ss_d25_channel_mist |  | Morning Channel Mist | 清晨水道薄雾 |  |  |  |  | content/route-inner.js · f30a266 | package / config text (card, check or caption) | 20/6 · short UI |

