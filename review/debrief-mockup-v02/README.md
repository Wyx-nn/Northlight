# Day 25 复盘原型 V0.2（The Wake of Your Decisions / 航迹与回望）

可交互原型：https://claude.ai/artifact/1Ziw7H5aCNqzEZu8co91Wd （私有链接，需要在页面的 Share 菜单里分享给他人）。V0 保留在 `../debrief-mockup-v0/`，便于对比。

独立原型：没有接入正式的 Campaign State，也没有评分、遥测、存档或新玩法。三条航程是示例，不是真实游玩数据。

## 本地打开
```sh
cd review/debrief-mockup-v02/site
python3 -m http.server 8000   # 然后打开 http://127.0.0.1:8000/index.html
```
直接打开某一屏：`#<a|b|c>-<entry|p1|p2|p2b|p3|p3all|p4|close>-<en|zh>`。`p2b` 是第 2 屏点了“查看后来的结果”之后的状态，`p3all` 是第 3 屏的完整关系图。

## 文件
- `site/index.html`：页面（只有展示和逻辑，不含文案）
- `site/data/strings.json`：唯一的文案来源，即对账后的 Debrief V1.2 目录，共 385 条：
  - 以 V1.1 为基线。
  - V1.1 未作定向修改的条目采用 Gemini V2 的措辞。
  - 7 处更正。
  - 68 条 V0.2 新增条目。
  每条带 `basis` 字段说明来源。
- `site/data/fixtures.json`：三条示例航程。在 V1.1 的 `03_Mockup_Fixtures.json` 基础上只增加了展示字段，另有一处事实更正，见下文“与源文件的差异”。
- `site/data/records.json`：复用的游戏记录原文。
- `qa.py`：截图和自动检查脚本。

## 按审查意见做的修改
| 审查项 | 做法 |
|---|---|
| P0 文案版本 | 改用对账后的 V1.1 目录，不再使用 V0.1。ID 和占位符保持不变；新增和更正的条目单独列出，交给双语终审。 |
| P0 提前维修 · 当时掌握的信息 | 第 24 天 09:00 的面板只列决定前已知的三件事：海底门维护已完成，2 号货舱支架仍需工具加固，Marek 可以安排去做剩下的工作。第 25 天不再强制派工这一结果，只在“查看后来的结果”之后出现。关系图里的“无需强制派工”节点改为工作结果，不再归为待办事项。 |
| P0 外海改派 | 写明滤网阶段先完成并在 14:00 签结；冷却水流检查当时尚未开始，因此是被推迟，不是中途中断。结果面板和第 3 屏的第 5 条联系都这样写。示例数据里原来的 “actual interrupted work” 已更正。 |
| P0 内海淡水 | 决定标为“已确认：唯一可行的方案”，问题问“核对用水计划时你最看重什么”，没有两选一。原用水计划只作对照，并标明“当时不可选”，不写成“另一种选择”。 |
| P0 技术数字默认隐藏 | 默认只显示四条结论：原计划不够、推迟清洗能守住目标、必要用水照旧、清洗仍要完成。实测 800 L、日耗、航程预测、储备目标和两个预测值都放进“淡水记录（详细数据）”，第 2 屏两种状态下都能展开。关系图上不再写数字。 |
| P0 内部代码 | 页面、示意线和记录标题里不再出现 H0、X0、W0、E0。示意线上不写地名，记录标题改为 “Gull Cut · 驾驶台核查”。 |
| P1 第 1 屏 | 示意线和时间线合成一条：按天分段，每个节点只有一个短标签，选中后在下方专门的区域显示摘要和记录。默认选中这次复盘讨论的那个决定。线上注明“示意图，不按比例”；前往 Northlight 的一段画成虚线。 |
| P1 第 2 屏 | 分成两种状态。状态 A 是当时的信息、实际决定和选填的反思，备注默认收起。状态 B 是实际结果、规则允许的另一种选择（或一般规则）和一条要点。底栏主按钮在状态 A 时就是“查看后来的结果”，不用滚动就能看到，也不需要先答题。从状态 B 返回会回到状态 A，答案和备注都保留。 |
| P1 第 3 屏 | 沿用原来的 SVG 关系图。每条联系都有编号，并用通俗的话写出它的含义（新增 `DB.REL.*`）。默认逐条查看，也可以一次显示完整关系图。联系分三类，用线型和文字区分，不只靠颜色：有记录的关联、依据的信息、推算。图变矮了，图例、说明和结论在 1366×768 下不用滚动就能看到。 |
| P1 第 4 屏 | 先给三个倾向供选择，或者直接跳过，没有对错、没有评分；然后才出现追问和“值得带到下一次的做法”。较长的文字默认收起。 |
| P2 | 保留原有的深色航海风格；入口和收尾的航迹图多加了一道尾迹线。示例切换只出现在演示条里。示例航程没有拍照，所以收尾不显示照片。 |

