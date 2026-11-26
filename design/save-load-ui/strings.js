/* Save/Load stage 4 · U0 static interface design: the proposed wording, English and Simplified Chinese.
   DESIGN PREVIEW ONLY. Nothing here is read by the game. Each entry: [English, Chinese, where it is shown,
   what it must tell the player, the technical state or reason it stands for].
   Existing game strings that the frames reuse unchanged (start card, HUD, Settings) are at the end, marked EXISTING. */
window.SV_STRINGS = {
  // ── Start card: a saved voyage ──
  sum_kicker:      ['Saved voyage', '已保存的航程', 'U0-02, 04', 'Heading of the saved-voyage summary', 'boot: resume'],
  sum_day:         ['Day {d}', '第 {d} 天', 'U0-02, 04', 'Voyage day of the saved checkpoint', 'cursor.day'],
  sum_time:        ['{t} ST', '船时 {t}', 'U0-02, 04', 'Ship time of the saved checkpoint (never the real time)', 'cursor.ship_time'],
  sum_route:       ['Route: {r}', '航线：{r}', 'U0-02', 'The committed route; shown only once one is committed', 'cursor.route'],
  sum_saved:       ['Saved on this device · {date}, {time}', '保存在本设备 · {date} {time}', 'U0-02, 04', 'The real date and time of the save, kept apart from ship time', 'meta.saved_at'],
  btn_continue:    ['Continue Voyage', '继续航程', 'U0-02, 04', 'Primary action: resume the saved voyage', 'VoyageSave.resume()'],
  btn_new:         ['New Game', '新游戏', 'U0-02, 04, 05', 'Secondary action: opens the confirmation, replaces nothing by itself', 'opens U0-03'],
  btn_continuing:  ['Opening your voyage…', '正在打开航程…', 'Restore · step 1', 'Continue was pressed; the saved state is being installed', 'resume() called, before voyage:restored'],

  // ── New Game confirmation ──
  ng_title:        ['Start a new voyage?', '开始新的航程？', 'U0-03', 'Title of the confirmation', 'newGame() not yet called'],
  ng_body:         ['Your saved voyage will be replaced. This cannot be undone.', '已保存的航程会被替换，无法恢复。', 'U0-03 · healthy save', 'A healthy save is replaced and is not kept', 'class null; kept: false'],
  ng_body_what:    ['Replaces: Day {d} · {t} ST · saved {date}, {time}', '将被替换：第 {d} 天 · 船时 {t} · {date} {time} 保存', 'U0-03 · healthy save', 'Says exactly which voyage is replaced', 'boot record display fields'],
  ng_body_refused: ['The save that could not be opened will first be set aside on this device. If it cannot be set aside, nothing is replaced.', '打不开的那份存档会先在本设备上另存一份。如果另存不成功，就什么都不会替换。', 'U0-03 · refused save', 'Promises the copy only as a step that must succeed first', 'class INCOMPATIBLE / INVALID → northlight.save.kept'],
  ng_body_damaged: ['The damaged save data will be replaced. It cannot be opened by this or any version.', '损坏的存档数据会被替换。它在任何版本中都无法打开。', 'U0-03 · damaged save', 'Damaged data is not kept: say so plainly', 'class DAMAGE; kept: false'],
  ng_cancel:       ['Cancel', '取消', 'U0-03', 'Safe default; has focus when the dialog opens', '{ confirm: false }'],
  ng_go:           ['Replace and start new', '替换并开始新航程', 'U0-03', 'Explicit destructive confirmation', 'newGame({ confirm: true })'],
  ng_kept_failed_h:['Nothing was replaced', '没有替换任何内容', 'U0-03 · result', 'The old save could not be set aside, so New Game did not go ahead', 'KEPT_WRITE_FAILED'],
  ng_kept_failed:  ['The old save could not be set aside on this device, so it was left exactly as it was.', '旧存档没能在本设备上另存，所以原样保留。', 'U0-03 · result', 'Never claim a copy was kept when it was not', 'KEPT_WRITE_FAILED'],
  ng_changed_h:    ['This save has changed', '这份存档已经变了', 'U0-03 · result', 'Another tab changed the saved voyage after this page opened', 'STALE_WRITER / VOYAGE_REPLACED / ADVANCED_ELSEWHERE'],
  ng_changed:      ['The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current save.', '这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入以查看现在的存档。', 'U0-03 · result', 'New Game was confirmed for a head that is no longer the head', 'newGame() refused'],
  ng_notwritten_h: ['The new voyage was not started', '新航程没有开始', 'U0-03 · result (no separate frame: same card as 03d)', 'The replacement was definitely not written; the old save stands', 'HEAD_WRITE_FAILED'],
  ng_notwritten:   ['Nothing was replaced. You can try again.', '没有替换任何内容。你可以再试一次。', 'U0-03 · result', '', 'HEAD_WRITE_FAILED'],
  btn_reload:      ['Reload', '重新载入', 'U0-03 result, U0-10', 'Reload the page', 'location.reload()'],

  // ── Start card: an earlier checkpoint was recovered ──
  rec_h:           ['Your latest save could not be used', '最近一次存档无法使用', 'U0-04', 'The newest save is damaged', 'boot: resume, recovered: true'],
  rec_p:           ['An earlier checkpoint of the same voyage is available. Progress made after it cannot be brought back.', '同一段航程里较早的一个存档点可以使用。在那之后的进度无法找回。', 'U0-04', 'Continue is offered; no promise about the lost progress', 'fallback to the earlier generation'],

  // ── Start card: the save cannot be continued ──
  bad_h:           ['This saved voyage cannot be continued', '这段已保存的航程无法继续', 'U0-05', 'Heading shared by every refusal', 'boot: fresh, exists: true'],
  bad_damaged:     ['The save data on this device is damaged and cannot be opened.', '本设备上的存档数据已损坏，无法打开。', 'U0-05 · damaged', 'Both copies are unusable', 'DAMAGE · NO_USABLE_GENERATION'],
  bad_head:        ['Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded.', '本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。', 'U0-05 · record missing', 'Fail-closed head policy, in plain words', 'DAMAGE · HEAD_MISSING / HEAD_UNREADABLE'],
  bad_newer:       ['This voyage was saved by a newer version of Northlight. This version cannot open it.', '这段航程是由更新版本的 Northlight 保存的，当前版本无法打开。', 'U0-05 · newer version', 'Not a fault of the save', 'INCOMPATIBLE · SAVE_VERSION_NEWER'],
  bad_invalid:     ['The saved voyage did not pass this version’s checks, so it was not opened.', '这份存档没有通过当前版本的检查，因此没有打开。', 'U0-05 · invalid state', 'Refused before anything was applied', 'INVALID · WORLD_INVALID / ENVELOPE_*'],
  bad_content:     ['The saved voyage refers to something this version of the game does not have, so it was not opened.', '这份存档用到了当前版本里没有的内容，因此没有打开。', 'U0-05 · unknown content', 'No other scene is shown in its place', 'INVALID_RECORD (unknown id)'],
  bad_refused:     ['Continue did not work: the saved voyage could not be restored. Nothing was changed, and you are back at the start.', '“继续航程”没有成功：这段航程无法恢复。没有改动任何内容，现在回到了开始页。', 'U0-05 · after Continue', 'The page reloaded once after a refused restore', 'RESUME_REFUSED'],
  bad_kept:        ['Your save has not been deleted or changed.', '你的存档没有被删除，也没有被改动。', 'U0-05', 'Closing line of every refusal', 'slot bytes untouched'],
  bad_next:        ['To play, start a new game. You will be asked to confirm first.', '要开始游玩，请开始新游戏。开始前会先请你确认。', 'U0-05', 'The one safe path forward', 'opens U0-03'],

  // ── Start card: storage unavailable ──
  nostore_h:       ['Progress cannot be saved right now', '现在无法保存进度', 'U0-06', 'Storage is unavailable in this browser', 'STORAGE_UNAVAILABLE'],
  nostore_p:       ['This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed.', '当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。', 'U0-06', 'Play is not blocked; no Continue is offered', 'probe write failed'],

  // ── Settings: Save Game ──
  set_progress:    ['Progress', '进度', 'U0-07, 08', 'Label of the row', ''],
  set_save:        ['Save Game', '保存游戏', 'U0-07, 08', 'Manual save', "VoyageSave.request('manual')"],
  set_auto:        ['The game also saves by itself at safe points in the voyage.', '航程中到了安全的节点，游戏也会自动保存。', 'U0-07, 08', 'Brief explanation of autosave', ''],
  st_saved:        ['Saved', '已保存', 'U0-07, 09', 'The game is exactly what is saved', 'SAVED'],
  st_saved_at:     ['Day {d} · {t} ST · saved {when}', '第 {d} 天 · 船时 {t} · {when} 保存', 'U0-07', 'Last successfully saved checkpoint and real time', 'status().saved + saved_at'],
  st_unsaved:      ['Not saved yet', '尚未保存', 'U0-07, 09', 'Nothing has been saved in this voyage yet', 'UNSAVED'],
  st_unsaved_p:    ['The first save is made at the first safe point.', '到第一个安全节点时会进行第一次保存。', 'U0-07', '', 'UNSAVED'],
  st_deferred:     ['Will save at the next safe point', '将在下一个安全节点保存', 'U0-08, 09', 'A save is waiting for a checkpoint', 'DEFERRED'],
  st_saving:       ['Saving…', '正在保存…', 'U0-09', 'A save is being written', 'PUBLISHING'],
  st_failed:       ['Not saved', '未保存', 'U0-09', 'The last save did not succeed', 'FAILED'],
  st_failed_p:     ['The last save did not succeed. Your earlier save is still there. The game will try again at the next safe point.', '最近一次保存没有成功。之前的存档仍然保留。到下一个安全节点时，游戏会再试一次。', 'U0-09 · Settings', 'Failure stays visible until a save succeeds', 'FAILED (any reason)'],
  st_failed_full:  ['This browser has no room left for the save.', '浏览器已经没有空间存放存档。', 'U0-09 · Settings', 'Plain reason for a quota failure', 'SLOT_WRITE_EXCEPTION'],
  st_failed_keep:  ['The saved voyage on this device could not be checked, so nothing was written over it. Reload to return to the last save that can be opened.', '无法确认本设备上已保存的航程是否完好，因此没有覆盖它。重新载入后，会回到最近一份还能打开的存档。', 'U0-09 · Settings', 'In-session damage: refusal, not repair', 'KEPT_GENERATION_* / HEAD_MISSING / HEAD_UNREADABLE'],
  st_retry:        ['Try again', '再试一次', 'U0-09 · Settings', 'Retry the save now', "VoyageSave.request('manual')"],
  st_off:          ['Not saving', '未在保存', 'U0-09', 'Saving is off for this page', 'DISABLED'],
  st_off_store:    ['This browser is not letting the game store anything. Progress on this page is not saved.', '当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。', 'U0-09 · Settings', '', 'DISABLED · STORAGE_UNAVAILABLE'],
  st_off_refused:  ['A save on this device could not be opened and has been left untouched. Progress on this page is not saved.', '本设备上有一份打不开的存档，已原样保留。这个页面上的进度不会保存。', 'U0-09 · Settings', '', 'DISABLED · EXISTING_SAVE_UNUSABLE'],
  st_stale:        ['Saving has stopped', '已停止保存', 'U0-09, 10', 'This page is a stale writer', 'STALE'],
  ind_saved:       ['Saved', '已保存', 'U0-09 · HUD', 'Brief confirmation after a successful save', 'save_published'],
  ind_continue:    ['Continuing from Day {d} · {t} ST', '从第 {d} 天 · 船时 {t} 继续', 'Restore · steps 2–4', 'Shown while the scene is rebuilt; does not claim the restore is complete', 'voyage:restored (state installed)'],

  // ── Settings: Save Game unavailable (plain reasons) ──
  why_talk:        ['A conversation is in progress.', '对话正在进行。', 'U0-08', '', 'CONVERSATION; BUSY / LIST_RUNNING during dialogue or a choice'],
  why_choice:      ['Make your choice first.', '请先作出选择。', 'U0-08', '', 'BUSY / LIST_RUNNING with choices shown (needs U1: no separate code today)'],
  why_scene:       ['Wait for the scene to settle.', '请等这一幕结束。', 'U0-08', '', 'BUSY / LIST_RUNNING / TITLE'],
  why_confirm:     ['Finish or cancel this decision first.', '请先完成或取消这项决定。', 'U0-08', '', 'SHEET_OPEN (confirmation)'],
  why_board:       ['Confirm or close the planning board first. A plan that is not confirmed is not saved.', '请先确认或关闭计划板。没有确认的计划不会保存。', 'U0-08', 'Drafts are never saved', 'BOARD_OPEN'],
  why_replay:      ['Finish this step of the replay first.', '请先完成回放的这一步。', 'U0-08', '', 'GUIDED_REPLAY / MEMORY_SCENE'],
  why_settle:      ['The day is being settled.', '正在结算这一天。', 'U0-08', '', 'transaction or handoff in progress (synchronous; needs U1 to be observable)'],
  why_endcard:     ['The day has ended and is already saved. Go on to the next day to continue.', '这一天已经结束，并且已经保存。请进入下一天继续。', 'U0-08', '', 'END_CARD'],
  why_other:       ['The game cannot be saved at this moment.', '现在无法保存游戏。', 'U0-08', 'Fallback for any other restriction', 'any other NOT_AT_CHECKPOINT reason'],
  why_then:        ['It will save by itself at the next safe point.', '到下一个安全节点时会自动保存。', 'U0-08', 'Follows every reason except the planning board and the end card', 'request stays pending'],

  // ── Stale writer ──
  stale_adv_p:     ['This voyage was continued in another tab or window. This page can no longer save, and nothing done here from now on will be kept.', '这段航程已在另一个标签页或窗口里继续。这个页面不能再保存，从现在起在这里做的一切都不会保留。', 'U0-10', '', 'STALE · ADVANCED_ELSEWHERE'],
  stale_rep_p:     ['A new voyage was started in another tab or window. This page can no longer save, and nothing done here from now on will be kept.', '另一个标签页或窗口里已经开始了新的航程。这个页面不能再保存，从现在起在这里做的一切都不会保留。', 'U0-10', '', 'STALE · VOYAGE_REPLACED'],
  stale_last:      ['Last saved from this page: Day {d} · {t} ST', '这个页面最后一次保存：第 {d} 天 · 船时 {t}', 'U0-10', 'What reloading gives up', 'status().saved'],
  stale_reload:    ['Reload and leave this page’s progress', '重新载入，放弃此页面的进度', 'U0-10', 'The action says what it discards', 'location.reload()'],
  stale_reload_p:  ['Reloading opens the voyage as it is now saved. Anything done on this page since its last save is lost.', '重新载入后，会打开现在保存着的航程。这个页面自上次保存以来所做的一切都会丢失。', 'U0-10', '', ''],

  // ── Uncertain New Game ──
  ngu_h:           ['The new voyage could not be confirmed', '无法确认新航程是否已经建立', 'U0-11', 'Neither success nor failure', 'NEW_GAME_UNCERTAIN'],
  ngu_p:           ['The game tried to replace your saved voyage, but could not read back whether that happened. Your earlier save may still be there, or the new voyage may already have replaced it.', '游戏刚才尝试替换已保存的航程，但没能读回结果。之前的存档可能还在，也可能已经被新航程替换。', 'U0-11', '', 'head written or not: unknown'],
  ngu_p2:          ['Nothing else is saved until this is checked.', '在核对清楚之前，不会保存任何其他内容。', 'U0-11', 'Ordinary saving is frozen', 'publish() / durable() refuse'],
  ngu_check:       ['Check again', '重新核对', 'U0-11', 'Reconciles the SAME pending replacement; never a second New Game', 'newGame({ confirm: true }) with W.ng set'],
  ngu_still:       ['Still could not be checked. Try again in a moment.', '仍然无法核对。请稍后再试。', 'U0-11 · after a retry', '', 'NEW_GAME_UNCERTAIN again'],

  // ── Formal timed playtest (facilitator side) ──
  pt_label:        ['Facilitator · formal timed playtest', '主持人填写 · 正式计时测试', 'U0-12', 'Facilitator control, in the facilitator line of the start card', "sessionStorage 'northlight.playtest'"],
  pt_off:          ['Off', '关', 'U0-12', '', ''],
  pt_on:           ['On for this tab', '本标签页开启', 'U0-12', 'Tab-scoped', ''],
  pt_note:         ['Formal timed playtest · this tab only. Saving and Continue are off. A saved voyage on this device is not read or changed.', '正式计时测试 · 仅限本标签页。保存和“继续航程”已关闭。本设备上已保存的航程不会被读取或改动。', 'U0-12', 'Research-facing line, mono style, apart from the player card', 'saving: FORMAL_PLAYTEST'],
  pt_set:          ['Saving is off for this session.', '本次游玩不保存进度。', 'U0-12 · Settings', 'What the player sees in Settings during a playtest', 'DISABLED · FORMAL_PLAYTEST'],

  // ── Facilitator only: the research run record (never shown to players) ──
  rr_label:        ['Run record', '游玩记录', 'Facilitator tools', 'Row label in Settings → Facilitator tools', 'status().outbox'],
  rr_none:         ['none owed', '无待写记录', 'Facilitator tools', '', 'NONE'],
  rr_written:      ['written', '已写入', 'Facilitator tools', '', 'WRITTEN'],
  rr_pending:      ['waiting for the save that owes it', '等待对应的存档发布', 'Facilitator tools', '', 'PENDING · NOT_PUBLISHED'],
  rr_failed:       ['not written', '未写入', 'Facilitator tools', 'Followed by the raw reason code, for the facilitator', 'FAILED · <reason>'],
  rr_note:         ['The player’s save is not affected.', '玩家的存档不受影响。', 'Facilitator tools', 'A run-record failure is never shown as a save failure', '']
};
/* EXISTING strings reused unchanged (content/meta.js, content/day23*.js, telemetry.js): start card text, "Meet Your Crew" /
   认识你的船员, HUD labels, Settings / 设置, Close / 关闭, the Settings rows, "Facilitator · participant code" / 主持人填写 · 参与者编号. */
