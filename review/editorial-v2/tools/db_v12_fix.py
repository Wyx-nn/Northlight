"""Debrief V1.2 (reconciled): corrections on top of db_reconcile.py output, and the V0.2 mockup addendum (new strings)."""
import json, re, sys
B = sys.argv[1]; P = B + '/recon/debrief_strings_v1_2.json'
d = json.load(open(P)); S = d['strings']; log = []
def fix(i, en=None, zh=None, why=''):
    e = S[i]; old = (e['en'], e['zh'])
    if en is not None: e['en'] = en
    if zh is not None: e['zh'] = zh
    if (e['en'], e['zh']) != old: log.append({'id': i, 'kind': 'correction', 'why': why, 'en_before': old[0], 'zh_before': old[1], 'en': e['en'], 'zh': e['zh']}); e['basis'] = (e.get('basis') or '') + '; corrected ' + why
# 1 no schema terms in player text
fix('DB.S04.link', en='Earlier work → technical jobs still open at their deadline → mandatory assignment.', zh='此前的工作安排 → 到期仍未完成的技术维修 → 强制派工。', why='no internal term “Core” (V0.2 review: no schema ids)')
# 2 the game's own name for the boxes (NL_SS_D25_01_002 “spare transit boxes”; ZH already 备用周转箱)
for i, e in S.items():
    if 'spare-container' in e['en'] or 'spare containers' in e['en']:
        fix(i, en=e['en'].replace('spare-container', 'spare-box').replace('spare containers', 'spare boxes'), why='the game’s term “spare boxes” (V1.1 §8: use descriptions already introduced in gameplay)')
# 3 Chinese spacing as in the game (第 N 天, 2 号货舱)
for i, e in S.items():
    z = re.sub(r'第(\d+)天', r'第 \1 天', e['zh']); z = re.sub(r'第(\{\{\w+\}\})天', r'第 \1 天', z); z = re.sub(r'(?<![\d ])2号货舱', '2 号货舱', z); z = z.replace('了2 号', '了 2 号')
    if z != e['zh']: fix(i, zh=z, why='Chinese spacing as in the game (第 N 天, 2 号货舱)')
