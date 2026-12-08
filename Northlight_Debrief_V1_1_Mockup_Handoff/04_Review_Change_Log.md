# V1.1 review and decisions (proposed; owner review pending)

Imported all 317 Gemini entries from the supplied Markdown using the original V0 JSON as structural template. All IDs, when values, cases, source_basis and placeholder multisets match the original. Gemini’s separate polished JSON was not supplied; this is a reconstructed and amended JSON, not verification of Gemini’s claimed JSON/Markdown sync. 61 entries have targeted further editorial changes.

Main revisions: remove internal navigation codes; preserve actual versus permitted action; separate unresolved work from confirmed risk; balance reflection options; keep water calculations optional; distinguish available staffing from idle time; avoid absolute claims and judgemental wording. No rules, numeric fixture values or fixture edges were changed.

## Exact V1 → V1.1 changes

### DB.UI.p3_intro
- EN before: Follow what shifted, what stayed open, and what it opened up next.
- EN after: See what changed, what remained unfinished, and how that shaped the next decision.
- ZH before: 顺着时间线看：什么变了，什么还在，后面又多出了哪些可能。
- ZH after: 看看什么发生了变化，什么还没完成，以及它们如何影响下一次决定。

### DB.UI.alternative
- EN before: Modelled alternative
- EN after: What the other option could have led to
- ZH before: 模型中的备选路径
- ZH after: 另一种选择可能带来的结果

### DB.UI.alternative_note
- EN before: Shows immediate in-game work outcomes only—not how the voyage would have ended.
- EN after: These are possible immediate work outcomes under the game rules, not the final voyage result.
- ZH before: 仅说明游戏规则下的直接工作结果，不代表最终航程结局。
- ZH after: 这是根据游戏规则推演的直接工作结果，并非最终航程结局。

### DB.UI.actual_vs_model
- EN before: Actual outcome / modelled alternative
- EN after: What happened / What could have happened
- ZH before: 实际结果 / 模型备选路径
- ZH after: 实际结果 / 另一种可能

### DB.UI.show_model
- EN before: View modelled alternative
- EN after: See the other option
- ZH before: 查看模型备选路径
- ZH after: 查看另一种选择

### DB.UI.transfer_wait_body
- EN before: A supplier can’t confirm a critical shipment today. Waiting burns time, and a slip could squeeze a shared resource. You can defer a nonessential prep task to buy margin, though it will still have to be done later.
- EN after: A supplier cannot confirm a critical shipment. A delay may leave your team short of resources. Postponing a nonessential preparation task could free up resources, but that work would still need to be done.
- ZH before: 供应商今天无法确认一批关键交付。干等会耗掉时间，进度一拖，共享资源就可能吃紧；推迟一项非必要准备能腾出余量，但那笔活日后仍得补上。
- ZH after: 供应商无法确认一批关键物资的交付时间。延误可能让团队的资源吃紧。推迟一项非必要的准备工作可以腾出资源，但之后仍要补做。

### DB.UI.transfer_prompt_wait
- EN before: What would tip your call between waiting, moving ahead, or revising the resource plan?
- EN after: If the delivery is delayed, which other plans would you review, and why?
- ZH before: 什么信号会决定你是继续等、照常推进，还是动手调整资源计划？
- ZH after: 如果交付延误，你会重新检查哪些计划？为什么？

### DB.UI.transfer_prompt_info
- EN before: How would you reconcile the two reports—and what would you hold back from promising until the gap is cleared?
- EN after: What would you need to verify before making a commitment?
- ZH before: 你会怎么把这两份报告对上口径？在疑点落地前，哪些承诺你会先按住不给？
- ZH after: 在作出承诺之前，你需要先核实什么？

### DB.UI.transfer_prompt_specialist
- EN before: What evidence would justify pulling the specialist off their current job—and what would you be leaving open?
- EN after: What would justify moving your specialist to the new issue, given the work that would be left unfinished?
- ZH before: 怎样的证据会让你把专家从手头的活里抽出来？与此同时，你准备把哪一头先留着？
- ZH after: 考虑到原任务可能无法完成，什么情况会让你决定调派技术专家？

### DB.UI.node_wider
- EN before: Wider-margin projection
- EN after: More water in reserve
- ZH before: 宽余量预计
- ZH after: 保留更多淡水

### DB.UI.node_normal
- EN before: Normal projection
- EN after: Original plan
- ZH before: 常规预计余量
- ZH after: 原用水计划