## 与源文件的差异（请审阅）
- `fixtures.json`：
  - 每条时间线加了 `short` 和 `day`，每条联系加了 `kind` 和 `rel`。
  - `noon→sc` 的说明改为“被推迟而非中断”。
  - 提前维修航程的 `free` 节点类型改为 work，`actualDecisionId` 改为 `DB.F.PRE.2.body`；原来写的是一个标题，不是决定。
- `DB.I04.wider` 等条目里的 “spare-container” 改为游戏里已有的说法 “spare-box”。中文按游戏写法统一为“第 N 天”“2 号货舱”。`DB.S04.link` 不再出现内部用语 “Core”。
- 68 条新增文案都还没经过审定，清单在 `../editorial-v2/REVIEW_LIST_NEW_OR_CHANGED.md`。

## 检查结果（qa.py）
- 3 条航程 × 2 种语言 × 8 个画面 × 3 种分辨率（1366×768、1440×900、1920×1080），共 144 个视图，0 个问题。逐项检查：
  - 文案没有缺失，没有未解析的变量和原始 ID，也没有内部代码；
  - 没有横向滚动或被截断的文字，底栏始终可见；
  - 关系图里文字都在方框内，方框不重叠，编号不压在方框上；
  - 第 2 屏状态 B 的结果和要点、第 3 屏的图例、说明和结论都不用滚动就能看到；
  - 内海航程默认不显示技术数字，也不把唯一可行的方案写成自由选择；
  - 提前维修航程的“当时掌握的信息”里没有后来的结果。
- 行为检查 19 项全部通过：
  - 淡水记录默认收起，打开后显示数字；
  - 不答题也能看到结果；
  - 返回后答案和备注都在，三条航程各自保留草稿；
  - 逐条查看、完整关系图、点击和键盘选择联系；
  - 第 4 屏的倾向选择可以跳过；
  - 复制复盘内容、收尾；
  - 页面没有报错。
- 没有在真实设备上验证。截图来自 Chromium 无头浏览器，字体为 Google Fonts，中文用系统字体。

## 截图
共 56 张。1440×900 下是三条航程中英文的全部画面；1366 和 1920 下是英文的第 1、2（状态 B）、3 屏，以及内海航程的中文第 2（状态 B）、3 屏。

### A 外海 · 调整计划 · 入口 · English · 1440
![1440_a_entry_en.png](screenshots/1440_a_entry_en.png)

### A 外海 · 调整计划 · 入口 · 中文 · 1440
![1440_a_entry_zh.png](screenshots/1440_a_entry_zh.png)

### A 外海 · 调整计划 · 01 你的航程 · English · 1440
![1440_a_p1_en.png](screenshots/1440_a_p1_en.png)

