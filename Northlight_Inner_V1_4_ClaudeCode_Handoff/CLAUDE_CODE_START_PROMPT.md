# Claude Code — 实际开发指令（可直接复制）

请在当前 Northlight 项目真实代码仓库中实现 Sherrard Sound Inner Day 24–25，以本目录 V1.4 为唯一内海开发基准。本轮是实际代码开发和运行验证，不是生成另一套设计文件。

先读 README_START_HERE.md、IMPLEMENTATION_RULES.md、INNER_V1_4_RUNTIME_CONFIG.json、Integration Contract、scene_manifest.json、localization_bindings.json、task_windows.json、两份完整中英文剧本、双语目录、TASK_CREW_MATRIX_SOURCE.md、ASSET_MANIFEST.md、参考代码和 QA 报告。保留外海 V3.3 原文与既有机制；若外海尚未接入，先检查其真实实现状态，沿原 V3.3 规则独立接入或保留现有边界，不得把内海配置写进外海。V1.4 的参数是项目负责人要求完成前置工作时选定的可修改虚构默认值，不需要再向用户询问每个参数；这不是宣称团队已正式投票通过。

## 1. 真实仓库核查
记录 branch、SHA、git status；保留用户未提交的更改，不覆盖已有工作。检查当前 Campaign schema/validator、受控 mutation API、任务阶段、实际资格、时间系统、场景 router、localization、证据、摄影、Recovery、资源路径与现有测试。不要假定历史审计 SHA 等于当前 HEAD。优先复用实际架构，迁移应兼容既有存档；不能通过重置 Day23 修复状态。若旧存档缺少 Sam 实际检查 provenance，不补造 Day23 粉笔基线。

## 2. 设计权威和范围
- V1.4 IMPLEMENTATION_RULES + runtime config 覆盖原 V1.3 候选参数和旧版替代通道、固定光线截止、重复节水模型；合并契约管理其他规则，剧本管理场景与台词，JSON 仅本地化。使用 typed selectors，无 eval。共享 String ID 只能加载原 Outer 目录，未经核实不得改共享文字。
- 不另造实时排班系统，不复制两套 crew、Task Lifecycle、Evidence、Inventory、Recovery 引擎。必要运行背景抽象；关键航段真实占用 Captain/Claire，实际维修与作业条件验证；实际阶段完成才能签结。Day25 Mandatory 只是锁定人员，不保证完成。
- 默认 A_NORMAL 正常剧情；B/C 测试或显式预设情境选择，固定且存档。GULL-01、WATER-01、地方通告启用；COAST-01/DEC-05 默认关闭。外海未决配置不阻断内海开发。Day26 只交接确定性义务，不自行开发结局。

## 3. 实施
先通过现有测试，再按小步骤提交：
1. 绑定共享 state 与持久 inner 路线节点、clock、task board，复用原阶段，保护 Save/Load 与现有 route lock。
2. 实现 19 个 scene（禁用的 SS-D24-01 不展示），任务板冻结、条件候选及实际角色报告，按已完成的真实阶段和可用工作时段触发，不允许重复修复、未观察的证据或角色传送。Operational 结果依据具体 scope 保存，Recovery 依据真实 incident 执行。
3. 实现 Gull H0/E0/X0/W0，按 runtime config 固定事实、局部观察证据、实际时间推进、不可选动作、次日待航复核、摄影位置条件与延误预测。不要把预测到达当实际到达。复核和渲染无副作用。
4. 实现淡水动态 forecast、同时间库存、一次性清洗、0/1/2可行方案、暂不确认、确认、复核触发与实际 debit。预估不能直接扣库存，旧读数不重复扣；仍待航无已知 ETA 时缺项保留。后续清洗为真实未完成工作，不能每天再次节水。
5. 接入完整双语内容、共享 props 和照片墙；缺少正式美术时使用 ASSET_MANIFEST 的明确占位，勿用外海图片冒充内海。渲染不暴露开发注释、内部 Outcome、原始占位符。更新界面时保留用户现有美术风格。
6. Day26 payload 包含真实位置、计划、清洗、任务期限、逾期和确定性 D26 prep-window loss。不得在 D25 直接扣 60 分钟或扣 B。

## 4. 验收
运行仓库真实 unit/selector/integration tests；用当前可用浏览器或 headless harness 运行实际 E2E。重点：Day23 常见路径→D24 Marek H2、Sam 甲板、Claire 岸线、Captain 合法运营→D25 FREE；单/双到期；A直行/等待1/2/自愿跨夜；B恢复；C次日恢复/C持续；晚到不倒退；无摄影/相纸耗尽/重复读档；水两方案/单方案/无可行/缺数据/已洗/不可延期/复核；电台来源时序；Recovery 真正执行者与参与者；中英文切换、外海回归、D26 handoff。禁止仅检查字符串存在就宣称可玩。

若当前仓库确有具体冲突，优先保留已实现合法机制并按 V1.4 的行为契约映射；只有涉及用户已有数据损坏、核心规则重大不可逆冲突、不可执行构建才报告真正阻塞，不需要为本包已有的参数再提出设计问答。

## 5. 最终交付
真实代码变更、文件清单、branch/SHA、实际测试命令与结果、可玩路径、未实现项/原因、截图或录屏（如果环境支持）。明确区分参考测试、本地真实测试、E2E；不假称测试已跑。不要只交付 Markdown 计划。不要自行 push 到远端、覆盖用户修改或发布生产部署，除非另有明确授权。