### DB.UI.node_forecast
- EN before: Longer forecast
- EN after: Longer time at sea
- ZH before: 航程预测拉长
- ZH after: 预计在海上停留更久

### DB.UI.node_open
- EN before: Support unsecured
- EN after: Support not yet secured
- ZH before: 支架未固
- ZH after: 支架尚未加固

### DB.UI.node_secured
- EN before: Hold 2 braced
- EN after: Hold 2 support secured
- ZH before: 货舱已加固
- ZH after: 2号货舱支架已加固

### DB.UI.node_free
- EN before: Open morning shift
- EN after: No mandatory assignment
- ZH before: 上午自由派工
- ZH after: 无需强制派工

### DB.S01.link
- EN before: Scarce specialist → chosen job → remaining exposure.
- EN after: Limited specialist time → priority assignment → unfinished work.
- ZH before: 稀缺专业人力 → 优先投入 → 遗留风险。
- ZH after: 有限的专业人力 → 优先派工 → 未完成的工作。

### DB.S01.title
- EN before: One specialist, competing demands
- EN after: One specialist, competing demands
- ZH before: 人手只有一个，活却不止一件
- ZH after: 一位技师，多项工作

### DB.S02.insight
- EN before: Information pays off when it can actually change a call—and its real price is the work you didn’t do while gathering it.
- EN after: Information can help you decide what to do next, confirm a plan, or reveal a need to change it. Gathering it may mean postponing other work.
- ZH before: 信息值不值，看它能不能改变后面的决定；而它的成本，就是你为此让出的工时。
- ZH after: 信息可以帮助你决定下一步、确认原计划，或发现需要调整的地方。但收集信息也可能意味着推迟其他工作。

### DB.S03.context
- EN before: Ending a shift doesn’t clear an unfinished task from the board.
- EN after: Ending a shift does not remove unfinished work from the next day’s workload.
- ZH before: 一班结束，没收尾的任务不会自己从甲板上消失。
- ZH after: 一天的工作结束后，未完成的任务仍会占用之后的时间和人手。

### DB.S03.reason3
- EN before: I was mostly focused on getting through today.
- EN after: I focused on what needed to be done that day.
- ZH before: 当时主要顾着先把今天应付过去。
- ZH after: 我主要考虑的是当天需要完成的工作。

### DB.S04.context
- EN before: The maintenance deadline arrived, locking Marek’s shift to the remaining technical work.
- EN after: The maintenance deadline had arrived, so Marek had to work on one of the remaining technical jobs.
- ZH before: 维修期限到了，底舱没收完的活直接占住了 Marek 今天的班次。
- ZH after: 维修期限已到，Marek 必须处理仍未完成的技术维修。

### DB.S04.insight
- EN before: Early calls reshape what’s still available later—that’s a structural constraint, not just a penalty.
- EN after: Earlier decisions and work outcomes can limit what you are able to choose later.
- ZH before: 早先的选择会改写后来能动用的选项——这是结构性的约束，而不只是被“罚了一分”。
- ZH after: 之前的决定和工作结果可能限制之后的行动选择。

### DB.S05.context
- EN before: Both inherited technical jobs were signed off before Day 25, leaving Marek’s morning shift open.
- EN after: Both inherited technical jobs were signed off before Day 25, so Marek no longer had a mandatory assignment.
- ZH before: 两项遗留技术维修在第25天前都已签结，Marek 今早的班次空了出来。
- ZH after: 两项遗留技术维修在第25天前都已完成，因此 Marek 无需接受强制派工。

### DB.S05.insight
- EN before: Sometimes the payoff of acting early is simply keeping your options open—even when nothing dramatic ever happens.
- EN after: One possible benefit of completing work early is retaining more options later, even if no incident occurs.
- ZH before: 提前动手的好处，往往不是躲过一场大戏，而是把后面的选择权留在自己手里。
- ZH after: 提前完成工作的一项潜在好处，是为之后保留更多选择，即使没有发生事故。

### DB.O02.context
- EN before: Sam reported a slight shift in H2-01 past his chalk mark. The support still wasn’t tool-secured, the instruments inside remained unknown, and Marek was already on the sea-chest.
- EN after: Sam reported that H2-01 had shifted slightly beyond his chalk mark. The support had not yet been secured with tools. The instruments inside had not been checked, and Marek was working on the sea-chest.
- ZH before: Sam 报称 H2-01 略微偏出了粉笔线。货舱支架还没用工具加固，箱内仪器情况未知，而 Marek 正忙着修海底门。
- ZH after: Sam 报告 H2-01 货箱略微偏离了粉笔标记。支架还未完成工具加固，箱内仪器尚未核实，Marek 正在维修海底门。

