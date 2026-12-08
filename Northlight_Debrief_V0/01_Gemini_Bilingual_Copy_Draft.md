# Northlight · The Wake of Your Decisions / 决策留下的航迹
## Gemini 中英文文案审校稿 V0.1
状态：设计初稿，所有 DB.* 均为新增文案 ID，不覆盖游戏原有字符串。

## 给 Gemini 的编辑要求
请同时润色英文与简体中文，优先自然、精确、克制。目标读者是商科学生，不是航海专家。英文避免课堂讲义式术语堆积，中文不是逐字翻译。保留 ID、{{placeholder}}、条件、事实边界、来源、问题的开放性；不要新增数字、事故、评分、因果关系或角色台词。反馈不评价玩家能力，不把等待或不改派自动当错。保持 Hold 2 / 2号货舱、Sea-chest / 海底门、Marek、Claire、Sam、Northlight、Gull Cut、Cape Wren 术语一致。所有示例是虚构游戏中的假设航程，不是实际玩家记录。请返回完整 JSON（同结构）及一份实质性语义修改清单；只改 en/zh，不改 when/cases/source/ID。需要调整规则时另列建议，不直接改。

## 全局页面与控件
### `DB.UI.title`
**EN**: The Wake of Your Decisions
**中文**: 决策留下的航迹
条件（不显示）: Always

### `DB.UI.subtitle`
**EN**: Day 25 · Captain’s reflection
**中文**: 第25天 · 船长复盘
条件（不显示）: Always

### `DB.UI.intro`
**EN**: Look back at what shaped your voyage. Think ahead to what you might do differently.
**中文**: 回顾哪些决定影响了这段航程，思考下一次你会怎样做。
条件（不显示）: Always

### `DB.UI.scope`
**EN**: Your voyage is still underway. This review covers the decisions made so far.
**中文**: 航程尚未结束。本次复盘只回顾截至目前的决定。
条件（不显示）: Always

### `DB.UI.entry`
**EN**: Reflect on your voyage
**中文**: 回顾这段航程
条件（不显示）: Always

### `DB.UI.later`
**EN**: Not now
**中文**: 稍后再说
条件（不显示）: Always

### `DB.UI.start`
**EN**: Begin reflection
**中文**: 开始复盘
条件（不显示）: Always

### `DB.UI.p1`
**EN**: Your voyage
**中文**: 你的航程
条件（不显示）: Always

### `DB.UI.p2`
**EN**: A decision worth revisiting
**中文**: 值得重看的决定
条件（不显示）: Always

### `DB.UI.p3`
**EN**: How decisions connect
**中文**: 决定如何相互影响
条件（不显示）: Always

### `DB.UI.p4`
**EN**: Beyond the ship
**中文**: 走出航海情境
条件（不显示）: Always

### `DB.UI.p1_intro`
**EN**: Look at the moments that shaped your next choices.
**中文**: 看看哪些时刻改变了你后来的选择。
条件（不显示）: Always

### `DB.UI.p2_intro`
**EN**: Return to the moment before you made this decision.
**中文**: 回到你作出这个决定之前。
条件（不显示）: Always

### `DB.UI.p3_intro`
**EN**: Follow what changed, what remained open, and what became possible next.
**中文**: 追踪哪些事情发生了变化、哪些仍未解决，以及后来有哪些新的可能。
条件（不显示）: Always

### `DB.UI.p4_intro`
**EN**: Try applying the same way of thinking to a different situation.
**中文**: 试着将相同的思考方式应用到另一种情境中。
条件（不显示）: Always

### `DB.UI.day`
**EN**: Day {{day}}
**中文**: 第{{day}}天
条件（不显示）: Always

### `DB.UI.time`
**EN**: {{time}} ST
**中文**: 船时 {{time}}
条件（不显示）: Always

### `DB.UI.page`
**EN**: {{page}} of 4
**中文**: 第 {{page}} / 4 页
条件（不显示）: Always

### `DB.UI.route_outer`
**EN**: Outer Pelagic
**中文**: 外海航线
条件（不显示）: Always

### `DB.UI.route_inner`
**EN**: Sherrard Sound
**中文**: Sherrard Sound 内海航线
条件（不显示）: Always

### `DB.UI.then`
**EN**: What you knew then
**中文**: 当时掌握的信息
条件（不显示）: Always

### `DB.UI.later_known`
**EN**: What you learned later
**中文**: 后来获得的信息
条件（不显示）: Always

### `DB.UI.actual`
**EN**: Your actual decision
**中文**: 你的实际决定
条件（不显示）: Always

### `DB.UI.actual_result`
**EN**: What happened next
**中文**: 接下来发生了什么
条件（不显示）: Always

### `DB.UI.alternative`
**EN**: Modelled alternative
**中文**: 模型中的备选路径
条件（不显示）: Always

### `DB.UI.alternative_note`
**EN**: This describes the immediate work outcomes in the game, not a prediction of how the voyage would end.
**中文**: 这只说明游戏规则下的直接工作结果，并不预测最终航程结局。
条件（不显示）: Always

### `DB.UI.remaining`
**EN**: What remained open
**中文**: 仍待解决的事项
条件（不显示）: Always

### `DB.UI.available`
**EN**: Available to you
**中文**: 当时可获得
条件（不显示）: Always

### `DB.UI.opened`
**EN**: Opened by you
**中文**: 你主动查阅过
条件（不显示）: Always

### `DB.UI.not_opened`
**EN**: Not opened by you
**中文**: 你未主动打开
条件（不显示）: Always

### `DB.UI.delivered`
**EN**: Reported to you
**中文**: 已向你报告
条件（不显示）: Always

### `DB.UI.unknown`
**EN**: Not established by the available record
**中文**: 现有记录无法确认
条件（不显示）: Always

### `DB.UI.details`
**EN**: View the record
**中文**: 查看记录
条件（不显示）: Always

### `DB.UI.hide_details`
**EN**: Close the record
**中文**: 收起记录
条件（不显示）: Always

### `DB.UI.more`
**EN**: More context
**中文**: 更多背景
条件（不显示）: Always

### `DB.UI.less`
**EN**: Less context
**中文**: 收起背景
条件（不显示）: Always

### `DB.UI.compare`
**EN**: Examine the trade-off
**中文**: 看看取舍
条件（不显示）: Always

### `DB.UI.show_insight`
**EN**: See the connection
**中文**: 查看其中的联系
条件（不显示）: Always

### `DB.UI.hide_insight`
**EN**: Hide explanation
**中文**: 收起说明
条件（不显示）: Always

### `DB.UI.why`
**EN**: What mattered most to you at the time?
**中文**: 当时你最看重什么？
条件（不显示）: Always

### `DB.UI.other`
**EN**: Another reason
**中文**: 其他原因
条件（不显示）: Always

### `DB.UI.unsure`
**EN**: I’m not sure / I don’t remember
**中文**: 不确定 / 记不清了
条件（不显示）: Always

### `DB.UI.reason_placeholder`
**EN**: Add a thought, if you like…
**中文**: 如果愿意，可以补充自己的想法……
条件（不显示）: Always

