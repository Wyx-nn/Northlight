# 双语编辑交接（供 Gemini 修订）

- `northlight_editorial_handoff.md`：可直接在 GitHub 上阅读的表格
- `northlight_editorial_handoff.json`：同样内容，机器可读
- `export.js`：生成脚本（只读仓库内容；在仓库根目录运行 `node review/editorial-handoff/export.js <debrief strings.json> <输出目录>`）

范围：1,323 条玩家可见文字，中英文齐全。
- Sherrard Sound 内海 V1.4：615 条（对白、选项、提示、记录、场景/热点标签）。`status` 标出哪些来自批准的字符串表或配置（catalogue），哪些是暂定文字（provisional，主要修订对象）
- Outer Pelagic 外海 V3.3：391 条
- Day 25 复盘：317 条（V0.1 草稿；远端没有 V1.1 版本）

每条保留：稳定 ID、字符串表 ID（`src`）、显示条件、占位符（`{{…}}` / `{…}`）、说话人、来源。修订时中英文一起改；不要改 ID、条件和占位符。生成时的内容来自 `test/inner-v14-integration`。