### DB.O02.insight
- EN before: Redirecting reduces one exposure by leaving another open. Staying the course can be just as reasonable—the real question is whether the evidence justifies the swap.
- EN after: Redirecting Marek can address one risk while leaving work unfinished elsewhere. Keeping the plan may also be reasonable. Consider what the new evidence justifies and what each option leaves open.
- ZH before: 改派是压下一头、空出另一头；按原计划做完同样合理。关键在于，手头的新证据够不够撑起这次交换。
- ZH after: 改派 Marek 可以处理一项风险，却可能留下另一项未完成的工作。维持原计划也可能合理。关键是新证据是否足以支持调整，以及各自会留下什么问题。

### DB.O02.reason2
- EN before: Stopping the cooling-flow work carried a real cost.
- EN after: Deferring the remaining cooling-system check would leave work unfinished.
- ZH before: 半路停下冷却流量检查代价不小。
- ZH after: 推迟剩余的冷却系统检查，会留下未完成的维修工作。

### DB.O03.question
- EN before: What kind of check might have caught a change like that sooner?
- EN after: Given what you knew at the time, would you change how you arranged checks or keep the original plan?
- ZH before: 什么样的复查安排，能帮你更早察觉这类变化？
- ZH after: 根据当时掌握的信息，你会调整检查安排，还是维持原计划？

### DB.O03.reason1
- EN before: Scheduling a check near the hold.
- EN after: Arrange a check near Hold 2 if crew time allows.
- ZH before: 在货舱附近安排一次观察。
- ZH after: 如果人手允许，安排一次货舱附近的检查。

### DB.O03.reason2
- EN before: Setting a clearer cadence to recheck the mark.
- EN after: Set a time to review the original reference.
- ZH before: 定好回头复查参照线的节奏。
- ZH after: 安排合适的时间复查原有标记。

### DB.O03.reason3
- EN before: Putting more weight on information-gathering.
- EN after: Keep crew on their other work, given the information available then.
- ZH before: 给信息排查留出更高优先级。
- ZH after: 根据当时的信息，继续让船员完成其他工作。

### DB.I01.question
- EN before: Which piece of information carried the most weight when deciding whether to proceed?
- EN after: Which information helped establish whether passage was permitted?
- ZH before: 决定能不能进弯时，哪一项信息最左右你的判断？
- ZH after: 哪些信息帮助你判断当时是否具备通航条件？

### DB.I02.question
- EN before: What would make you reconsider continuing to hold?
- EN after: What new information would prompt you to review whether the ship could proceed?
- ZH before: 什么变化会让你重新评估还要不要继续等？
- ZH after: 什么新信息会让你重新评估船是否可以继续前进？

### DB.I02.held
- EN before: The ship stayed at H0 after the review.
- EN after: After the review, the ship remained in the holding area outside Gull Cut.
- ZH before: 复核之后，船仍留在 H0 待航水域。
- ZH after: 复核后，船仍在 Gull Cut 外的待航水域。

### DB.I03.title
- EN before: A delay is never just a schedule problem
- EN after: A delay can affect more than the schedule
- ZH before: 延误牵动的，从来不只是钟表
- ZH after: 延误影响的不只是航期

### DB.I03.context
- EN before: The passage ran longer than planned—and extra hours at sea change what the remaining leg demands.
- EN after: A delay can mean more time at sea. The updated forecast may change how much water and other resources the ship will need.
- ZH before: 这段水道比原先估算的多耗了时间，多出来的航时也会改写后面几天的消耗。
- ZH after: 航程延误可能意味着在海上停留更久。新的航程预测可能改变淡水等资源的需求。

### DB.I03.question
- EN before: Once a voyage runs long, which other plans need a second look?
- EN after: When a voyage is delayed, what other plans might need to be reviewed?
- ZH before: 航程拉长之后，船上还有哪些计划得跟着重算？
- ZH after: 航程延误后，除了时间安排，还有哪些计划可能需要重新评估？