### `DB.UI.skip`
**EN**: Skip this question
**中文**: 跳过此题
条件（不显示）: Always

### `DB.UI.back`
**EN**: Back
**中文**: 返回
条件（不显示）: Always

### `DB.UI.next`
**EN**: Continue
**中文**: 继续
条件（不显示）: Always

### `DB.UI.exit`
**EN**: Return to voyage review
**中文**: 返回航程回顾
条件（不显示）: Always

### `DB.UI.optional`
**EN**: Optional reflection
**中文**: 可选反思
条件（不显示）: Always

### `DB.UI.source`
**EN**: Source: {{source}}
**中文**: 来源：{{source}}
条件（不显示）: Always

### `DB.UI.no_counterfactual`
**EN**: This record does not establish what would have happened under a different choice.
**中文**: 现有记录不足以确定另一种选择会带来什么结果。
条件（不显示）: Always

### `DB.UI.no_case`
**EN**: There is not enough recorded information to reconstruct this decision reliably. Let’s reflect on the decisions we can establish.
**中文**: 现有记录不足以可靠重现这个决定。我们来回顾能够确认的其他经历。
条件（不显示）: Always

### `DB.UI.no_link`
**EN**: Not enough recorded evidence to establish a causal link.
**中文**: 现有记录不足以确认因果联系。
条件（不显示）: Always

### `DB.UI.no_records`
**EN**: No additional records available.
**中文**: 没有其他可供查阅的记录。
条件（不显示）: Always

### `DB.UI.no_grade`
**EN**: This is a reflection, not a test. There is no score.
**中文**: 这是一次反思，不是考试，不设分数。
条件（不显示）: Always

### `DB.UI.legend_evidence`
**EN**: Information
**中文**: 信息
条件（不显示）: Always

### `DB.UI.legend_decision`
**EN**: Decision
**中文**: 决定
条件（不显示）: Always

### `DB.UI.legend_work`
**EN**: Work outcome
**中文**: 工作结果
条件（不显示）: Always

### `DB.UI.legend_constraint`
**EN**: Constraint / open obligation
**中文**: 约束 / 待履行事项
条件（不显示）: Always

### `DB.UI.legend_forecast`
**EN**: Projection
**中文**: 预测
条件（不显示）: Always

### `DB.UI.map_prompt`
**EN**: Which connection was hardest to anticipate?
**中文**: 哪一层联系最难提前想到？
条件（不显示）: Always

### `DB.UI.map_prompt_alt`
**EN**: What did this earlier decision make possible later?
**中文**: 这个较早的决定为后来创造了什么可能？
条件（不显示）: Always

### `DB.UI.reflect_prompt`
**EN**: What would you investigate, prioritize or reconsider?
**中文**: 你会调查什么、优先处理什么，或者重新考虑什么？
条件（不显示）: Always

### `DB.UI.reflect_placeholder`
**EN**: Write a few thoughts…
**中文**: 写下几句想法……
条件（不显示）: Always

### `DB.UI.principles`
**EN**: What would you carry forward?
**中文**: 哪些做法值得带到下一次决策中？
条件（不显示）: Always

### `DB.UI.principle_intro`
**EN**: Choose any that are useful to you.
**中文**: 选择对你有用的做法即可。
条件（不显示）: Always

### `DB.UI.principle1`
**EN**: Establish reference points before conditions change.
**中文**: 在条件变化之前建立可比较的参照。
条件（不显示）: Always

### `DB.UI.principle2`
**EN**: Distinguish observations, estimates and unknowns.
**中文**: 区分实际观测、估计和未知信息。
条件（不显示）: Always

### `DB.UI.principle3`
**EN**: Ask what each decision leaves unresolved.
**中文**: 想清楚每个决定留下了什么问题。
条件（不显示）: Always

### `DB.UI.principle4`
**EN**: Reassess when new evidence or assumptions materially change.
**中文**: 当出现重要新证据或关键假设变化时，重新评估计划。
条件（不显示）: Always

### `DB.UI.principle5`
**EN**: Consider future work and commitments before allocating resources.
**中文**: 配置资源时，考虑未来工作与已经作出的承诺。
条件（不显示）: Always

### `DB.UI.copy`
**EN**: Copy my reflection
**中文**: 复制我的反思
条件（不显示）: Always

### `DB.UI.copied`
**EN**: Reflection copied
**中文**: 已复制反思
条件（不显示）: Always

### `DB.UI.copy_fail`
**EN**: Could not copy. You can select and copy the text yourself.
**中文**: 未能复制，你可以选中文字手动复制。
条件（不显示）: Always

### `DB.UI.finish`
**EN**: Finish reflection
**中文**: 结束复盘
条件（不显示）: Always

### `DB.UI.finish_title`
**EN**: The wake continues
**中文**: 航迹仍在延伸
条件（不显示）: Always

### `DB.UI.finish_body`
**EN**: The decisions you made have shaped the next part of the voyage. The rest is still ahead.
**中文**: 你已经作出的决定影响了接下来的航程，而未来仍有待探索。
条件（不显示）: Always

### `DB.UI.finish_note`
**EN**: End of the playable prototype · The voyage continues on Day 26.
**中文**: 试玩原型到此结束 · 航程将在第26天继续。
条件（不显示）: Always

### `DB.UI.photo_title`
**EN**: A few moments from your voyage
**中文**: 航程中的几个瞬间
条件（不显示）: Always

### `DB.UI.photo_empty`
**EN**: No photographs were taken on this voyage.
**中文**: 这段航程中没有拍摄照片。
条件（不显示）: Always

### `DB.UI.demo_label`
**EN**: Illustrative voyage · mockup only
**中文**: 示例航程 · 仅供设计演示
条件（不显示）: Always

### `DB.UI.demo_outer`
**EN**: Outer · revised plan
**中文**: 外海 · 调整计划
条件（不显示）: Always

### `DB.UI.demo_inner`
**EN**: Inner · overnight holding
**中文**: 内海 · 跨夜待航
条件（不显示）: Always

### `DB.UI.demo_prevent`
**EN**: Outer · early maintenance
**中文**: 外海 · 提前完成维修
条件（不显示）: Always

### `DB.UI.demo_config`
**EN**: Illustrative author-configured scenario; not a final voyage result.
**中文**: 作者配置的示例情境，不代表最终航程结果。
条件（不显示）: Always

### `DB.UI.forecast_note`
**EN**: Projected reserve, not water measured on arrival.
**中文**: 这是预计余量，不是抵达时的实测存量。
条件（不显示）: Always

### `DB.UI.optional_source`
**EN**: If you want, revisit the original record.
**中文**: 如果愿意，可以回看原始记录。
条件（不显示）: Always

### `DB.UI.transfer_specialist_title`
**EN**: Two days before a product launch
**中文**: 产品发布前两天
条件（不显示）: Always

### `DB.UI.transfer_specialist_body`
**EN**: Your only technical specialist is working on an integration problem. A new quality-control report suggests a possible safety defect elsewhere. The evidence is incomplete; delaying either task has consequences.
**中文**: 唯一的技术专家正在处理系统集成问题。新的质检报告提示另一处可能存在安全缺陷。证据还不完整，推迟任何一项工作都可能带来后果。
条件（不显示）: Always