### A 外海 · 调整计划 · 01 你的航程 · 中文 · 1440
![1440_a_p1_zh.png](screenshots/1440_a_p1_zh.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 A（当时的信息与决定） · English · 1440
![1440_a_p2_en.png](screenshots/1440_a_p2_en.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 A（当时的信息与决定） · 中文 · 1440
![1440_a_p2_zh.png](screenshots/1440_a_p2_zh.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 B（结果与对照） · English · 1440
![1440_a_p2b_en.png](screenshots/1440_a_p2b_en.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 B（结果与对照） · 中文 · 1440
![1440_a_p2b_zh.png](screenshots/1440_a_p2b_zh.png)

### A 外海 · 调整计划 · 03 决定如何相互影响（逐条查看） · English · 1440
![1440_a_p3_en.png](screenshots/1440_a_p3_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响（逐条查看） · 中文 · 1440
![1440_a_p3_zh.png](screenshots/1440_a_p3_zh.png)

### A 外海 · 调整计划 · 04 走出航海情境 · English · 1440
![1440_a_p4_en.png](screenshots/1440_a_p4_en.png)

### A 外海 · 调整计划 · 04 走出航海情境 · 中文 · 1440
![1440_a_p4_zh.png](screenshots/1440_a_p4_zh.png)

### A 外海 · 调整计划 · 收尾 · English · 1440
![1440_a_close_en.png](screenshots/1440_a_close_en.png)

### A 外海 · 调整计划 · 收尾 · 中文 · 1440
![1440_a_close_zh.png](screenshots/1440_a_close_zh.png)

### B 内海 · 跨夜待航 · 01 你的航程 · English · 1440
![1440_b_p1_en.png](screenshots/1440_b_p1_en.png)

### B 内海 · 跨夜待航 · 01 你的航程 · 中文 · 1440
![1440_b_p1_zh.png](screenshots/1440_b_p1_zh.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 A（当时的信息与决定） · English · 1440
![1440_b_p2_en.png](screenshots/1440_b_p2_en.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 A（当时的信息与决定） · 中文 · 1440
![1440_b_p2_zh.png](screenshots/1440_b_p2_zh.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · English · 1440
![1440_b_p2b_en.png](screenshots/1440_b_p2b_en.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · 中文 · 1440
![1440_b_p2b_zh.png](screenshots/1440_b_p2b_zh.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · English · 1440
![1440_b_p3_en.png](screenshots/1440_b_p3_en.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · 中文 · 1440
![1440_b_p3_zh.png](screenshots/1440_b_p3_zh.png)

### B 内海 · 跨夜待航 · 04 走出航海情境 · English · 1440
![1440_b_p4_en.png](screenshots/1440_b_p4_en.png)

### B 内海 · 跨夜待航 · 04 走出航海情境 · 中文 · 1440
![1440_b_p4_zh.png](screenshots/1440_b_p4_zh.png)

### C 外海 · 提前完工 · 01 你的航程 · English · 1440
![1440_c_p1_en.png](screenshots/1440_c_p1_en.png)

### C 外海 · 提前完工 · 01 你的航程 · 中文 · 1440
![1440_c_p1_zh.png](screenshots/1440_c_p1_zh.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 A（当时的信息与决定） · English · 1440
![1440_c_p2_en.png](screenshots/1440_c_p2_en.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 A（当时的信息与决定） · 中文 · 1440
![1440_c_p2_zh.png](screenshots/1440_c_p2_zh.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 B（结果与对照） · English · 1440
![1440_c_p2b_en.png](screenshots/1440_c_p2b_en.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 B（结果与对照） · 中文 · 1440
![1440_c_p2b_zh.png](screenshots/1440_c_p2b_zh.png)

### C 外海 · 提前完工 · 03 决定如何相互影响（逐条查看） · English · 1440
![1440_c_p3_en.png](screenshots/1440_c_p3_en.png)

### C 外海 · 提前完工 · 03 决定如何相互影响（逐条查看） · 中文 · 1440
![1440_c_p3_zh.png](screenshots/1440_c_p3_zh.png)

### C 外海 · 提前完工 · 04 走出航海情境 · English · 1440
![1440_c_p4_en.png](screenshots/1440_c_p4_en.png)

### C 外海 · 提前完工 · 04 走出航海情境 · 中文 · 1440
![1440_c_p4_zh.png](screenshots/1440_c_p4_zh.png)

### A 外海 · 调整计划 · 01 你的航程 · English · 1366
![1366_a_p1_en.png](screenshots/1366_a_p1_en.png)

### A 外海 · 调整计划 · 01 你的航程 · English · 1920
![1920_a_p1_en.png](screenshots/1920_a_p1_en.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 B（结果与对照） · English · 1366
![1366_a_p2b_en.png](screenshots/1366_a_p2b_en.png)

### A 外海 · 调整计划 · 02 决定回看 · 状态 B（结果与对照） · English · 1920
![1920_a_p2b_en.png](screenshots/1920_a_p2b_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响（逐条查看） · English · 1366
![1366_a_p3_en.png](screenshots/1366_a_p3_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响（逐条查看） · English · 1920
![1920_a_p3_en.png](screenshots/1920_a_p3_en.png)

### B 内海 · 跨夜待航 · 01 你的航程 · English · 1366
![1366_b_p1_en.png](screenshots/1366_b_p1_en.png)

### B 内海 · 跨夜待航 · 01 你的航程 · English · 1920
![1920_b_p1_en.png](screenshots/1920_b_p1_en.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · English · 1366
![1366_b_p2b_en.png](screenshots/1366_b_p2b_en.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · English · 1920
![1920_b_p2b_en.png](screenshots/1920_b_p2b_en.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · 中文 · 1366
![1366_b_p2b_zh.png](screenshots/1366_b_p2b_zh.png)

### B 内海 · 跨夜待航 · 02 决定回看 · 状态 B（结果与对照） · 中文 · 1920
![1920_b_p2b_zh.png](screenshots/1920_b_p2b_zh.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · English · 1366
![1366_b_p3_en.png](screenshots/1366_b_p3_en.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · English · 1920
![1920_b_p3_en.png](screenshots/1920_b_p3_en.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · 中文 · 1366
![1366_b_p3_zh.png](screenshots/1366_b_p3_zh.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响（逐条查看） · 中文 · 1920
![1920_b_p3_zh.png](screenshots/1920_b_p3_zh.png)

### C 外海 · 提前完工 · 01 你的航程 · English · 1366
![1366_c_p1_en.png](screenshots/1366_c_p1_en.png)

### C 外海 · 提前完工 · 01 你的航程 · English · 1920
![1920_c_p1_en.png](screenshots/1920_c_p1_en.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 B（结果与对照） · English · 1366
![1366_c_p2b_en.png](screenshots/1366_c_p2b_en.png)

### C 外海 · 提前完工 · 02 决定回看 · 状态 B（结果与对照） · English · 1920
![1920_c_p2b_en.png](screenshots/1920_c_p2b_en.png)

### C 外海 · 提前完工 · 03 决定如何相互影响（逐条查看） · English · 1366
![1366_c_p3_en.png](screenshots/1366_c_p3_en.png)

### C 外海 · 提前完工 · 03 决定如何相互影响（逐条查看） · English · 1920
![1920_c_p3_en.png](screenshots/1920_c_p3_en.png)