### DB.I03.insight
- EN before: When a shared assumption slips, connected plans shift together—just make sure you don’t count the same delay twice in a forecast that already includes it.
- EN after: When a plan’s assumptions change, related plans may need to change too. A schedule update can affect resources, unfinished work and commitments.
- ZH before: 共用的前提一动，连着的几张表都得一起核；但若预测里已经算进了这段延误，就别再重复叠加。
- ZH after: 一个计划的前提发生变化，相关计划也可能需要调整。航期变化会影响资源、未完成的工作和已作出的承诺。

### DB.I03.reason1
- EN before: Resource burn and reserve margins.
- EN after: How much of our resources we may need, and how much will be left.
- ZH before: 资源消耗和储备余量。
- ZH after: 还需要多少资源，以及预计能剩下多少。

### DB.I04.title
- EN before: How much margin is enough?
- EN after: Will we have enough water?
- ZH before: 余量留多少才算够？
- ZH after: 淡水还够用吗？

### DB.I04.context
- EN before: The water plan rests on measured usable reserves, expected daily use, and the current passage forecast. Deferring eligible cleaning protects projected reserves, but leaves a real job undone.
- EN after: The crew checked whether the current water plan would leave enough in reserve at arrival. Postponing eligible cleaning could save water for the voyage, but the cleaning would still need to be done.
- ZH before: 淡水安排靠三样东西撑着：实测可用储量、预计日耗，以及眼下的剩余航程预测。把符合条件的清洗往后推能保住预计余量，但那笔活不会凭空勾销。
- ZH after: 船员核对了原用水计划，看看抵港时预计能否留下足够的备用淡水。推迟符合条件的清洗工作可以节约用水，但之后仍需完成清洗。

### DB.I04.question
- EN before: What mattered most to you when reviewing the water plan?
- EN after: What mattered most when you reviewed the water plan?
- ZH before: 核对淡水方案时，你最在意的是哪一点？
- ZH after: 核对用水计划时，你最看重什么？

### DB.I04.insight
- EN before: A projection is only as solid as its inputs—and buying margin by postponing work creates a future obligation, not free savings.
- EN after: A longer voyage can change how much water is needed. Deferring nonessential work can preserve resources, but it creates work for later. The estimates may change again if conditions change.
- ZH before: 预测准不准，全看输入靠不靠谱；靠推迟工作换来的余量，是记在后面的账，不是白省下来的水。
- ZH after: 航程延长可能增加用水需求。推迟非必要工作可以保留资源，但工作仍要在之后完成。如果情况再变，预计用水也需要重新核对。

### DB.I04.link
- EN before: Passage forecast → projected reserve → viable plan → deferred cleaning or completed prep.
- EN after: Updated voyage plan → expected water left → feasible plan → work completed or deferred.
- ZH before: 航程预测 → 预计余量 → 可行方案 → 清洗延后或准备完成。
- ZH after: 航程预测更新 → 预计剩余淡水 → 可行安排 → 工作完成或延期。

### DB.I04.reason1
- EN before: Protecting the planning reserve margin.
- EN after: Leaving enough water in reserve at arrival.
- ZH before: 守住计划里的储备余量。
- ZH after: 预计抵港时能留下足够的备用淡水。

### DB.I04.reason3
- EN before: How much I trusted the forecast and tank readings.
- EN after: How reliable the crew’s estimate was.
- ZH before: 水舱读数和航程预测本身有多可靠。
- ZH after: 船员给出的预计结果是否可靠。

### DB.I04.normal
- EN before: Normal plan
- EN after: Keep the original water plan
- ZH before: 常规方案
- ZH after: 维持原用水计划

### DB.I04.wider
- EN before: Wider reserve margin
- EN after: Postpone spare-container cleaning
- ZH before: 宽余量方案
- ZH after: 推迟备用周转箱清洗

### DB.I04.projection
- EN before: Projected arrival reserve: {{reserve}} L
- EN after: Expected water left at arrival: {{reserve}} L
- ZH before: 预计抵港余量：{{reserve}} 升
- ZH after: 预计抵港时剩余淡水：{{reserve}} 升

### DB.I04.target
- EN before: Planning reserve target: {{target}} L
- EN after: Water we aim to keep in reserve: {{target}} L
- ZH before: 计划储备目标：{{target}} 升
- ZH after: 计划保留的备用淡水：{{target}} 升

### DB.I04.infeasible
- EN before: Falls short of the reserve target under this forecast—not viable on current inputs.
- EN after: Expected reserve is below the target. This plan is not available under current conditions.
- ZH before: 按当前预测低于储备目标，依据现有输入不可行。
- ZH after: 预计剩余淡水低于储备目标，按目前条件不可确认此方案。