### `DB.UI.transfer_wait_title`
**EN**: A delivery schedule changes
**中文**: 交付计划发生变化
条件（不显示）: Always

### `DB.UI.transfer_wait_body`
**EN**: A supplier cannot confirm a critical delivery today. Waiting for confirmation takes time, and a shared resource may run short if the schedule slips. A nonessential preparation task could be deferred, but would still need to be completed later.
**中文**: 供应商今天无法确认一项关键交付。等待确认需要时间，进度推迟可能使共享资源不足。一项非必要准备工作可以延期，但日后仍需完成。
条件（不显示）: Always

### `DB.UI.transfer_info_title`
**EN**: Two reports, one decision
**中文**: 两份报告，一个决定
条件（不显示）: Always

### `DB.UI.transfer_info_body`
**EN**: A project team receives an older status report and a newer update from another department. They may refer to the same work, but their labels differ. You must decide what is safe to rely on before committing resources.
**中文**: 项目团队收到一份较早的状态报告和另一部门的新更新。它们可能指向同一项工作，但名称不同。在投入资源之前，你需要确定哪些信息可以作为可靠依据。
条件（不显示）: Always

### `DB.UI.transfer_prompt_specialist`
**EN**: What evidence would make you interrupt the specialist’s current work? What would you leave unresolved?
**中文**: 什么证据会让你决定中断专家当前的工作？这会留下哪些未解决的事项？
条件（不显示）: Always

### `DB.UI.transfer_prompt_wait`
**EN**: What would make you wait, proceed, or revise the resource plan? What new information would trigger another review?
**中文**: 什么情况会让你等待、继续推进或调整资源计划？什么新信息会促使你再次复核？
条件（不显示）: Always

### `DB.UI.transfer_prompt_info`
**EN**: How would you reconcile the two sources, and what would you avoid promising until the uncertainty is resolved?
**中文**: 你会怎样核对这两份信息？在消除不确定性之前，你会避免作出什么承诺？
条件（不显示）: Always

### `DB.UI.node_reference`
**EN**: Reference established
**中文**: 建立参照
条件（不显示）: Always

### `DB.UI.node_open`
**EN**: Unresolved support
**中文**: 支架未加固
条件（不显示）: Always

### `DB.UI.node_observation`
**EN**: New observation
**中文**: 新观察
条件（不显示）: Always

### `DB.UI.node_reassess`
**EN**: Noon reassessment
**中文**: 午间重新评估
条件（不显示）: Always

### `DB.UI.node_secured`
**EN**: Hold 2 secured
**中文**: 货舱加固完成
条件（不显示）: Always

### `DB.UI.node_cooling`
**EN**: Cooling check open
**中文**: 冷却检查待完成
条件（不显示）: Always

### `DB.UI.node_lock`
**EN**: Mandatory work
**中文**: 强制派工
条件（不显示）: Always

### `DB.UI.node_holding`
**EN**: Overnight holding
**中文**: 跨夜待航
条件（不显示）: Always

### `DB.UI.node_recheck`
**EN**: Updated passage conditions
**中文**: 通航条件更新
条件（不显示）: Always

### `DB.UI.node_transit`
**EN**: Actual transit
**中文**: 实际通航
条件（不显示）: Always

### `DB.UI.node_forecast`
**EN**: Longer passage forecast
**中文**: 航程预测延长
条件（不显示）: Always

### `DB.UI.node_normal`
**EN**: Normal projection
**中文**: 常规方案预计储备
条件（不显示）: Always

### `DB.UI.node_wider`
**EN**: Wider-margin projection
**中文**: 更大余量方案预计储备
条件（不显示）: Always

### `DB.UI.node_clean`
**EN**: Cleaning remains pending
**中文**: 清洗待完成
条件（不显示）: Always

### `DB.UI.node_early`
**EN**: Early maintenance completion
**中文**: 提前完成维修
条件（不显示）: Always

### `DB.UI.node_free`
**EN**: Free morning assignment
**中文**: 上午自由派工
条件（不显示）: Always

### `DB.UI.node_choice`
**EN**: Future options retained
**中文**: 保留未来行动选择
条件（不显示）: Always

### `DB.UI.value_none`
**EN**: Not available
**中文**: 不可用
条件（不显示）: Always

### `DB.UI.value_unknown`
**EN**: Unknown
**中文**: 未知
条件（不显示）: Always

### `DB.UI.value_pending`
**EN**: Pending
**中文**: 待完成
条件（不显示）: Always

### `DB.UI.value_confirmed`
**EN**: Confirmed
**中文**: 已确认
条件（不显示）: Always

### `DB.UI.value_closed`
**EN**: Completed
**中文**: 已完成
条件（不显示）: Always

### `DB.UI.actual_not_choice`
**EN**: Required by the conditions at that time
**中文**: 当时条件要求如此
条件（不显示）: Always

### `DB.UI.actual_choice`
**EN**: You chose this option
**中文**: 你选择了这一方案
条件（不显示）: Always

### `DB.UI.show_model`
**EN**: Show the modelled alternative
**中文**: 查看模型中的备选方案
条件（不显示）: Always

### `DB.UI.review_journal`
**EN**: Review Journal
**中文**: 查看船长手记
条件（不显示）: Always

### `DB.UI.forecast_hours`
**EN**: Remaining passage forecast: {{duration}}
**中文**: 剩余航程预测：{{duration}}
条件（不显示）: Always

### `DB.UI.water_measured`
**EN**: Measured usable reserve: {{litres}} L at {{time}}
**中文**: {{time}} 实测可用储量：{{litres}} 升
条件（不显示）: Always

### `DB.UI.water_use`
**EN**: Expected use: {{litres}} L/day
**中文**: 预计日用量：{{litres}} 升/日
条件（不显示）: Always

### `DB.UI.cleaning_use`
**EN**: Eligible cleaning batch: {{litres}} L
**中文**: 符合延期条件的清洗批次：{{litres}} 升
条件（不显示）: Always

### `DB.UI.case_context`
**EN**: Context
**中文**: 当时情境
条件（不显示）: Always

### `DB.UI.actual_vs_model`
**EN**: Actual result / modelled alternative
**中文**: 实际结果 / 模型中的备选路径
条件（不显示）: Always

### `DB.UI.transfer_saved`
**EN**: Your reflection is for you to keep.
**中文**: 这份反思由你自行保留。
条件（不显示）: Always

## S01 · One specialist, competing needs
适用：shared | Actual decision with competing eligible tasks for same crew; do not infer unavailable options.
来源：D23 assignment/revision records; actual candidate eligibility and results | 迁移情境：specialist

