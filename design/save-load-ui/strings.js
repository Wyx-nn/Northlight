/* Save/Load stage 4 · U0 static interface design, revision 2 (product-owner decisions of 27 Nov 2026).
   The proposed wording, English and Simplified Chinese. DESIGN PREVIEW ONLY: nothing here is read by the game.
   Each entry: [English, Chinese, where it is shown, what it must tell the player, the technical state or reason].
   Chinese terms fixed by the product owner: 继续航程 · 开始新航程 · 保存进度 · 航程进度 · 保存点 · 进度未保存 ·
   保留原有存档 · 正式计时试玩. Existing game strings reused unchanged are listed at the end. */
window.SV_STRINGS = {
  // ── Start card: text changed in the preview only (production copy changes are U1) ──
  start_when:      ['July 1998', '1998 年 7 月', 'Start card', 'The date line, without the voyage day', 'replaces "July 1998 · Day 22 of the voyage"'],
  start_mission:   ['Your story begins on Day 22 of the voyage. Your mission is to deliver medical and scientific supplies to Northlight Research Station by Day 28, 07:30 ST.', '故事从航程第 22 天开始。你的任务是在第 28 天船时 07:30 前，将医疗与科研物资送达 Northlight 研究站。', 'Start card · Your mission', 'Says where the story starts, apart from any saved progress', 'approved wording'],

  // ── Start card: a saved voyage ──
  sum_kicker:      ['Saved voyage', '已保存的航程', 'U0-02, 04', 'Heading of the saved-voyage summary', 'boot: resume'],
  sum_day:         ['Day {d}', '第 {d} 天', 'U0-02, 04', 'Voyage day of the saved checkpoint', 'cursor.day'],
  sum_time:        ['{t} ST', '船时 {t}', 'U0-02, 04', 'Ship time of the saved checkpoint (never the real time)', 'cursor.ship_time'],
  sum_route:       ['Route: {r}', '航线：{r}', 'U0-02', 'The committed route; shown only once one is committed', 'cursor.route'],
  sum_saved:       ['Last saved {date}, {time}', '上次保存：{date} {time}', 'U0-02, 04', 'The full local date and time of the save, apart from ship time', 'meta.saved_at'],
  btn_continue:    ['Continue Voyage', '继续航程', 'U0-02, 04', 'Primary action: resume the saved voyage', 'VoyageSave.resume()'],
  btn_new:         ['New Game', '开始新航程', 'U0-02, 04, 05', 'Opens the confirmation; replaces nothing by itself', 'opens U0-03'],
  btn_continuing:  ['Opening your voyage…', '正在打开航程…', 'Restore · step 1', 'Continue was pressed; the saved state is being installed', 'resume() called, before voyage:restored'],

  // ── New Game confirmation ──
  ng_title:        ['Start a new voyage?', '开始新航程？', 'U0-03', 'Title of the confirmation', 'newGame() not yet called'],
  ng_body:         ['Your saved voyage will be replaced. This cannot be undone.', '已保存的航程会被替换，无法恢复。', 'U0-03 · healthy save', 'A healthy save is replaced and is not kept', 'class null; kept: false'],
  ng_body_what:    ['Replaces: Day {d} · {t} ST · last saved {date}, {time}', '将被替换：第 {d} 天 · 船时 {t} · 上次保存 {date} {time}', 'U0-03 · healthy save', 'Says exactly which voyage is replaced', 'boot record display fields'],
  ng_body_cannot:  ['This version of Northlight cannot safely restore the existing save. Starting a new voyage will replace it, and it will no longer be available to continue.', '当前版本的 Northlight 无法安全恢复这份存档。开始新航程将替换原有存档，之后将无法继续原来的航程。', 'U0-03 · refused or damaged save', 'Only what is established: THIS version cannot safely restore it', 'class DAMAGE / INCOMPATIBLE / INVALID'],
  ng_body_kept:    ['Before it is replaced, a copy of the existing save is set aside on this device. If the copy cannot be made, nothing is replaced. The copy cannot be opened from the game.', '替换之前，会先在本设备上保留一份原有存档的副本。如果副本没能保留，就不会替换任何内容。这份副本无法在游戏里打开。', 'U0-03 · incompatible or invalid save', 'The kept copy is conditional and is not selectable', 'northlight.save.kept (INCOMPATIBLE / INVALID only)'],
  ng_cancel:       ['Cancel', '取消', 'U0-03', 'Safe default; has focus when the dialog opens', '{ confirm: false }'],
  ng_go:           ['Replace and start new', '替换并开始新航程', 'U0-03', 'Explicit destructive confirmation', 'newGame({ confirm: true })'],
  ng_kept_failed_h:['Nothing was replaced', '没有替换任何内容', 'U0-03 · result', 'The copy could not be made, so New Game did not go ahead', 'KEPT_WRITE_FAILED'],
  ng_kept_failed:  ['A copy of the existing save could not be set aside on this device, so the save was left exactly as it was.', '没能在本设备上保留原有存档的副本，所以存档原样未动。', 'U0-03 · result', 'Never claim a copy was kept when it was not', 'KEPT_WRITE_FAILED'],
  ng_notwritten_h: ['The new voyage was not started', '新航程没有开始', 'U0-03 · result (same card as "Nothing was replaced")', 'The replacement was definitely not written', 'HEAD_WRITE_FAILED'],
  ng_notwritten:   ['Nothing was replaced. You can try again.', '没有替换任何内容。你可以再试一次。', 'U0-03 · result', '', 'HEAD_WRITE_FAILED'],
  ng_changed_h:    ['This save has changed', '这份存档已经变了', 'U0-03 · result', 'Another tab changed the saved voyage after this page opened', 'STALE_WRITER / VOYAGE_REPLACED / ADVANCED_ELSEWHERE'],
  ng_changed:      ['The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current start screen.', '这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入，查看当前的开始页。', 'U0-03 · result', '', 'newGame() refused'],
  btn_reload:      ['Reload', '重新载入', 'U0-03 result, U0-09', 'Reload the page', 'location.reload()'],

  // ── Start card: an earlier save point was recovered ──
  rec_h:           ['The latest save point could not be loaded', '最近的保存点无法载入', 'U0-04', '', 'boot: resume, recovered: true'],
  rec_p:           ['An earlier save point of the same voyage is available. Progress made after it is not included in the recovered save.', '同一段航程里较早的一个保存点可以使用。在它之后的进度不包含在这份恢复出来的存档里。', 'U0-04', 'No claim that later data was destroyed, no promise to bring it back', 'readable-head fallback'],

  // ── Start card: the save cannot be continued ──
  bad_h:           ['This saved voyage cannot be continued', '这段已保存的航程无法继续', 'U0-05', 'Heading shared by every refusal', 'boot: fresh, exists: true'],
  bad_damaged:     ['This version of Northlight cannot safely restore the save on this device: the save data is damaged.', '当前版本的 Northlight 无法安全恢复本设备上的存档：存档数据已损坏。', 'U0-05 · damaged', '', 'DAMAGE · NO_USABLE_GENERATION'],
  bad_head:        ['Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded.', '本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。', 'U0-05 · record missing', 'Fail-closed head policy, in plain words', 'DAMAGE · HEAD_MISSING / HEAD_UNREADABLE'],
  bad_newer:       ['This voyage was saved by a newer version of Northlight. This version cannot restore it.', '这段航程是由更新版本的 Northlight 保存的，当前版本无法恢复。', 'U0-05 · newer version', '', 'INCOMPATIBLE · SAVE_VERSION_NEWER'],
  bad_invalid:     ['The save did not pass this version’s checks, so it was not restored.', '这份存档没有通过当前版本的检查，因此没有恢复。', 'U0-05 · invalid state', '', 'INVALID · WORLD_INVALID / ENVELOPE_*'],
  bad_content:     ['The save refers to something this version of the game does not have, so it was not restored.', '这份存档用到了当前版本里没有的内容，因此没有恢复。', 'U0-05 · unknown content', 'No other scene is shown in its place', 'INVALID_RECORD (unknown id)'],
  bad_refused:     ['Continue Voyage did not work: the save could not be restored. Nothing was changed, and you are back at the start.', '“继续航程”没有成功：这份存档无法恢复。没有改动任何内容，现在回到了开始页。', 'U0-05 · after Continue', 'The page reloaded once after a refused restore', 'RESUME_REFUSED'],
  bad_kept:        ['The existing save has not been deleted or changed.', '原有存档没有被删除，也没有被改动。', 'U0-05', 'Closing line of every refusal', 'slot bytes untouched'],
  btn_nosave:      ['Play Without Saving', '不保存进度，直接游玩', 'U0-05', 'Starts a session that keeps the existing save and saves nothing', 'Start on a fresh page with saving DISABLED · EXISTING_SAVE_UNUSABLE'],
  bad_choice_new:  ['New Game replaces the existing save, after you confirm.', '“开始新航程”会在你确认之后替换原有存档。', 'U0-05', 'What the first action does', 'opens U0-03'],
  bad_choice_keep: ['Play Without Saving keeps the existing save. Progress in that session is not saved.', '“不保存进度，直接游玩”会保留原有存档；这次游玩的进度不会保存。', 'U0-05', 'What the second action does', 'existing stage 3 behaviour'],

  // ── Start card: storage unavailable ──
  nostore_h:       ['Progress cannot be saved right now', '现在无法保存进度', 'U0-06', 'Storage is unavailable in this browser', 'STORAGE_UNAVAILABLE'],
  nostore_p:       ['This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed.', '当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。', 'U0-06', 'Play is not blocked; no Continue is offered', 'probe write failed'],

  // ── Settings: the Progress block ──
  set_progress:    ['Progress', '航程进度', 'U0-07, 08', 'Label of the row', ''],
  set_save:        ['Save Game', '保存进度', 'U0-07, 08', 'Manual save', "VoyageSave.request('manual')"],
  set_auto:        ['The game will try to save automatically at the next available checkpoint.', '游戏将在下一个可保存的时机尝试自动保存。', 'U0-07, 08', 'The one line about autosave; promises an attempt, not a result', ''],
  st_saved:        ['Saved', '已保存', 'U0-07, 09', 'The game is exactly what is saved', 'SAVED'],
  st_last:         ['Last saved: Day {d} · {t} ST · {when}', '上次保存：第 {d} 天 · 船时 {t} · {when}', 'U0-07, 08, 09', 'The last save that succeeded: ship time, then real time', 'status().saved + saved_at'],
  st_unsaved:      ['Not saved yet', '尚未保存', 'U0-07', 'Nothing has been saved in this voyage yet', 'UNSAVED'],
  st_changed:      ['Changes since the last save', '上次保存后有新的进度', 'U0-08', 'The game has moved on since the last save; says nothing about a future save', 'DEFERRED (pending)'],
  st_failed:       ['Progress not saved', '进度未保存', 'U0-08, 09', 'The last save did not succeed', 'FAILED'],
  st_failed_p:     ['The last save did not succeed. Your earlier save is still there.', '最近一次保存没有成功。之前的存档仍然保留。', 'U0-09 · Settings', 'Failure stays visible until a save succeeds', 'FAILED (any reason)'],
  st_failed_full:  ['This browser has no room left for the save.', '浏览器已经没有空间存放存档。', 'U0-09 · Settings', 'Plain reason for a quota failure', 'SLOT_WRITE_EXCEPTION'],
  st_failed_keep:  ['The save on this device could not be checked, so nothing was written over it. Reloading returns to the start screen and whatever save can still be restored; progress since then is lost.', '无法确认本设备上的存档是否完好，因此没有覆盖它。重新载入会回到开始页，以及当时仍能恢复的存档；在那之后的进度会丢失。', 'U0-09 · Settings', 'In-session damage: refusal, not repair', 'KEPT_GENERATION_* / HEAD_MISSING / HEAD_UNREADABLE'],
  st_retry:        ['Try again', '再试一次', 'U0-09 · Settings', 'Retry the save now (only where a save is possible)', "VoyageSave.request('manual')"],
  st_off:          ['Not saving', '未在保存', 'U0-09', 'Saving is off for this page', 'DISABLED'],
  st_off_store:    ['This browser is not letting the game store anything. Progress on this page is not saved.', '当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。', 'U0-09 · Settings', '', 'DISABLED · STORAGE_UNAVAILABLE'],
  st_off_refused:  ['You chose to play without saving. The existing save is kept as it was; progress on this page is not saved.', '你选择了不保存进度直接游玩。原有存档保持原样；这个页面上的进度不会保存。', 'U0-05 → Settings', 'The non-saving session, stated in Settings', 'DISABLED · EXISTING_SAVE_UNUSABLE'],
  st_stale:        ['Saving has stopped', '已停止保存', 'U0-09, 10', 'This page is a stale writer', 'STALE'],
  ind_saved:       ['Saved', '已保存', 'U0-09 · HUD', 'Brief confirmation of a verified autosave', 'save_published (auto)'],
  ind_saved_manual:['Progress saved', '进度已保存', 'U0-09 · HUD', 'Clear confirmation of a manual save that was verified', 'save_published (manual)'],
  ind_pending:     ['Will try to save at the next checkpoint', '将在下一个可保存的时机尝试保存', 'U0-09 · HUD', 'Only if a manual request was really accepted and then deferred', "request('manual') → DEFERRED, pending"],
  ind_continue:    ['Continuing from Day {d} · {t} ST', '从第 {d} 天 · 船时 {t} 继续', 'Restore · steps 2–4', 'Shown while the scene is rebuilt; does not claim the restore is complete', 'voyage:restored (state installed)'],

  // ── Settings: Save Game unavailable. One sentence per existing reason code ──
  why_busy:        ['Wait until the current scene or interaction finishes.', '请等待当前场景或互动结束。', 'U0-08', '', 'BUSY / LIST_RUNNING / TITLE'],
  why_talk:        ['Wait until the conversation finishes.', '请等待对话结束。', 'U0-08', '', 'CONVERSATION'],
  why_sheet:       ['Finish or close the current interaction first.', '请先完成或关闭当前操作。', 'U0-08', '', 'SHEET_OPEN'],
  why_board:       ['Unconfirmed plans are not saved.', '尚未确认的计划不会保存。', 'U0-08', 'Drafts are never saved', 'BOARD_OPEN'],
  why_replay:      ['Finish the current part of the replay first.', '请先完成回放的当前部分。', 'U0-08', '', 'GUIDED_REPLAY / MEMORY_SCENE'],
  why_endcard:     ['The day has ended. Manual saving is unavailable at this point.', '当天的航程已结束，当前无法手动保存。', 'U0-08', 'Says nothing about whether the day was saved', 'END_CARD'],
  why_other:       ['Manual saving is unavailable at this point.', '当前无法手动保存。', 'U0-08', 'Fallback for any other restriction', 'any other NOT_AT_CHECKPOINT reason'],

  // ── Stale writer ──
  stale_p:         ['This page can no longer save: the saved voyage was advanced or replaced in another tab or window.', '这个页面不能再保存：已保存的航程已在另一个标签页或窗口里被推进或替换。', 'U0-10', '', 'STALE · ADVANCED_ELSEWHERE / VOYAGE_REPLACED'],
  stale_reload:    ['Reload and lose unsaved progress', '重新载入，放弃未保存的进度', 'U0-10', 'The action says what it discards', 'location.reload()'],
  stale_reload_p:  ['Reloading returns to the start screen and the saved voyage available there. It does not guarantee that the other page’s voyage can be restored. Unsaved progress from this page will be lost.', '重新载入会回到开始页，以及那里可用的已保存航程。这并不保证另一个页面上的航程一定能恢复。这个页面上未保存的进度将会丢失。', 'U0-10', '', ''],

  // ── Uncertain New Game ──
  ngu_h:           ['The new voyage could not be confirmed', '无法确认新航程是否已经建立', 'U0-11', 'Neither success nor failure', 'NEW_GAME_UNCERTAIN'],
  ngu_p:           ['You confirmed a new voyage. The game tried to replace the saved voyage but could not read back whether that happened: the earlier save may still be there, or the new voyage may already have replaced it.', '你已确认开始新航程。游戏尝试替换已保存的航程，但没能读回结果：之前的存档可能还在，也可能已经被新航程替换。', 'U0-11', '', 'head written or not: unknown'],
  ngu_p2:          ['Check and Finish Request continues that same request: it confirms the new voyage if it is already in place, or finishes replacing the save if it is not. Nothing else is saved until then.', '“核对并完成请求”会继续同一次请求：如果新航程已经建立，就予以确认；如果还没有，就完成替换。在此之前不会保存任何其他内容。', 'U0-11', 'Not a read-only check; never a second New Game', 'publish() / durable() refuse meanwhile'],
  ngu_check:       ['Check and Finish Request', '核对并完成请求', 'U0-11', 'Reconciles the SAME pending replacement', 'newGame({ confirm: true }) with W.ng set'],
  ngu_still:       ['It still could not be checked. Try again in a moment.', '仍然无法核对。请稍后再试。', 'U0-11 · after a retry', '', 'NEW_GAME_UNCERTAIN again'],

  // ── Formal timed playtest: facilitator only (Settings → Facilitator tools) ──
  pt_label:        ['Formal timed playtest', '正式计时试玩', 'U0-12 · Facilitator tools', 'Row label', "sessionStorage 'northlight.playtest'; also ?playtest=1"],
  pt_state_off:    ['off in this tab', '本标签页未开启', 'U0-12 · Facilitator tools', '', ''],
  pt_state_on:     ['on in this tab', '本标签页已开启', 'U0-12 · Facilitator tools', '', 'FORMAL_PLAYTEST'],
  pt_turn_on:      ['Turn on and reload', '开启并重新载入', 'U0-12 · Facilitator tools', 'The label says the page reloads', 'sets the tab flag, reloads'],
  pt_turn_off:     ['Turn off and reload', '关闭并重新载入', 'U0-12 · Facilitator tools', '', 'clears the tab flag, reloads'],
  pt_help:         ['For this tab only. The page reloads: do this before the participant starts. While it is on, nothing is saved, Continue Voyage is not offered, and a saved voyage on this device is not read or changed. The participant code does not turn it on.', '仅对本标签页有效。页面会重新载入，请在参与者开始之前操作。开启期间不保存任何进度，不提供“继续航程”，本设备上已保存的航程不会被读取或改动。参与者编号不会开启此模式。', 'U0-12 · Facilitator tools', 'Explains the reload before activation', ''],
  pt_note:         ['Formal timed playtest · this tab only. Saving and Continue Voyage are off. A saved voyage on this device is not read or changed.', '正式计时试玩 · 仅限本标签页。保存进度和“继续航程”已关闭。本设备上已保存的航程不会被读取或改动。', 'U0-12 · start card, facilitator line', 'Research-facing line, mono style, apart from the player card', 'saving: FORMAL_PLAYTEST'],
  pt_set:          ['Saving is off for this session.', '本次游玩不保存进度。', 'U0-12 · Settings', 'What the player sees in Settings during a playtest', 'DISABLED · FORMAL_PLAYTEST'],

  // ── Facilitator only: the research run record (never shown to players) ──
  rr_label:        ['Run record', '游玩记录', 'Facilitator tools', 'Row label', 'status().outbox'],
  rr_none:         ['none owed', '无待写记录', 'Facilitator tools', '', 'NONE'],
  rr_written:      ['written', '已写入', 'Facilitator tools', '', 'WRITTEN'],
  rr_pending:      ['waiting for the save that owes it', '等待对应的存档发布', 'Facilitator tools', '', 'PENDING · NOT_PUBLISHED'],
  rr_failed:       ['not written', '未写入', 'Facilitator tools', 'Followed by the raw reason code, for the facilitator only', 'FAILED · <reason>'],
  rr_note:         ['The player’s save is not affected.', '玩家的存档不受影响。', 'Facilitator tools', 'A run-record failure is never shown as a save failure', '']
};
/* EXISTING strings reused unchanged (content/meta.js, content/day23*.js, telemetry.js): the rest of the start card,
   "Meet Your Crew" / 认识你的船员, the gameplay HUD, Settings / 设置, Close / 关闭, the Settings rows,
   Facilitator tools / 主持人工具, "Facilitator · participant code" / 主持人填写 · 参与者编号. */