### DB.I04.none_feasible
- EN before: Neither plan met the reserve target under the logged inputs.
- EN after: Neither plan was expected to leave enough water in reserve.
- ZH before: 按已记录的输入条件，两套方案都达不到储备目标。
- ZH after: 两种方案预计都无法达到淡水储备目标。

### DB.I04.missing
- EN before: Not enough verified data to settle a plan.
- EN after: The crew did not yet have enough verified information to confirm a water plan.
- ZH before: 已核实的数据还不够，暂时定不了方案。
- ZH after: 船员还没有足够的可靠信息来确认用水计划。

### DB.I05.insight
- EN before: One task title can cover very different results. Assign for the concrete outcome you need—and expect any follow-up it leaves behind.
- EN after: The same task can produce different kinds of useful results. Assign people for the result you need, and consider whether any follow-up will remain.
- ZH before: 同一个任务名下，藏着截然不同的交付质量。排人时要想清你到底要什么结果，以及它会不会带出下一笔收尾活。
- ZH after: 同一项任务可能产生不同类型的成果。根据实际需要安排人员，并考虑之后是否还有工作需要完成。

### DB.I05.synced
- EN before: Formal ledger synced for the completed scope.
- EN after: The records match the equipment locations for the areas actually completed.
- ZH before: 已完成范围的正式台账已同步。
- ZH after: 已整理区域的器材位置与记录一致。

### DB.I05.unsynced
- EN before: Moved gear still needed formal ledger reconciliation.
- EN after: The records still need updating for equipment that was moved.
- ZH before: 挪动过的器材位置还需补对台账。
- ZH after: 已挪动器材的位置仍需更新到记录中。

### DB.F.OUT.1.body
- EN before: Sam inspected Hold 2 and marked H2-01’s position. You held off sending Marek to the hold during the late-assignment window, leaving both technical jobs open.
- EN after: Sam inspected Hold 2 and marked H2-01’s position. You did not send Marek to the hold during the late-assignment window, leaving both technical jobs unfinished.
- ZH before: Sam 检查了2号货舱并标出 H2-01 的位置。你在临时派工窗口没有改派 Marek 去货舱，两项技术维修都还留着。
- ZH after: Sam 检查了2号货舱并标出 H2-01 的位置。你没有在临时派工窗口派 Marek 去货舱，两项技术维修仍未完成。

### DB.F.IN.2.body
- EN before: Conditions didn’t permit transit, so the ship held overnight at H0.
- EN after: Conditions did not permit transit, so the ship waited overnight outside Gull Cut.
- ZH before: 当时不具备通航条件，船在 H0 待航水域停了一夜。
- ZH after: 当时不具备通航条件，船在 Gull Cut 外等待了一夜。

### DB.F.IN.3.body
- EN before: Updated conditions opened the passage. The ship cleared X0 at 08:10 and reached W0 at 08:55.
- EN after: Updated conditions permitted transit. The ship passed Gull Cut at 08:10 and reached the Cape Wren observation area at 08:55.
- ZH before: 条件更新后放行，船于 08:10 通过 X0，08:55 抵达 W0。
- ZH after: 条件更新后允许通航，船于 08:10 通过 Gull Cut，08:55 抵达 Cape Wren 可观察水域。

### DB.F.IN.4.body
- EN before: Under the longer forecast, only the wider-margin plan met the reserve target in this preview scenario. You confirmed it, leaving the cleaning batch pending.
- EN after: With the longer passage estimate, the original water plan fell short of the reserve target. You confirmed postponing the spare-container cleaning, leaving that work for later.
- ZH before: 在这组示例配置里，航程预测拉长后，只有宽余量方案能保住储备目标。你确认了该方案，清洗批次仍待完成。
- ZH after: 航程预测延长后，原用水计划预计无法达到储备目标。你确认推迟备用周转箱清洗，把这项工作留到之后。

### DB.F.PRE.3.body
- EN before: Both inherited technical jobs closed ahead of deadline, leaving Marek’s shift free.
- EN after: Both inherited technical jobs were completed before the deadline, so Marek was no longer required to take a mandatory maintenance assignment.
- ZH before: 两项遗留技术维修都在期限前签结，Marek 不再受强制派工锁定。
- ZH after: 两项遗留技术维修都在期限前完成，因此 Marek 不再受到强制维修派工的限制。