NEW = {  # id: (en, zh, note) — new in the V0.2 mockup; all need the final bilingual review
 'DB.S05.knew1': ('Sea-chest maintenance was already complete.', '海底门维护此前已经完成。', 'S05 pre-decision context (Day 24 09:00)'),
 'DB.S05.knew2': ('Hold 2 still needed its support secured with tools.', '2 号货舱支架仍需用工具加固。', 'S05 pre-decision context'),
 'DB.S05.knew3': ('Marek was available to take on the remaining work.', 'Marek 可以接手剩下的这项工作。', 'S05 pre-decision context'),
 'DB.S05.question_then': ('What mattered most when you assigned Marek to the remaining Hold 2 work?', '派 Marek 处理 2 号货舱剩下的工作时，你最看重什么？', 'S05 question asked before the outcome is shown (DB.S05.question refers to the later outcome)'),
 'DB.S05.rule': ('The general rule: technical work still open at its deadline must be assigned to Marek first. This voyage never reached that point.', '一般规则：到期仍未完成的技术维修必须优先派给 Marek。这段航程没有走到这一步。', 'S05 comparison: the rule only, not an invented adverse path'),
 'DB.UI.rule_compare': ('For comparison: the general rule', '对照：一般规则', 'S05 comparison panel heading'),
 'DB.O02.deferred_note': ('The filter stage was finished and signed first. The cooling-flow check had not started, so it was postponed, not interrupted.', '滤网阶段先完成并签结。冷却水流检查当时还没开始，因此是被推迟，而不是中途中断。', 'O02: deferred remaining stage vs interrupted stage'),
 'DB.I04.plain_original': ('Original water plan: expected to leave less than the reserve target at arrival.', '原用水计划：预计抵港时剩余淡水低于储备目标。', 'I04 default view (qualitative)'),
 'DB.I04.plain_postpone': ('Postponing the spare-box cleaning: expected to keep the reserve target.', '推迟备用周转箱清洗：预计能守住储备目标。', 'I04 default view'),
 'DB.I04.plain_essential': ('Drinking, hygiene and safety use stay as planned.', '饮用、卫生和安全用水照旧。', 'I04 default view; from NL_SS_D25_05_019'),
 'DB.I04.only_plan': ('Only one plan was workable under this forecast. You confirmed it.', '按这次预测只有一种方案可行，你确认了它。', 'I04: confirmation of the sole feasible plan, not a free choice'),
 'DB.UI.actual_confirmed': ('Confirmed: the only workable plan', '已确认：唯一可行的方案', 'I04 decision tag (instead of “Your chosen option”)'),
 'DB.UI.unavailable_compare': ('For comparison only: this plan was not available.', '仅作对照：这一方案当时不可选。', 'I04 comparison panel heading'),
 'DB.UI.water_record': ('Water record (figures)', '淡水记录（详细数据）', 'I04 disclosure, closed by default'),
 'DB.UI.water_record_hide': ('Hide the figures', '收起详细数据', 'I04 disclosure'),
 'DB.UI.see_outcome': ('See what happened', '查看后来的结果', 'Screen 2 state A → B (always available; answering is optional)'),
 'DB.UI.back_to_decision': ('Back to your decision', '回到你的决定', 'Screen 2 state B → A'),
 'DB.UI.add_note': ('Add a note', '补充几句', 'optional free-text toggle'),
 'DB.UI.write_more': ('Write a longer note', '写下更多想法', 'Screen 4 optional free text'),
 'DB.UI.not_to_scale': ('Schematic, not to scale: spacing shows order, not distance or time.', '示意图，不按比例：间距只表示先后，不代表距离或时间。', 'Screen 1 strip caption'),
 'DB.UI.ahead': ('Ahead', '前方', 'Screen 1: destination not reached'),
 'DB.UI.rel_actual': ('Recorded link', '有记录的关联', 'Screen 3 link type'),
 'DB.UI.rel_info': ('Information used', '依据的信息', 'Screen 3 link type'),
 'DB.UI.rel_projection': ('Projection', '推算', 'Screen 3 link type'),
 'DB.UI.rel_next': ('Next connection', '下一条联系', 'Screen 3 stepper'),
 'DB.UI.rel_prev': ('Previous', '上一条', 'Screen 3 stepper'),
 'DB.UI.rel_all': ('Show the whole map', '显示完整关系图', 'Screen 3 stepper'),
 'DB.UI.rel_steps': ('Step through', '逐条查看', 'Screen 3 stepper'),
 'DB.UI.rel_count': ('Connection {{n}} of {{total}}', '第 {{n}} / {{total}} 条联系', 'Screen 3 stepper'),
 'DB.UI.rel_hint': ('Select a numbered connection or a box to read what it means.', '选择带编号的联系或方框，查看它的含义。', 'Screen 3'),
 'DB.UI.unavailable_tag': ('Not available', '当时不可选', 'Screen 3 node tag for the infeasible plan'),
 'DB.UI.transfer_lean': ('Which way would you lean first?', '你会先倾向哪一种做法？', 'Screen 4 light interaction (no right answer, not scored)'),
 'DB.UI.transfer_lean_note': ('There is no right answer. Pick one, or skip.', '没有标准答案。选一个，或者跳过。', 'Screen 4'),
 'DB.UI.transfer_specialist_opt1': ('Move the specialist to the new issue now', '立刻调派专家处理新问题', 'Screen 4 lean option'),
 'DB.UI.transfer_specialist_opt2': ('Keep them on the current fix', '让专家继续手头的修复', 'Screen 4 lean option'),
 'DB.UI.transfer_specialist_opt3': ('Take a closer look at the report first', '先把质检报告看清楚', 'Screen 4 lean option'),
 'DB.UI.transfer_wait_opt1': ('Wait for the supplier’s confirmation', '等待供应商确认', 'Screen 4 lean option'),
 'DB.UI.transfer_wait_opt2': ('Go ahead with the current plan', '按原计划推进', 'Screen 4 lean option'),
 'DB.UI.transfer_wait_opt3': ('Postpone the nonessential task now', '现在就推迟那项非必要工作', 'Screen 4 lean option'),
 'DB.UI.transfer_info_opt1': ('Work from the newer update', '以较新的更新为准', 'Screen 4 lean option'),
 'DB.UI.transfer_info_opt2': ('Hold the commitment until the reports agree', '等两份报告对上再作承诺', 'Screen 4 lean option'),
 'DB.UI.transfer_info_opt3': ('Ask both departments what each report covers', '问清两个部门各自的报告指什么', 'Screen 4 lean option'),
 # short event labels for Screen 1 (the fixtures' timeline)
 'DB.F.OUT.1.short': ('Baseline marked', '建立参照', 'Screen 1 short label'), 'DB.F.OUT.2.short': ('Morning dispatch', '晨间派工', 'Screen 1 short label'),
 'DB.F.OUT.3.short': ('Shift reported · noon change', '位移报告 · 午间改派', 'Screen 1 short label'), 'DB.F.OUT.4.short': ('Hold 2 secured', '2 号货舱加固', 'Screen 1 short label'),
 'DB.F.OUT.5.short': ('Mandatory assignment', '强制派工', 'Screen 1 short label'),
 'DB.F.IN.1.short': ('Route chosen', '选择航线', 'Screen 1 short label'), 'DB.F.IN.2.short': ('Overnight hold', '跨夜待航', 'Screen 1 short label'),
 'DB.F.IN.3.short': ('Through Gull Cut', '通过 Gull Cut', 'Screen 1 short label'), 'DB.F.IN.4.short': ('Water plan confirmed', '确认用水安排', 'Screen 1 short label'),
 'DB.F.PRE.1.short': ('Sea-chest signed off', '海底门签结', 'Screen 1 short label'), 'DB.F.PRE.2.short': ('Hold 2 secured', '2 号货舱加固', 'Screen 1 short label'),
 'DB.F.PRE.3.short': ('No mandatory assignment', '无需强制派工', 'Screen 1 short label'),
 # what each link in the Screen 3 graphs means (fixture edges; the fixture's English developer note is kept as data)
 'DB.REL.outer_reassign.ref_report': ('Sam’s Day 23 chalk line made the change visible. It did not cause the crate to move.', 'Sam 第 23 天画的粉笔线让变化看得出来，但它不是货箱移动的原因。', 'Screen 3 link'),
 'DB.REL.outer_reassign.report_noon': ('Sam’s 10:30 report was the new information at the noon decision.', 'Sam 10:30 的报告是正午决定时的新信息。', 'Screen 3 link'),
 'DB.REL.outer_reassign.open_noon': ('The Hold 2 support was still waiting for tool securing, and only Marek could do that work.', '2 号货舱支架仍待工具加固，而这项工作只有 Marek 能做。', 'Screen 3 link'),
 'DB.REL.outer_reassign.noon_h2': ('After the reassignment, Marek tool-secured the Hold 2 support by 17:30.', '改派后，Marek 在 17:30 前完成了 2 号货舱支架的工具加固。', 'Screen 3 link'),
 'DB.REL.outer_reassign.noon_sc': ('The filter stage was signed at 14:00. The cooling-flow check had not started and was postponed.', '滤网阶段在 14:00 签结。冷却水流检查尚未开始，被推迟了。', 'Screen 3 link (deferred, not interrupted)'),
 'DB.REL.outer_reassign.sc_lock': ('The sea-chest work was still open at its deadline, so on Day 25 Marek had to take it.', '海底门剩余工作到期仍未完成，第 25 天 Marek 必须接手。', 'Screen 3 link'),
 'DB.REL.inner_recovered_water.hold_forecast': ('Holding overnight used time, which pushed back the remaining passage forecast.', '跨夜待航耗去了时间，剩余航程的预测随之后延。', 'Screen 3 link'),
 'DB.REL.inner_recovered_water.transit_forecast': ('The actual crossing on Day 25 became the starting point of the new forecast.', '第 25 天的实际通过时间成为新预测的起点。', 'Screen 3 link'),
 'DB.REL.inner_recovered_water.forecast_normal': ('With the longer forecast, the original plan was projected to leave less than the reserve target.', '预测拉长后，原用水计划预计低于储备目标。', 'Screen 3 link (projection)'),
 'DB.REL.inner_recovered_water.forecast_wider': ('Postponing the spare-box cleaning was projected to keep the reserve target.', '推迟备用周转箱清洗，预计可以守住储备目标。', 'Screen 3 link (projection)'),
 'DB.REL.inner_recovered_water.wider_chosen': ('It was the only workable plan, and you confirmed it.', '这是唯一可行的方案，你确认了它。', 'Screen 3 link'),
 'DB.REL.inner_recovered_water.chosen_clean': ('The cleaning was postponed, not cancelled: it still has to be done.', '清洗只是推迟，并未取消，之后仍要完成。', 'Screen 3 link'),
 'DB.REL.outer_prevention.early_free': ('Both technical jobs were signed off before their deadline, so no mandatory assignment applied on Day 25.', '两项技术维修都在期限前签结，第 25 天因此没有强制派工。', 'Screen 3 link'),
 'DB.REL.outer_prevention.free_options': ('With no mandatory assignment, Marek’s Day 25 shift could go to any work he was qualified for.', '没有强制派工，Marek 第 25 天的班次可以安排给他能胜任的任何工作。', 'Screen 3 link'),
}
for i, (en, zh, note) in NEW.items():
    assert i not in S, i
    S[i] = {'en': en, 'zh': zh, 'when': 'Mockup V0.2 presentation', 'basis': 'NEW in V0.2 (addendum; needs final bilingual review): ' + note}
    log.append({'id': i, 'kind': 'new', 'why': note, 'en': en, 'zh': zh})
d['version'] = '1.2-reconciled'; d['status'] = 'Reconciled 2026-12-08: V1.1 baseline + Gemini V2 style where V1.1 made no targeted change + corrections + V0.2 addendum (not owner-approved)'
json.dump(d, open(P, 'w'), ensure_ascii=False, indent=1); json.dump(log, open(B + '/recon/debrief_v12_changes.json', 'w'), ensure_ascii=False, indent=1)
print(len(S), sum(1 for x in log if x['kind'] == 'new'), sum(1 for x in log if x['kind'] == 'correction'))