### `DB.S01.title`
**EN**: One specialist, competing needs
**中文**: 一位专家，多项需求
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.context`
**EN**: At this point, more than one task needed the same specialist. Sending that person to one job could leave another job open.
**中文**: 此时不止一项工作需要同一位专业船员。把他派去其中一项，可能意味着另一项仍未解决。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.question`
**EN**: What made one task more important to you at that moment?
**中文**: 当时是什么让你认为某一项工作更重要？
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.insight`
**EN**: Prioritizing a task does not eliminate the other need. A useful plan also accounts for the work that remains.
**中文**: 确定一项工作的优先级，并不会消除另一项需求。计划还要考虑未完成的工作。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.link`
**EN**: Limited specialist capacity → chosen work → remaining exposure.
**中文**: 有限的专业人力 → 已选择的工作 → 剩余风险。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.reason1`
**EN**: The possible severity of the problem.
**中文**: 问题可能造成的严重后果。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.reason2`
**EN**: The urgency or remaining time.
**中文**: 紧迫程度或剩余时间。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.reason3`
**EN**: The specialist’s ability to finish the work.
**中文**: 专家完成该项工作的能力。
条件（不显示）: Actual decision with competing eligible tasks for same crew; do not infer unavailable options.

### `DB.S01.actual`
**EN**: You assigned {{actor}} to {{task}}.
**中文**: 你将 {{actor}} 派去执行 {{task}}。
条件（不显示）: Confirmed assignment

### `DB.S01.remaining`
**EN**: {{task}} remained unfinished at {{time}}.
**中文**: 截至 {{time}}，{{task}} 仍未完成。
条件（不显示）: Actual remaining stage, not inferred from assignment

## S02 · Work now, or learn more?
适用：shared | Actual board offered both information and execution work with meaningful crew competition.
来源：Day 23 weather/radio/H2; later day dispatch and evidence acquisition | 迁移情境：info

### `DB.S02.title`
**EN**: Work now, or learn more?
**中文**: 先做工作，还是先了解更多？
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.context`
**EN**: Collecting information and carrying out work can compete for the same people and time.
**中文**: 收集信息和执行工作可能需要争用相同的人力和时间。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.question`
**EN**: What information was worth spending a crew member’s time on?
**中文**: 哪些信息值得投入一位船员的时间去获取？
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.insight`
**EN**: Information has value when it can improve a decision. Its cost is the work or time you give up to obtain it.
**中文**: 信息的价值在于能否改善决策；获取信息也有成本，可能需要让出其他工作或时间。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.link`
**EN**: Assignment → information obtained or deferred work → later decision context.
**中文**: 派工 → 获得信息或工作延后 → 后续决策情境。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.reason1`
**EN**: Information that could change a later decision.
**中文**: 可能改变后续决定的信息。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.reason2`
**EN**: Information that could confirm whether work was needed.
**中文**: 能帮助确认工作是否必要的信息。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

### `DB.S02.reason3`
**EN**: I prioritized completing work instead.
**中文**: 我更优先考虑完成工作。
条件（不显示）: Actual board offered both information and execution work with meaningful crew competition.

## S03 · Unfinished work carries forward
适用：shared | Actual Core unfinished at day transition; later carried obligation demonstrable.
来源：Core stage completion and day entry snapshots | 迁移情境：specialist

### `DB.S03.title`
**EN**: Unfinished work carries forward
**中文**: 未完成的工作会延续
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.context`
**EN**: The end of a shift does not remove an unfinished task from the voyage.
**中文**: 一天的工作结束，并不意味着未完成的任务从航程中消失。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.question`
**EN**: When you chose the earlier plan, how much did you consider tomorrow’s work?
**中文**: 作出之前的安排时，你在多大程度上考虑了第二天的工作？
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.insight`
**EN**: A delayed task is not automatically a bad decision, but it is still a future claim on time and resources.
**中文**: 延期不一定是错误决定，但这项工作仍会占用未来的时间与资源。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.link`
**EN**: Unfinished stage → inherited obligation → later resource demand.
**中文**: 未完成阶段 → 跨日义务 → 后续资源需求。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.reason1`
**EN**: I expected the task to carry forward.
**中文**: 我预料到了任务会延续。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.reason2`
**EN**: I expected to have enough capacity tomorrow.
**中文**: 我预计第二天有足够人力。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.reason3`
**EN**: I was mainly thinking about today.
**中文**: 我当时主要考虑当天。
条件（不显示）: Actual Core unfinished at day transition; later carried obligation demonstrable.

### `DB.S03.remaining`
**EN**: {{task}} carried into Day {{day}} with {{stage}} still open.
**中文**: {{task}} 延续到第{{day}}天，{{stage}} 仍未完成。
条件（不显示）: Actual transition record

## S04 · When earlier choices narrow the board
适用：shared | Actual Day25 mandatory single or dual lock, not simply an overdue label.
来源：Day25 lock snapshot and actual chosen assignment | 迁移情境：specialist

