# Day 25 复盘原型 V0（The Wake of Your Decisions）

可交互原型：https://claude.ai/artifact/KXvyaoD3zb1pX2no2eaxf8 （私有链接，需要在页面的 Share 菜单里分享给他人）

## 本地打开
```sh
cd review/debrief-mockup-v0/site
python3 -m http.server 8000   # 然后打开 http://127.0.0.1:8000/index.html
```
直接打开某一屏：`#<a|b|c>-<entry|p1|p2|p3|p4|close>-<en|zh>`，例如 `#b-p2-zh`。

## 文件
- `site/index.html`：页面（展示与逻辑，不含文案）
- `site/data/strings.json`：V0.1 双语文案草稿（原样，317 个 DB.* ID）
- `site/data/fixtures.json`：三条示例航程（原样）
- `site/data/records.json`：复用的游戏记录原文（注明来源）
- `qa.py`：截图与自动检查脚本（108 个视图：3 条航程 × 中英文 × 6 屏 × 3 种分辨率，0 个问题）

## 截图（1440×900，另有 1366 和 1920 各两张）

### A 外海 · 调整计划 · 01 你的航程 · English · 1366
![1366_a_p1_en.png](screenshots/1366_a_p1_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响 · English · 1366
![1366_a_p3_en.png](screenshots/1366_a_p3_en.png)

### A 外海 · 调整计划 · 收尾 · English · 1440
![1440_a_close_en.png](screenshots/1440_a_close_en.png)

### A 外海 · 调整计划 · 收尾 · 中文 · 1440
![1440_a_close_zh.png](screenshots/1440_a_close_zh.png)

### A 外海 · 调整计划 · 入口 · English · 1440
![1440_a_entry_en.png](screenshots/1440_a_entry_en.png)

### A 外海 · 调整计划 · 入口 · 中文 · 1440
![1440_a_entry_zh.png](screenshots/1440_a_entry_zh.png)

### A 外海 · 调整计划 · 01 你的航程 · English · 1440
![1440_a_p1_en.png](screenshots/1440_a_p1_en.png)

### A 外海 · 调整计划 · 01 你的航程 · 中文 · 1440
![1440_a_p1_zh.png](screenshots/1440_a_p1_zh.png)

### A 外海 · 调整计划 · 02 值得重看的决定 · English · 1440
![1440_a_p2_en.png](screenshots/1440_a_p2_en.png)

### A 外海 · 调整计划 · 02 值得重看的决定 · English · 1440 · 展开对比后
![1440_a_p2_en_reveal.png](screenshots/1440_a_p2_en_reveal.png)

### A 外海 · 调整计划 · 02 值得重看的决定 · 中文 · 1440
![1440_a_p2_zh.png](screenshots/1440_a_p2_zh.png)

### A 外海 · 调整计划 · 02 值得重看的决定 · 中文 · 1440 · 展开对比后
![1440_a_p2_zh_reveal.png](screenshots/1440_a_p2_zh_reveal.png)

### A 外海 · 调整计划 · 03 决定如何相互影响 · English · 1440
![1440_a_p3_en.png](screenshots/1440_a_p3_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响 · 中文 · 1440
![1440_a_p3_zh.png](screenshots/1440_a_p3_zh.png)

### A 外海 · 调整计划 · 04 跳出船外 · English · 1440
![1440_a_p4_en.png](screenshots/1440_a_p4_en.png)

### A 外海 · 调整计划 · 04 跳出船外 · 中文 · 1440
![1440_a_p4_zh.png](screenshots/1440_a_p4_zh.png)

### B 内海 · 跨夜待航 · 01 你的航程 · English · 1440
![1440_b_p1_en.png](screenshots/1440_b_p1_en.png)

### B 内海 · 跨夜待航 · 01 你的航程 · 中文 · 1440
![1440_b_p1_zh.png](screenshots/1440_b_p1_zh.png)

### B 内海 · 跨夜待航 · 02 值得重看的决定 · English · 1440
![1440_b_p2_en.png](screenshots/1440_b_p2_en.png)

### B 内海 · 跨夜待航 · 02 值得重看的决定 · English · 1440 · 展开对比后
![1440_b_p2_en_reveal.png](screenshots/1440_b_p2_en_reveal.png)

### B 内海 · 跨夜待航 · 02 值得重看的决定 · 中文 · 1440
![1440_b_p2_zh.png](screenshots/1440_b_p2_zh.png)

### B 内海 · 跨夜待航 · 02 值得重看的决定 · 中文 · 1440 · 展开对比后
![1440_b_p2_zh_reveal.png](screenshots/1440_b_p2_zh_reveal.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响 · English · 1440
![1440_b_p3_en.png](screenshots/1440_b_p3_en.png)

### B 内海 · 跨夜待航 · 03 决定如何相互影响 · 中文 · 1440
![1440_b_p3_zh.png](screenshots/1440_b_p3_zh.png)

### B 内海 · 跨夜待航 · 04 跳出船外 · English · 1440
![1440_b_p4_en.png](screenshots/1440_b_p4_en.png)

### B 内海 · 跨夜待航 · 04 跳出船外 · 中文 · 1440
![1440_b_p4_zh.png](screenshots/1440_b_p4_zh.png)

### C 外海 · 提前完成维修 · 01 你的航程 · English · 1440
![1440_c_p1_en.png](screenshots/1440_c_p1_en.png)

### C 外海 · 提前完成维修 · 02 值得重看的决定 · English · 1440
![1440_c_p2_en.png](screenshots/1440_c_p2_en.png)

### C 外海 · 提前完成维修 · 02 值得重看的决定 · English · 1440 · 展开对比后
![1440_c_p2_en_reveal.png](screenshots/1440_c_p2_en_reveal.png)

### C 外海 · 提前完成维修 · 03 决定如何相互影响 · English · 1440
![1440_c_p3_en.png](screenshots/1440_c_p3_en.png)

### C 外海 · 提前完成维修 · 04 跳出船外 · English · 1440
![1440_c_p4_en.png](screenshots/1440_c_p4_en.png)

### A 外海 · 调整计划 · 01 你的航程 · English · 1920
![1920_a_p1_en.png](screenshots/1920_a_p1_en.png)

### A 外海 · 调整计划 · 03 决定如何相互影响 · English · 1920
![1920_a_p3_en.png](screenshots/1920_a_p3_en.png)

