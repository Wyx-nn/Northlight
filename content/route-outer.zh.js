/* content/route-outer.zh.js */
/* Northlight — Outer Pelagic（外海）: 简体中文。与 content/route-outer.js 的 id 一一对应；只放这条航线自己的文字。 */
window.VOYAGE_I18N = { zh: {
  scenes: {
    d24_outer: {
      day: '第 24 天', place: 'Outer Pelagic · 外海', time: '早晨',
      title: { kicker: '第 24 天 · 早晨', text: 'OUTER PELAGIC 外海航线' },
      linger: { caption: '开阔的海面一直延伸到天边。前方看不到陆地。', button: '结束预览' },
      end: { kicker: '试玩预览到此结束', text: '第 24 天', sub: '这一天的工作和结果不在这个版本里。' }
    },
    /* V3.3 内容准备（D24–D25）：以下场景尚未接入正式流程，只能用 ?start=<场景 id> 打开。文字取自 V3.3 双语字符串表，请勿在此改写；名称按游戏已有写法统一（驾驶台、前甲板、Cormorant 号、Meridian 岬、Northlight 研究站、第 N 天、船时），见英文文件开头的说明。 */
    outer_d24_dawn: { day: '第 24 天', place: '驾驶台', time: '船时 06:15' },
    outer_d24_handover: { day: '第 24 天', place: '驾驶台', time: '船时 07:45' },
    outer_d24_walk_bridge: { day: '第 24 天', place: '驾驶台', time: '船时 08:00',
      hotspots: { outer_door_deck: '舱门 · 去前甲板', outer_stairs_mess: '楼梯 · 下到餐厅' } },
    outer_d24_walk_deck: { day: '第 24 天', place: '前甲板', time: '船时 08:00', back: '返回驾驶台',
      hotspots: { outer_claire_sketchbook: 'Claire 的素描本' } },
    outer_d24_walk_mess: { day: '第 24 天', place: '餐厅', time: '船时 08:00', back: '回到驾驶台',
      hotspots: { outer_coffee_corner: '咖啡角' } },
    outer_d25_morning: { day: '第 25 天', place: '驾驶台', time: '船时 07:30' },
    outer_d25_evening_bridge: { day: '第 25 天', place: '驾驶台', time: '傍晚',
      hotspots: { outer_jonas_talk: 'Jonas' } }
  },
  dialogues: {
    outer_d24_00_open: [{ text: '昨晚十八点，你指挥 Cormorant 号绕过 Meridian 岬，正式转入外海航线。一夜过去，最后一片近岸浅滩已经落在船尾。三扇前窗外再没有陆地轮廓，只有连绵的灰蓝海面与低垂的北方天光。' }],
    outer_d24_02_jonas: [
      { text: '早，船长。昨晚值班挺安静。凌晨三点前后短碎浪拉成了长涌浪，没什么突兀的晃动。从驾驶台听，主机声音一直稳着。' },
      { text: 'Jonas 点了点头，顺着梯道下楼休息。' }
    ],
    outer_d24_02_open_work: [{ text: '除了底舱的活，咱们进了外海之后还没重新核对过航程和预计到达时间——明天联系 Northlight 研究站，他们肯定会问。另外，如果人手转得开，也值得核对一下外海涌浪是不是还在原计划范围内。' }],
    outer_d24_03_sketchbook: [
      { text: '海风扯动着压在栏杆上的小螺旋速写本。两只浅白色的管鼻鹱贴着船尾气流滑翔，一下也没扇翅膀。' },
      { text: '天一亮它们就跟着尾流滑。出海三周了，我还是画不好它们展开翅膀的弧度。' },
      { text: '画完寄回哈利法克斯？' },
      { text: '也许吧。明信片上总不能每回都写‘今天海面很灰’，写多了家里人都不信了。' }
    ],
    outer_d24_03_cassette: [
      { text: '工作台上，红保温杯旁放着一台旧磁带机，沙沙的底噪里飘出清瘦的木吉他声。' },
      { text: '91 年在布拉格买的。副歌一半都磨成杂音了——说实话，倒显得词写得更好了。' },
      { text: '哪天柴油机声音盖过这把吉他，才轮到你操心。待会儿板子上派我去哪儿，我就去哪儿。' }
    ],
    outer_d24_03_coffee: [{ text: '滴滤咖啡机的玻璃壶里还剩半壶早起煮的浓咖啡，杯架稳稳卡在木台凹槽里，窗外灰蓝海平线正缓缓起伏。' }],
    outer_d24_10_sunset: [
      { text: '西边海平线上的云层裂开一道缝。低垂的北方夕阳把灰蓝长浪染成暗铜色。甲板上有整整一分钟没人说话。' },
      { text: '出海二十四天了，这依然是整趟航程最舒服的一刻。' },
      { text: '也清静，连船壳听着都没那么闹脾气了。' }
    ],
    outer_d24_11_jonas: [{ text: '舵轮交给我吧，船长。今天所有的记录都归档在海图桌上了。' }],
    outer_d25_01_open: [
      { text: '第 25 天。离岸两天了，外海长涌趋于平稳。Northlight 研究站已经近到今天的每一次安排都会直接落在抵达准备上。' },
      { text: '早，船长。昨晚平稳，日志放在海图桌上了。' }
    ],
    outer_d25_01_radio_window: [{ text: '十一点半的通联窗口，今天要是想跟站方谈接船安排，得在派工板上排人去接电台。' }],
    outer_d25_07_jonas: [
      { text: '夜灯亮了起来，Jonas 端着一杯刚泡好的热咖啡走上驾驶台，准备接夜班。' },
      { text: '快到点接班了。挺有意思的，每次离靠岸还剩两天，船上反而会静下来。连码头影儿还没见着，大伙儿心里就已经开始收拾行李了。' }
    ]
  }
} };