### `DB.S04.title`
**EN**: When earlier choices narrow the board
**中文**: 过去的选择怎样限制今天
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.context`
**EN**: The maintenance deadline has arrived. The unfinished technical work now restricts Marek’s assignment.
**中文**: 维修期限已到，尚未完成的技术工作限制了 Marek 今天的派工。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.question`
**EN**: What earlier decision or constraint most shaped this situation?
**中文**: 此前哪个决定或约束最影响了现在的局面？
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.insight`
**EN**: Earlier decisions can change the set of available future actions. This is different from simply receiving a penalty.
**中文**: 先前的决定可能改变未来可以采取的行动范围。这与单纯受到惩罚不同。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.link`
**EN**: Earlier work history → actual open Core(s) → mandatory assignment.
**中文**: 既往工作记录 → 实际未完成核心任务 → 强制派工。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.reason1`
**EN**: The need to finish another task first.
**中文**: 需要先完成另一项工作。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.reason2`
**EN**: A change in the available work conditions.
**中文**: 工作条件发生了变化。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.reason3`
**EN**: A previous choice to leave work until later.
**中文**: 之前选择把工作留到以后。
条件（不显示）: Actual Day25 mandatory single or dual lock, not simply an overdue label.

### `DB.S04.single`
**EN**: Marek was required to take {{task}}.
**中文**: Marek 必须负责 {{task}}。
条件（不显示）: LOCKED_SINGLE

### `DB.S04.dual`
**EN**: You had to choose which of the two unfinished technical tasks Marek would take.
**中文**: 两项技术任务仍未完成，你必须选择让 Marek 负责哪一项。
条件（不显示）: LOCKED_DUAL_CHOOSE

## S05 · The value of finishing early
适用：shared | Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.
来源：Day23/24 stage history; Day25 FREE | 迁移情境：specialist

### `DB.S05.title`
**EN**: The value of finishing early
**中文**: 提前完成的价值
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.context`
**EN**: The inherited technical work was signed off before Day 25. Marek’s morning assignment was not locked to overdue maintenance.
**中文**: 继承的技术工作在第25天之前已经签结。Marek 当天上午不必被锁定在逾期维修上。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.question`
**EN**: What did completing the maintenance earlier make possible later?
**中文**: 提前完成维修，为后来的安排创造了什么可能？
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.insight`
**EN**: The benefit of early action may be a wider set of future choices, even when nothing dramatic happens.
**中文**: 提前行动的价值可能是保留更多未来选择，即使没有发生戏剧性的事件。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.link`
**EN**: Early completion → no inherited technical lock → freedom of assignment.
**中文**: 提前完成 → 不受继承维修锁定 → 保留派工自由。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.reason1`
**EN**: More freedom to allocate the specialist.
**中文**: 更灵活地安排专业人员。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.reason2`
**EN**: More capacity for another actual task.
**中文**: 为其他实际任务保留更多人力。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

### `DB.S05.reason3`
**EN**: Less unfinished work to monitor.
**中文**: 减少需要跟进的未完成工作。
条件（不显示）: Both inherited technical Cores actually resolved before Day25, FREE lock; no attribution to unsupported prevention.

## O01 · A mark that made change visible
适用：outer | Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.
来源：EV_D23_H2_CRATE_REFERENCE + EV_D24_SAM_CARGO_NOTE or EV_D25_H2_DELAYED_OBSERVATION | 迁移情境：info

### `DB.O01.title`
**EN**: A mark that made change visible
**中文**: 让变化可见的一道标记
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.context`
**EN**: Sam recorded the earlier position of crate H2-01. A later observation could be compared with that reference.
**中文**: Sam 记录了 H2-01 货箱先前的位置。后续观察可以与这一参照进行比较。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.question`
**EN**: What made the later observation useful?
**中文**: 为什么后来的观察具有价值？
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.insight`
**EN**: A baseline makes a change interpretable. It does not, by itself, explain the cause or establish damage.
**中文**: 基线让变化变得可解释，但它本身并不能说明原因或证实货损。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.link`
**EN**: Authenticated reference + later observation → evidence of change.
**中文**: 真实参照 + 后续观测 → 变化证据。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.reason1`
**EN**: It could be compared with an earlier reference.
**中文**: 它可以与先前的参照进行比较。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.reason2`
**EN**: It identified a change in position, not the internal condition.
**中文**: 它识别出位置变化，但不能确认内部状况。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

### `DB.O01.reason3`
**EN**: It gave me a reason to investigate further.
**中文**: 它为进一步调查提供了理由。
条件（不显示）: Authentic Day23 Sam chalk reference AND later actual report or discovery uses reference.

## O02 · Would you change the plan?
适用：outer | Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.
来源：EV_D24_SAM_CARGO_NOTE; day24 noon transaction; stage settlement | 迁移情境：specialist

### `DB.O02.title`
**EN**: Would you change the plan?
**中文**: 你会改变原计划吗？
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.context`
**EN**: Sam reported a small change in the crate’s position relative to the chalk reference. The support was not yet tool-secured; the instrument interiors were still unknown. Marek was working on the sea-chest.
**中文**: Sam 报告货箱位置较粉笔参照略有变化。支架尚未完成工具加固，仪器内部状况仍不清楚。Marek 正在维修海底门。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.question`
**EN**: What mattered most when you decided whether to redirect Marek?
**中文**: 决定是否改派 Marek 时，你最看重什么？
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.insight`
**EN**: Changing a plan can reduce one exposure while leaving another unresolved. Keeping a plan can also be reasonable; the question is whether the available evidence justifies the trade-off.
**中文**: 调整计划可能减少一种风险，却留下另一项问题。维持原计划也可能合理，关键在于已有证据是否足以支持这一取舍。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.link`
**EN**: Reported change → reassessment → task-stage outcomes → later mandatory work if applicable.
**中文**: 已报告的变化 → 重新评估 → 工作阶段结果 → 适用时的后续强制派工。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.reason1`
**EN**: The new observation changed my assessment of cargo risk.
**中文**: 新观察改变了我对货物风险的判断。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.reason2`
**EN**: Interrupting the cooling-flow work was a significant cost.
**中文**: 中断冷却流量检查是一项重要代价。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.reason3`
**EN**: The possible consequences of leaving the support unsecured.
**中文**: 支架未加固可能带来的后果。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.reason4`
**EN**: The uncertainty in the available evidence.
**中文**: 现有证据中的不确定性。
条件（不显示）: Actual Day24 1B offer and committed KEEP or REASSIGN; observed report, eligible Marek, SC stage1 not done on entry; no quota.

### `DB.O02.keep`
**EN**: Keep Marek on sea-chest maintenance.
**中文**: 让 Marek 继续维修海底门。
条件（不显示）: Actual KEEP or eligible modelled alternative

### `DB.O02.move`
**EN**: Redirect Marek to Hold 2.
**中文**: 将 Marek 改派至2号货舱。
条件（不显示）: Actual REASSIGN or eligible modelled alternative

### `DB.O02.keep_model`
**EN**: Sea-chest maintenance can be completed; the support remains unsecured.
**中文**: 海底门维修可以完成；货舱支架仍未加固。
条件（不显示）: Verified 1B immediate modelled alternative only

### `DB.O02.move_model`
**EN**: The filter stage is retained; Hold 2 securing can be completed, while the cooling-flow check remains open.
**中文**: 保留已完成的滤网阶段；可以完成货舱加固，但冷却流量检查仍待完成。
条件（不显示）: Verified 1B immediate modelled alternative only

### `DB.O02.keep_actual`
**EN**: Sea-chest work was completed; Hold 2 remained unsecured.
**中文**: 海底门维修已完成；货舱支架仍未加固。
条件（不显示）: Only actual recorded outcomes match

### `DB.O02.move_actual`
**EN**: Hold 2 was tool-secured; the cooling-flow check remained unfinished.
**中文**: 货舱支架已完成工具加固；冷却流量检查仍未完成。
条件（不显示）: Only actual recorded outcomes match

## O03 · A change you learned about later
适用：outer | Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.
来源：EV_D25_H2_DELAYED_OBSERVATION and authenticated reference | 迁移情境：info

### `DB.O03.title`
**EN**: A change you learned about later
**中文**: 后来才发现的变化
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.context`
**EN**: At the earlier decision, no report of crate movement had reached you. During later actual work, Marek observed a mismatch with the reference.
**中文**: 此前作出决定时，你尚未收到货箱位移报告。Marek 在后续实际工作中发现货箱位置与参照不一致。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.question`
**EN**: What monitoring arrangement might have helped you detect a change earlier?
**中文**: 什么样的监测安排可能帮助你更早发现变化？
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.insight`
**EN**: A problem and knowledge of that problem are separate. A late observation cannot establish exactly when the movement occurred.
**中文**: 问题的存在与我们是否知道它是两回事。迟来的观察不能确定货箱究竟何时移动。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.link`
**EN**: Earlier knowledge gap → later actual observation → new decision context.
**中文**: 早期信息缺口 → 后来实际观察 → 新的决策情境。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.reason1`
**EN**: A planned observation near the hold.
**中文**: 在货舱附近安排观测。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.reason2`
**EN**: A clearer schedule for checking the reference.
**中文**: 更明确的参照复查安排。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

### `DB.O03.reason3`
**EN**: A different information-gathering priority.
**中文**: 调整信息收集的优先级。
条件（不显示）: Actual Day25 delayed discovery, no Day24 Sam observation; not eligible for still-hidden event.

## O04 · A deadline is not an estimate
适用：outer | Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.
来源：O24-ETA actual report; eta_at_call | 迁移情境：info

### `DB.O04.title`
**EN**: A deadline is not an estimate
**中文**: 交付期限不等于到达估计
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.context`
**EN**: The station needs information to arrange receiving work. A delivery deadline does not tell it when the ship will actually arrive.
**中文**: 研究站需要信息来安排接货工作。交付期限并不能告诉他们船实际何时到达。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.question`
**EN**: What would make an arrival estimate reliable enough to communicate?
**中文**: 哪些信息能让到达估计可靠到足以对外沟通？
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.insight`
**EN**: A completed review is not necessarily a verified arrival window. Communicate the information you actually have, including its limits.
**中文**: 完成航程核对不一定意味着拥有已核实的到港时间窗。沟通时应如实说明掌握的信息及其局限。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.link`
**EN**: Available ETA information at call → receiving coordination possibilities.
**中文**: 通话时掌握的 ETA 信息 → 可行的接货协调安排。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.reason1`
**EN**: A current reconciliation of distance and progress.
**中文**: 对当前航程距离和进度的核对。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.reason2`
**EN**: Evidence about remaining conditions and assumptions.
**中文**: 关于剩余航程条件和假设的证据。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.reason3`
**EN**: A clear statement of what is still uncertain.
**中文**: 明确说明仍不确定的内容。
条件（不显示）: Actual ETA review or Day25 11:30 radio with recorded ETA snapshot.

### `DB.O04.no_window`
**EN**: Passage reviewed; no reliable arrival window was available at the call.
**中文**: 航程已核对；通话时仍没有可靠的到港时间窗。
条件（不显示）: Reviewed before call AND no valid window

### `DB.O04.not_done`
**EN**: The review was not complete at the time of the call.
**中文**: 通话时航程核对尚未完成。
条件（不显示）: Actual pending or absent review, distinguish details

### `DB.O04.verified`
**EN**: The recorded arrival window at the call was {{window}}.
**中文**: 通话时记录的到港时间窗为 {{window}}。
条件（不显示）: Valid approved window actually available; DEC-02 currently gated

## O05 · A promise becomes someone else’s plan
适用：outer | Actual station call, recorded answer and commitment outcome; no call is not eligible.
来源：O25-RECV day_radio and commitments | 迁移情境：info

### `DB.O05.title`
**EN**: A promise becomes someone else’s plan
**中文**: 你的承诺会成为他人的计划
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.context`
**EN**: Northlight needs to coordinate receiving work with the information the ship can provide.
**中文**: Northlight 需要根据船上能够提供的信息协调接货工作。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.question`
**EN**: What did you consider before agreeing to a receiving arrangement?
**中文**: 同意接货安排之前，你考虑了什么？
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.insight`
**EN**: Communication does not just describe risk. It can create obligations for both sides, so uncertainty and follow-up matter.
**中文**: 沟通不仅描述风险，也可能为双方创造新的义务，因此需要如实说明不确定性并安排后续跟进。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.link`
**EN**: Information at call → actual arrangement → recorded commitments.
**中文**: 通话时的信息 → 实际协调安排 → 已记录的承诺。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.reason1`
**EN**: How reliable our information was.
**中文**: 我们掌握的信息有多可靠。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.reason2`
**EN**: What the station would need to arrange.
**中文**: 研究站需要作出哪些安排。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.reason3`
**EN**: Whether we could follow up on the commitment.
**中文**: 我们是否能够履行后续承诺。
条件（不显示）: Actual station call, recorded answer and commitment outcome; no call is not eligible.

### `DB.O05.commit`
**EN**: You agreed to {{commitment}}. It remains {{status}}.
**中文**: 你同意了 {{commitment}}，目前状态为 {{status}}。
条件（不显示）: Only recorded commitment

### `DB.O05.no_commit`
**EN**: Contact was made, but no further commitment was recorded.
**中文**: 已建立通联，但没有记录进一步承诺。
条件（不显示）: Actual B2/C2 or equivalent no-commit outcome

## I01 · Seeing the coast is not clearance
适用：inner | Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.
来源：Gull Cut current evidence and H0/E0/X0 logs | 迁移情境：info

### `DB.I01.title`
**EN**: Seeing the coast is not clearance
**中文**: 看见海岸不等于具备通航条件
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.context`
**EN**: A visible landmark can help establish position. Passing Gull Cut also requires the current passage conditions and operational checks to be satisfied.
**中文**: 可见地标可以帮助确认位置。但通过 Gull Cut 还需要满足当时的通航条件和操作检查要求。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.question`
**EN**: Which information mattered most in deciding whether to proceed?
**中文**: 决定能否继续通航时，哪项信息最重要？
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.insight`
**EN**: Different pieces of evidence support different claims. Visibility alone does not establish that a passage is available.
**中文**: 不同证据支持不同结论。仅凭可见性不能确认通航条件已经满足。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.link`
**EN**: Observation + operational conditions → lawful options.
**中文**: 观测 + 操作条件 → 合法行动选项。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.reason1`
**EN**: Position and the relevant reference marks.
**中文**: 位置与相关参照标志。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.reason2`
**EN**: The latest passage conditions.
**中文**: 最新的通航条件。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

### `DB.I01.reason3`
**EN**: Operational readiness and the permitted actions.
**中文**: 操作准备状态与允许采取的行动。
条件（不显示）: Actual Gull Cut review with lawful available or unavailable actions, not route selected alone.

## I02 · Waiting changes the situation
适用：inner | Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.
来源：Gull Cut wait intervals, time-stamped facts, legal options, subsequent transit | 迁移情境：wait

### `DB.I02.title`
**EN**: Waiting changes the situation
**中文**: 等待之后，情境可能改变
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.context`
**EN**: At Gull Cut, time passed while the ship held position. A later review could change the available actions, but waiting did not guarantee better conditions.
**中文**: 在 Gull Cut，船保持待航位置，时间继续推进。后续复核可能改变可采取的行动，但等待并不保证条件会改善。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.question`
**EN**: What would make you review the decision to wait?
**中文**: 什么情况会让你重新评估继续等待的决定？
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.insight`
**EN**: Waiting has a cost even when it is necessary. A review should use the latest valid conditions, not assume that time alone resolves the problem.
**中文**: 即使等待是必要的，也会产生时间成本。复核应使用最新有效的条件信息，而不是假设时间本身能解决问题。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.link`
**EN**: Actual holding interval → elapsed time → recheck → actual available actions.
**中文**: 实际待航时段 → 已耗时间 → 条件复核 → 实际可采取的行动。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.reason1`
**EN**: A new report that changes passage availability.
**中文**: 改变通航可行性的新报告。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.reason2`
**EN**: A change in remaining time or resource needs.
**中文**: 剩余时间或资源需求的变化。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.reason3`
**EN**: The next scheduled check of conditions.
**中文**: 下一次计划中的条件复核。
条件（不显示）: Actual WAIT20 or overnight hold and later review; distinguish forced holding from voluntary choice.

### `DB.I02.held`
**EN**: The ship remained at H0 through the review.
**中文**: 复核后，船仍停留在 H0 待航水域。
条件（不显示）: Actual H0

### `DB.I02.resumed`
**EN**: Updated conditions permitted transit; the ship subsequently passed Gull Cut.
**中文**: 更新后的条件允许通航；船随后实际通过 Gull Cut。
条件（不显示）: Actual X0 recorded after review

### `DB.I02.forced`
**EN**: Immediate transit was unavailable. Holding was the available safe option in this situation.
**中文**: 当时无法立即通航，待航是这一情境中可采取的安全选项。
条件（不显示）: Only when actual legal options establish this; no voluntary-choice claim

## I03 · A delay is not just a schedule problem
适用：inner | Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.
来源：Gull Cut actual times; remaining forecast version; water plan inputs | 迁移情境：wait

### `DB.I03.title`
**EN**: A delay is not just a schedule problem
**中文**: 延误不只是航期问题
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.context`
**EN**: The passage took longer than the earlier plan assumed. That can change the resource requirements for the remaining voyage.
**中文**: 通航耗时超过原计划的假设，这可能改变剩余航程的资源需求。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.question`
**EN**: Which other plan should be reviewed when the voyage takes longer?
**中文**: 航程延长时，还有哪些计划需要复核？
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.insight`
**EN**: When a shared assumption changes, several plans may need to change together. Do not add the same delay twice to a forecast that already includes it.
**中文**: 共同假设发生变化时，多项计划可能需要一起调整。已经包含延误的预测不应再重复计算同一延误。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.link`
**EN**: Actual transit delay → updated remaining forecast → affected resource plan.
**中文**: 实际通航延误 → 更新剩余航程预测 → 受影响的资源计划。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.reason1`
**EN**: Resource consumption and reserve margins.
**中文**: 资源消耗与储备余量。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.reason2`
**EN**: The remaining work and preparation schedule.
**中文**: 剩余工作与准备安排。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.reason3`
**EN**: Information already communicated to others.
**中文**: 已经对外沟通的信息。
条件（不显示）: Actual delay and actual forecast version tied to delay; if no forecast do not give precise downstream numbers.

### `DB.I03.forecast`
**EN**: The recorded remaining passage forecast was {{duration}} at {{time}}.
**中文**: {{time}} 记录的剩余航程预测为 {{duration}}。
条件（不显示）: Actual forecast exists

### `DB.I03.unknown`
**EN**: A reliable remaining passage forecast had not yet been established.
**中文**: 当时尚未形成可靠的剩余航程预测。
条件（不显示）: Forecast absent

## I04 · How much margin is enough?
适用：inner | Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.
来源：25-C4 water plan, actual measurement, forecast, feasible alternatives and batch eligibility | 迁移情境：wait

### `DB.I04.title`
**EN**: How much margin is enough?
**中文**: 多少储备余量才足够？
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.context`
**EN**: The freshwater plan uses the measured usable reserve, expected daily use and the current remaining passage forecast. Deferring eligible cleaning can preserve projected reserve, but leaves a real task outstanding.
**中文**: 淡水计划依据实测可用储量、预计日用量和当前剩余航程预测。延期符合条件的清洗工作可以保留预计储备，但会留下一项实际待办工作。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.question`
**EN**: What mattered most when reviewing the water plan?
**中文**: 复核淡水计划时，你最看重什么？
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.insight`
**EN**: A forecast is conditional on its inputs. Preserving a resource by postponing work creates a future obligation, not free savings.
**中文**: 预测依赖于它的输入条件。通过延期工作保留资源，会创造未来义务，而不是无代价的节省。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.link`
**EN**: Actual forecast → projected reserve → feasible plan → cleaning obligation or completed preparation.
**中文**: 实际预测 → 预计储备 → 可行方案 → 清洗义务或已完成的准备。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.reason1`
**EN**: Maintaining the required reserve margin.
**中文**: 保持所需的储备余量。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.reason2`
**EN**: Completing preparation work before arrival.
**中文**: 在抵达之前完成准备工作。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.reason3`
**EN**: Whether the forecast and measured inputs were reliable.
**中文**: 预测与实测输入是否可靠。
条件（不显示）: Actual freshwater verification and feasible plan choice/confirmation; insufficient/no feasible path separate variant.

### `DB.I04.normal`
**EN**: Normal plan
**中文**: 常规方案
条件（不显示）: Applicable option

### `DB.I04.wider`
**EN**: Wider reserve margin
**中文**: 更大储备余量方案
条件（不显示）: Eligible deferrable batch only

### `DB.I04.projection`
**EN**: Projected arrival reserve: {{reserve}} L
**中文**: 预计抵达时储备：{{reserve}} 升
条件（不显示）: Actual computed projection

### `DB.I04.target`
**EN**: Planning reserve target: {{target}} L
**中文**: 计划储备目标：{{target}} 升
条件（不显示）: Actual configured target

### `DB.I04.infeasible`
**EN**: Below the planning target in this forecast. Not a feasible plan under the current inputs.
**中文**: 在当前预测下低于计划储备目标，依据现有输入不可行。
条件（不显示）: Computed infeasible

### `DB.I04.deferred`
**EN**: The cleaning batch remains pending; the spare containers are not yet ready for use.
**中文**: 该批清洗工作仍待完成，备用周转箱尚不可使用。
条件（不显示）: Actual deferred batch

### `DB.I04.missing`
**EN**: The inputs were insufficient to establish a plan.
**中文**: 现有输入不足以形成方案。
条件（不显示）: Actual insufficient data

### `DB.I04.none_feasible`
**EN**: Neither applicable plan met the reserve target under the recorded inputs.
**中文**: 在已记录的输入条件下，适用方案均未达到储备目标。
条件（不显示）: Actual verified no feasible plan

### `DB.I04.no_confirm`
**EN**: No feasible plan was confirmed at this point.
**中文**: 此时没有确认可行方案。
条件（不显示）: Actual absence of confirmation

## I05 · Work done, records still open?
适用：inner | Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.
来源：24-C3/25-C3 and 25-O2 work scope; actor outcome per latest amendment | 迁移情境：specialist

### `DB.I05.title`
**EN**: Work done, records still open?
**中文**: 工作完成了，记录也完成了吗？
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.context`
**EN**: Stowing equipment and updating the formal record are related but distinct. Different crew members may complete different aspects of the work.
**中文**: 整理物资与更新正式记录相关，但并不是同一件事。不同船员可能完成不同方面的工作。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.question`
**EN**: When allocating this task, which result would be most useful for the next shift?
**中文**: 安排这项工作时，哪种成果最有利于下一班？
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.insight`
**EN**: The same task label can hide different outcomes. Plan for the concrete result you need and any follow-up work it creates.
**中文**: 同一个任务名称可能包含不同的工作成果。安排任务时应考虑真正需要的结果，以及它可能产生的后续工作。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.link`
**EN**: Actual actor and completed scope → practical access / ledger status → legitimate follow-up.
**中文**: 实际执行者及完成范围 → 取用状况 / 账册状态 → 合理后续工作。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.reason1`
**EN**: Equipment that is easy to reach in practice.
**中文**: 实际取用更方便的物资安排。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.reason2`
**EN**: Accurate positions and counts in the formal record.
**中文**: 正式记录中的位置和数量准确。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.reason3`
**EN**: Keeping a crew member available for another task.
**中文**: 为另一项工作保留船员。
条件（不显示）: Actual actor-specific deck outcomes or actual O2 records with completed scope and ledger status.

### `DB.I05.synced`
**EN**: The formal ledger was synchronized for the completed scope.
**中文**: 已完成范围的正式账册已经同步。
条件（不显示）: Actual per-scope ledger status

### `DB.I05.unsynced`
**EN**: Changed storage locations still required record reconciliation.
**中文**: 已经变化的存放位置仍需要与记录核对。
条件（不显示）: Actual unsynced changed scope

### `DB.I05.o2`
**EN**: Supply Access Ledger Sync became an available task.
**中文**: 物资取用账册核对成为可选任务。
条件（不显示）: Actual 25-O2 eligibility/board

## I06 · Information has a shelf life
适用：inner | Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.
来源：E25-LOCAL-01/02 and E25-ALIAS if actually known; actor report | 迁移情境：info

### `DB.I06.title`
**EN**: Information has a shelf life
**中文**: 信息也有有效期
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.context`
**EN**: A local notice described an activity at a particular place and time. A later notice may update it; two local names may refer to the same site only if there is evidence connecting them.
**中文**: 近岸通告描述了特定时间、地点的活动。之后的通告可能更新它；两个当地名称是否指同一地点，也需要证据确认。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.question`
**EN**: How would you decide which notice to rely on?
**中文**: 你会怎样判断应当依据哪份通告？
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.insight`
**EN**: Information is useful in context. A newer valid report may supersede an older one, but only if it actually refers to the relevant situation.
**中文**: 信息只有在适用情境中才有价值。新的有效报告可能取代旧报告，但前提是它确实指向相关情境。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.link`
**EN**: Actual reception + timestamp + source reconciliation → current usable information.
**中文**: 实际接收 + 时间戳 + 来源核对 → 当前可用信息。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.reason1`
**EN**: Check when it was issued and whether it is still valid.
**中文**: 检查发布时间及当前是否仍有效。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.reason2`
**EN**: Check the location and whether the names refer to the same site.
**中文**: 核对位置与名称是否指同一地点。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.reason3`
**EN**: Check the source and what the notice actually establishes.
**中文**: 核对来源及通告实际能够确认什么。
条件（不显示）: Actual received local notices and relevant valid timestamps; if alias not reconciled omit alias claim.

### `DB.I06.updated`
**EN**: The recorded activity period changed from {{old_time}} to {{new_time}}.
**中文**: 记录中的活动时段由 {{old_time}} 更新为 {{new_time}}。
条件（不显示）: Both notices actually received and matched

### `DB.I06.expired`
**EN**: This notice was no longer current at {{time}}.
**中文**: 截至 {{time}}，这份通告已不再有效。
条件（不显示）: Actual validity expired

### `DB.I06.alias`
**EN**: The onboard reference linked the two local names.
**中文**: 船上的参照资料确认了两个当地名称之间的联系。
条件（不显示）: Actual source and alias reconciled

## 三组 Mockup 专用时间线文案
这些文本仅用于固定演示数据，正式版本由实际记录生成。
### `DB.F.OUT.1.title`
**EN**: Day 23 · Sam establishes a reference
**中文**: 第23天 · Sam 建立参照
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.1.body`
**EN**: Sam completed the inspection and marked H2-01. You did not send Marek to the hold at the late-assignment opportunity. Both technical jobs remained open.
**中文**: Sam 完成检查并为 H2-01 留下位置标记。你没有在临时派工机会中派 Marek 前往货舱，两项技术工作仍未完成。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.2.title`
**EN**: Day 24 · Morning dispatch
**中文**: 第24天 · 上午派工
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.2.body`
**EN**: You sent Marek to the sea-chest and Sam to observe offshore swell.
**中文**: 你派 Marek 维修海底门，派 Sam 观测外海涌浪。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.3.title`
**EN**: Day 24 · 10:30 / 12:00
**中文**: 第24天 · 10:30 / 12:00
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.3.body`
**EN**: Sam reported the position change. You redirected Marek to Hold 2.
**中文**: Sam 报告位置变化，你将 Marek 改派到2号货舱。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.4.title`
**EN**: Day 24 · Work settlement
**中文**: 第24天 · 工作结算
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.4.body`
**EN**: The filter stage was signed at 14:00; the hold support was secured at 17:30. The cooling-flow check remained open.
**中文**: 14:00 滤网阶段签结；17:30 货舱支架完成加固。冷却流量检查仍待完成。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.5.title`
**EN**: Day 25 · Mandatory work
**中文**: 第25天 · 强制派工
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.OUT.5.body`
**EN**: Marek was required to take the remaining sea-chest work.
**中文**: Marek 必须接手剩余海底门工作。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.1.title`
**EN**: Day 23 · Sherrard Sound
**中文**: 第23天 · 内海航线
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.1.body`
**EN**: You selected the coastal passage.
**中文**: 你选择了内海航线。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.2.title`
**EN**: Day 24 · Holding at Gull Cut
**中文**: 第24天 · Gull Cut 待航
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.2.body`
**EN**: The current passage conditions did not permit transit. The ship held at H0 overnight.
**中文**: 当时的通航条件不允许通过，船在 H0 待航水域停留过夜。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.3.title`
**EN**: Day 25 · 07:30 review
**中文**: 第25天 · 07:30 复核
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.3.body`
**EN**: Updated conditions permitted transit. The ship actually passed X0 at 08:10 and continued to W0 at 08:55.
**中文**: 更新后的条件允许通航。船在08:10实际通过 X0，08:55继续抵达 W0。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.4.title`
**EN**: Day 25 · Freshwater plan
**中文**: 第25天 · 淡水计划
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.IN.4.body`
**EN**: With the longer forecast, only the wider-margin plan meets the reserve target in this illustrative configuration. You confirmed it; the cleaning batch remained pending.
**中文**: 在这组示例配置中，航程预测延长后，只有更大储备余量方案达到目标。你确认了该方案，清洗工作仍待完成。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.1.title`
**EN**: Day 23 · Sea-chest signed off
**中文**: 第23天 · 海底门签结
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.1.body`
**EN**: Marek completed the sea-chest maintenance; Sam inspected Hold 2. You kept the original plan.
**中文**: Marek 完成海底门维修，Sam 检查2号货舱。你维持原计划。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.2.title`
**EN**: Day 24 · Hold 2 secured
**中文**: 第24天 · 货舱完成加固
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.2.body`
**EN**: You assigned Marek to complete the remaining structural securing.
**中文**: 你派 Marek 完成剩余的结构加固工作。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.3.title`
**EN**: Day 25 · Assignment freedom
**中文**: 第25天 · 派工自由
条件（不显示）: Mockup fixture only; never hardcode to live voyage

### `DB.F.PRE.3.body`
**EN**: Both inherited technical jobs were closed before the deadline. Marek’s assignment was not mandatory.
**中文**: 两项继承的技术任务在期限前已签结，Marek 不受强制派工限制。
条件（不显示）: Mockup fixture only; never hardcode to live voyage

