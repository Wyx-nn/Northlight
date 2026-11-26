# Northlight · Save interface · U0 static frames

**Design preview. Not functional. Not yet approved.**
Save/Load stage 4, work package U0, on `main @ 0ba96c0`. Nothing in this folder is loaded by the game. No production file was changed. The preview loads no game script, never calls `VoyageSave`, and reads and writes no storage. The save it shows is made-up example data.

## How to open it

```sh
python -m http.server 8000 --bind 127.0.0.1        # from the repository root
```

Then open `http://127.0.0.1:8000/design/save-load-ui/`. Pick a state on the left; switch language and screen size at the top. Every control inside the mock frame is inert.

| File | What it is |
|---|---|
| `index.html` | Review page: state list, language and screen switches, the mock frame |
| `frame.html`, `frame.js` | The mock game frame for one hard-coded state (`#state=02&lang=en`) |
| `preview.css` | The proposed styles for the new parts (class names start with `sv-`) |
| `strings.js` | The proposed wording, English and Chinese, with meaning and technical state |
| `catalog.js` | The list of mock states and what each is meant to do |
| `shell.js` | Static copies of existing markup (top bar, start card, Settings, one line of dialogue), captured from the game |
| `assets/` | Two stills of existing scene art, captured from the game (Day 22 wheelhouse, Day 23 bridge) |
| `screens/` | Screenshots of the preview: one folder per screen size, and `overview/` |

**About the screenshots.** They were taken from this preview in headless Chromium in a sandbox without internet access, so the game's web fonts (Alegreya, Atkinson Hyperlegible, IBM Plex Mono) did not load and local fallback fonts were used. Layout and wrapping were checked with those fallbacks only. Opened on a machine with internet access, the preview uses the real fonts; line breaks may differ slightly. Real phones were not used.

## 1. The current visual language (audit)

Read from `index.html`, `styles/style.css`, `styles/ui-shell.css`, `styles/chart.css`, `styles/evidence-and-board.css`, and from the running game.

| Element | What the game does today | How the proposal uses it |
|---|---|---|
| Palette | Shell tokens: hull `#12282D`, teal `#213D44`, gold `#EAC48A`, paper `#F3E9D7`, mist `#B1BDB7`, sage `#9CB8A2`, blue `#6D929F`, rust `#C77B67` | No new colour. Gold for the primary action and section headings, sage for "saved", blue for information, rust for problems and the destructive action |
| Type | Serif for titles and the top bar, Atkinson for body and buttons, mono for facilitator and research text | Same roles. The saved-voyage line is serif, like the top bar's "Day 23 · 08:30 ST" |
| Start card | Date line in gold capitals, title, captain line, italic lead, two columns (mission, stakes) with a rule between, one gold-outlined button, a mono facilitator line | Kept whole. New parts sit between the briefing and the facilitator line |
| Buttons | `.btn-primary`: teal fill, 2px gold outline. `.btn.ghost`: same shape, thin outline | Continue is `.btn-primary`. New Game is the ghost form. One new variant, rust-outlined, for the destructive confirmation |
| Confirmation | `.cb-sheet` over a dark veil, card with title, a sentence, buttons at the bottom right | The New Game confirmation is that sheet |
| Settings | `.panel`: rows with a small-capitals label on the left and a control on the right, hairline rules, a "Facilitator tools" disclosure at the bottom | A "Progress" block in the same row form, at the top |
| Top bar | Day and place, timeline, two status items, a group of four labelled buttons, sound, gear | Nothing added to it. The indicator hangs under the gear |
| Feedback | `.cb-toast`, a paper slip at the top centre, used by the planning board | Not used for saving: a slip at every autosave would be too loud |
| Facilitator | Mono type, dashed gold outlines (`.start-pt`, `.chip-test`) | The playtest switch and the run-record row use it, so research controls look unlike player controls |

One existing behaviour matters for the layout: on a phone held sideways (844 × 390) the start card is taller than the screen and the Start button is below the first screen. That is true today, before any change.

## 2. State → interface

| Technical state (Stage 3) | Where it shows | What the player sees | Frames |
|---|---|---|---|
| Boot `fresh`, `NO_SAVE` | Start card | Unchanged | 01 |
| Boot `resume` | Start card | Saved-voyage line, Continue, New Game | 02, 02b |
| Boot `resume`, `recovered` | Start card | Caution notice, then the same | 04 |
| Boot `fresh`, class `DAMAGE` (`NO_USABLE_GENERATION`) | Start card | "Cannot be continued", New Game only | 05a |
| `HEAD_MISSING` / `HEAD_UNREADABLE` | Start card | The same card, fail-closed rule in plain words | 05b |
| Class `INCOMPATIBLE` | Start card | The same card | 05c |
| Class `INVALID` | Start card | The same card | 05d, 05e |
| `RESUME_REFUSED` (after the one reload) | Start card | The same card: Continue did not work | 05f |
| `STORAGE_UNAVAILABLE` | Start card, top bar, Settings | Information notice; Start unchanged; "Not saving" | 06, 09f, 09t |
| `newGame()` not yet confirmed | Sheet | Confirmation; Cancel focused | 03a–03c |
| `KEPT_WRITE_FAILED` | Start card | Nothing was replaced | 03d |
| `STALE_WRITER`, `VOYAGE_REPLACED`, `ADVANCED_ELSEWHERE` from `newGame()` | Start card | The save changed elsewhere; Reload | 03e |
| `NEW_GAME_UNCERTAIN` | Start card | Pending notice; "Check again" only | 11, 11b |
| `SAVED` | Top bar (2 s), Settings | "Saved"; last checkpoint and time | 09a, 07a |
| `UNSAVED` | Settings only | "Not saved yet" | 09c, 07b |
| `DEFERRED` + reason | Settings only | Save Game unavailable, with the reason | 09d, 08a–08i |
| `PUBLISHING` | Top bar | "Saving…" (not normally visible, see section 6) | 09b |
| `FAILED` + reason | Top bar (persistent), Settings | Mark on the gear, "Not saved"; reason and Try again | 09e, 09s, 09u |
| `DISABLED` · `FORMAL_PLAYTEST` | Start card (facilitator line), Settings | Research note; "Saving is off for this session" | 12b, 12c |
| `DISABLED` · `NOT_ENABLED`, `FIXTURE`, `FACILITATOR_START`, `TEST_MODE` | Nowhere for the player | Nothing: these pages never offered saving | — |
| `STALE` | Top bar (persistent), Settings | "Saving has stopped"; reload that names what is lost | 09g, 10a, 10b |
| `resume()` called | Start card | Button reads "Opening your voyage…" | 13a |
| `voyage:restored`, `resume()` still pending | Top bar | "Continuing from Day 23 · 08:30 ST", brief, no overlay | 13b |
| `status().outbox` `FAILED` / `PENDING` | Settings → Facilitator tools | Run-record row, mono, with the raw reason | 14, 14b |

## 3. The frame families

**U0-01 Fresh start.** The current card, unchanged. No save-related text or click.

**U0-02 Existing valid save.** Between the briefing and the buttons, one line set like a ship's log entry: day, ship time, and the route once one is committed. Under it, in smaller grey text, the real date and time of the save, labelled "Saved on this device", so ship time and real time cannot be confused. Continue Voyage is the gold-outlined primary; New Game is the quieter second button. Nothing from the hidden world, no evidence, no ids, no slot.

**U0-03 New Game confirmation.** The existing sheet. Healthy save: "Your saved voyage will be replaced. This cannot be undone.", then which voyage. Refused save: the copy is promised only as a step that must succeed first. Damaged save: says it is not kept. Cancel has focus when the sheet opens. The confirming button is rust-outlined and says what it does. Two result cards: the old save could not be set aside (nothing replaced), and the save changed in another tab (nothing replaced, Reload).

**U0-04 Recovered earlier checkpoint.** A gold-edged notice above the saved-voyage line: the latest save could not be used, an earlier checkpoint is available, later progress cannot be brought back. The saved-voyage line then shows the earlier checkpoint. Continue stays primary. No slots, no generation numbers.

**U0-05 Cannot be continued.** One card for six causes; only the middle sentence changes. Always: "Your save has not been deleted or changed." No Continue. One button, New Game, which opens the confirmation. No other scene is offered.

**U0-06 Storage unavailable.** A blue information notice above the unchanged Start button. Says play still works and that the voyage starts over if the page is closed. No Continue, no dialog.

**U0-07 Settings, Save Game available.** A "Progress" block at the top of Settings: the Save Game button, the status with an icon, the last saved checkpoint with ship time and real time, and one line: "The game also saves by itself at safe points in the voyage."

**U0-08 Settings, Save Game unavailable.** The button stays in place, dashed and dim. Under it the reason in plain words, then "It will save by itself at the next safe point." The planning-board reason says instead that an unconfirmed plan is not saved; the end-of-day reason says the day is already saved.

**U0-09 Autosave feedback.** The compact indicator belongs to the Settings gear, because the gear opens the detail. Success: a small "Saved" label under the gear for about two seconds. Waiting for a safe point, or nothing saved yet: nothing in the top bar. Failure: a small mark on the gear and a "Not saved" label that stay until a save succeeds; no dialog and nothing to acknowledge. Disabled and stale use the same place with their own icon and words.

**U0-10 Stale writer.** Settings says the voyage was continued (or replaced) in another tab, that this page can no longer save, and that nothing done here from now on is kept. Save Game is unavailable. The one action is "Reload and leave this page's progress", with a sentence on what reloading opens and what is lost.

**U0-11 Uncertain New Game.** A gold-edged pending notice: the game tried to replace the save but could not read back whether that happened; nothing else is saved until this is checked. One button, "Check again". No Continue, no New Game, no Start.

**U0-12 Formal timed playtest.** The switch sits in the facilitator line under the participant code, in mono type. When on: the fresh start card, no Continue even if a save exists, and a dashed research note that the saved voyage is not read or changed. The participant code plays no part.

**Restore.** Continue pressed: the button reads "Opening your voyage…" and New Game is gone. Then the start card fades as it does today and the restored scene is simply there. A brief label under the gear says "Continuing from Day 23 · 08:30 ST". There is no loading overlay, so dialogue and choices that the restore itself starts stay usable. A refusal reloads to card 05f.

**Facilitator: run record.** A row in Settings → Facilitator tools: "not written · RUN_RECORD_WRITE_FAILED" and "The player's save is not affected." The Progress block above it still says Saved.

## 4. Component placement and specifications

| Component | Placement | Specification |
|---|---|---|
| Saved-voyage line `.sv-voyage` | Start card, after the briefing, before the buttons | Max width 640px, hairline rule above and below, padding 14/16/12px. Heading in the existing `.start-h` style. Main line serif 17–23px with gold middle dots. Second line 13–15px in mist |
| Actions `.sv-actions` | Under the saved-voyage line | Existing 44px buttons, 12px apart, each at least 168px wide; full width and stacked below 560px |
| Notice `.sv-notice` | Start card: where the lead paragraph was. Settings: under the Progress row | Max width 640px, 1px rule, 3px left edge in the tone colour, 6px radius, 22px line icon, heading 15–17px bold, text 14–16px. Tones: information (blue, circled i), caution (gold, clock-arrow or dashed clock), problem (rust, triangle) |
| Destructive button `.sv-danger` | New Game sheet, right of Cancel | 44px high, 2px rust outline, light rust text, no fill; fills faintly on hover |
| Progress block `.sv-save` | First block of Settings | Existing `.p-row`; status line 14.5px with an 18px icon; help line 13.5px in mist |
| Unavailable Save Game | Same button | 1px dashed outline, dim text, `aria-disabled`, still focusable so the reason can be read |
| Indicator label `.sv-pill` | Under the gear, right end of the bar, over the stage's top strip | 13px text, 15px icon, pill with 1px rule, `pointer-events: none` |
| Indicator mark `.sv-badge` | Top right of the gear | 18px circle, 1.5px outline in the tone colour, glyph inside |
| Playtest switch `.sv-pt`, note `.sv-pt-note` | Under the participant-code line | Mono 12px; the existing segmented control at 30px; note with a 1px dashed gold outline |

Accessibility checks made on the frames:

- **Touch targets.** Buttons are 44px high. The playtest switch is 30px high: it is a facilitator control beside a keyboard field, in line with the existing 30px code field.
- **Not colour alone.** Every tone has its own icon and its own words.
- **Contrast.** Body text is the existing `#F5F0E5` on `#12282D`. Rust text uses a lighter tint (`#F0C4B7`) on the hull colour. Mist `#B1BDB7` is used for secondary lines only. Ratios were not measured with a tool.
- **Focus.** The confirmation opens with Cancel focused, shown with the game's gold focus ring. Tab order: Cancel, then the destructive action. On the start card: Continue, New Game, then the facilitator fields.
- **Scrolling.** On phones the start card scrolls with the page, as today; Settings scrolls inside its card. No frame scrolls sideways at 390px or 844px.
- **Obstruction.** The indicator label covers the right end of the stage's top strip. On the two stills that strip is empty there. Whether it can cover a Back button, the memory tag or the action prompt in other scenes must be checked in U1.

## 5. Layout decisions by screen

- **Desktop 1440 × 900.** The start card keeps its order. When a notice is shown, the italic lead paragraph is dropped so the card still fits the 16:10 stage (the game already drops it on short screens).
- **Phone upright 390 × 844.** One column, as today. Continue and New Game are full width, Continue first. The page scrolls.
- **Phone sideways 844 × 390.** The notice, the saved voyage and its buttons come **before** the briefing, so Continue is on the first screen; the briefing stays on the card below. This applies only when there is something to show; the fresh card is unchanged. Frame 02x shows the same order on a desktop, for comparison only.
- No size was adjusted from the three requested.

## 6. Conflicts with the Stage 3 contracts, and what U1 must settle

1. **Reasons are coarser than the wording.** `saveState()` reports `BUSY`, `LIST_RUNNING`, `CONVERSATION`, `TITLE`, `BOARD_OPEN`, `SHEET_OPEN`, `GUIDED_REPLAY`, `MEMORY_SCENE`, `END_CARD`. A line of dialogue, a choice on screen and an animation all arrive as `BUSY` or `LIST_RUNNING`; a confirmation and any other sheet both arrive as `SHEET_OPEN`. Either U1 adds finer reasons in the engine, or the wording is merged ("Wait for this moment to finish").
2. **Settlement and handoff are never observable.** They run in one synchronous step. The frame 08g wording may never be shown.
3. **`PUBLISHING` is never painted.** A save is written in one synchronous step. Frame 09b exists for completeness.
4. **The last-saved line needs fields `status()` does not give.** `status().saved` holds the generation and checkpoint id. Day, ship time and real save time are in the envelope and the boot record. U1 needs a narrow addition or must keep them from the moment of saving.
5. **A refused save still allows Start.** In Stage 3 such a page can start a game that is not saved. The frames offer only New Game. If "play without saving" should be offered, it needs its own wording.
6. **Restore has no "finished" signal.** `voyage:restored` means the state is installed; the `resume()` promise can stay pending while the story runs. So the label says "Continuing from…", and the button's busy state ends at `voyage:restored`. A refusal arrives as a reload.
7. **Under the start card the top bar shows Day 22.** In resume mode the bar and backdrop show the opening values until Continue is pressed, while the card says Day 23. U1 should decide whether the bar is quieted on the start card.
8. **The playtest switch must reload.** Boot decides the mode before the game exists (`?playtest=1`, kept in `sessionStorage`). Turning the switch on has to set the flag and reload the page.
9. **Uncertain New Game lives in the page only.** If the player reloads instead of pressing "Check again", the card is gone and the page shows whatever the head now says. That is safe, but the card should say nothing that depends on staying.
10. **`HEAD_WRITE_FAILED` from New Game** (definitely not written) has wording in `strings.js` but no frame of its own; it uses the 03d card.
11. **Open Settings is not itself a restriction** in `saveState()` today. The frames assume it stays that way.

## 7. Deferred

**To U1 (functional interface):** everything in section 6; wiring Continue, New Game, Save Game, Try again, Check again and Reload; replacing the disabled Start button of resume pages; the two-second timing of the "Saved" label; focus handling and Escape in the sheet; the indicator's position in every scene; the route's display name from its id; real-device, real-font and non-Chromium checks; setting `DEFAULT_ON`.

**To U2 (research instrumentation):** the additive `formal_playtest: true` on `session_start`; any event for the facilitator's use of the playtest switch; decision-event `txn` linkage; `spans_resume`, visibility events and `hidden_ms`. No telemetry is proposed or drawn here beyond the run-record row, which reads the existing `status().outbox`.

## 8. Decisions that need the product owner

1. **Names.** "Continue Voyage" / 继续航程, "New Game" / 新游戏, "Save Game" / 保存游戏, and the row label "Progress" / 进度.
2. **Order on a phone held sideways:** saved voyage and buttons before the briefing (proposed), or the same order everywhere.
3. **Dropping the italic lead when a notice is shown,** so the card fits.
4. **Save Game at the top of Settings** (proposed) or after the existing rows.
5. **Nothing in the top bar while a save is only waiting** for a safe point (proposed), or a quiet mark.
6. **"Saved" label for about two seconds at every autosave** (proposed), or only after a manual save.
7. **Refused save: New Game only** (proposed), or also "play without saving".
8. **Damaged data is not kept** when New Game replaces it (current Stage 3 behaviour), and the confirmation says so.
9. **The stale-writer action** is a reload whose label names the loss; no other action is offered.
10. **The playtest switch on the start card** (proposed, with a reload) or the address parameter only.
11. **Showing the real save time as "today 13:05"** in Settings and as a full date on the start card.
12. **The Chinese wording** throughout, in particular 存档点, 安全的节点, 另存一份 and 正式计时测试.

## 9. Wording inventory (English and Simplified Chinese)

Existing game strings are reused unchanged and are not listed: the start card text, "Meet Your Crew" / 认识你的船员, the top bar, Settings / 设置, Close / 关闭, the Settings rows, and "Facilitator · participant code" / 主持人填写 · 参与者编号. Ship time follows the game: "08:30 ST" / 船时 08:30. Route names follow the game's Chinese text ("Sherrard 海峡").

| Key | English | 简体中文 | Shown in | Meaning | Technical state or reason |
|---|---|---|---|---|---|
| `sum_kicker` | Saved voyage | 已保存的航程 | U0-02, 04 | Heading of the saved-voyage summary | boot: resume |
| `sum_day` | Day {d} | 第 {d} 天 | U0-02, 04 | Voyage day of the saved checkpoint | cursor.day |
| `sum_time` | {t} ST | 船时 {t} | U0-02, 04 | Ship time of the saved checkpoint (never the real time) | cursor.ship_time |
| `sum_route` | Route: {r} | 航线：{r} | U0-02 | The committed route; shown only once one is committed | cursor.route |
| `sum_saved` | Saved on this device · {date}, {time} | 保存在本设备 · {date} {time} | U0-02, 04 | The real date and time of the save, kept apart from ship time | meta.saved_at |
| `btn_continue` | Continue Voyage | 继续航程 | U0-02, 04 | Primary action: resume the saved voyage | VoyageSave.resume() |
| `btn_new` | New Game | 新游戏 | U0-02, 04, 05 | Secondary action: opens the confirmation, replaces nothing by itself | opens U0-03 |
| `btn_continuing` | Opening your voyage… | 正在打开航程… | Restore · step 1 | Continue was pressed; the saved state is being installed | resume() called, before voyage:restored |
| `ng_title` | Start a new voyage? | 开始新的航程？ | U0-03 | Title of the confirmation | newGame() not yet called |
| `ng_body` | Your saved voyage will be replaced. This cannot be undone. | 已保存的航程会被替换，无法恢复。 | U0-03 · healthy save | A healthy save is replaced and is not kept | class null; kept: false |
| `ng_body_what` | Replaces: Day {d} · {t} ST · saved {date}, {time} | 将被替换：第 {d} 天 · 船时 {t} · {date} {time} 保存 | U0-03 · healthy save | Says exactly which voyage is replaced | boot record display fields |
| `ng_body_refused` | The save that could not be opened will first be set aside on this device. If it cannot be set aside, nothing is replaced. | 打不开的那份存档会先在本设备上另存一份。如果另存不成功，就什么都不会替换。 | U0-03 · refused save | Promises the copy only as a step that must succeed first | class INCOMPATIBLE / INVALID → northlight.save.kept |
| `ng_body_damaged` | The damaged save data will be replaced. It cannot be opened by this or any version. | 损坏的存档数据会被替换。它在任何版本中都无法打开。 | U0-03 · damaged save | Damaged data is not kept: say so plainly | class DAMAGE; kept: false |
| `ng_cancel` | Cancel | 取消 | U0-03 | Safe default; has focus when the dialog opens | { confirm: false } |
| `ng_go` | Replace and start new | 替换并开始新航程 | U0-03 | Explicit destructive confirmation | newGame({ confirm: true }) |
| `ng_kept_failed_h` | Nothing was replaced | 没有替换任何内容 | U0-03 · result | The old save could not be set aside, so New Game did not go ahead | KEPT_WRITE_FAILED |
| `ng_kept_failed` | The old save could not be set aside on this device, so it was left exactly as it was. | 旧存档没能在本设备上另存，所以原样保留。 | U0-03 · result | Never claim a copy was kept when it was not | KEPT_WRITE_FAILED |
| `ng_changed_h` | This save has changed | 这份存档已经变了 | U0-03 · result | Another tab changed the saved voyage after this page opened | STALE_WRITER / VOYAGE_REPLACED / ADVANCED_ELSEWHERE |
| `ng_changed` | The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current save. | 这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入以查看现在的存档。 | U0-03 · result | New Game was confirmed for a head that is no longer the head | newGame() refused |
| `ng_notwritten_h` | The new voyage was not started | 新航程没有开始 | U0-03 · result (no separate frame: same card as 03d) | The replacement was definitely not written; the old save stands | HEAD_WRITE_FAILED |
| `ng_notwritten` | Nothing was replaced. You can try again. | 没有替换任何内容。你可以再试一次。 | U0-03 · result |  | HEAD_WRITE_FAILED |
| `btn_reload` | Reload | 重新载入 | U0-03 result, U0-10 | Reload the page | location.reload() |
| `rec_h` | Your latest save could not be used | 最近一次存档无法使用 | U0-04 | The newest save is damaged | boot: resume, recovered: true |
| `rec_p` | An earlier checkpoint of the same voyage is available. Progress made after it cannot be brought back. | 同一段航程里较早的一个存档点可以使用。在那之后的进度无法找回。 | U0-04 | Continue is offered; no promise about the lost progress | fallback to the earlier generation |
| `bad_h` | This saved voyage cannot be continued | 这段已保存的航程无法继续 | U0-05 | Heading shared by every refusal | boot: fresh, exists: true |
| `bad_damaged` | The save data on this device is damaged and cannot be opened. | 本设备上的存档数据已损坏，无法打开。 | U0-05 · damaged | Both copies are unusable | DAMAGE · NO_USABLE_GENERATION |
| `bad_head` | Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded. | 本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。 | U0-05 · record missing | Fail-closed head policy, in plain words | DAMAGE · HEAD_MISSING / HEAD_UNREADABLE |
| `bad_newer` | This voyage was saved by a newer version of Northlight. This version cannot open it. | 这段航程是由更新版本的 Northlight 保存的，当前版本无法打开。 | U0-05 · newer version | Not a fault of the save | INCOMPATIBLE · SAVE_VERSION_NEWER |
| `bad_invalid` | The saved voyage did not pass this version’s checks, so it was not opened. | 这份存档没有通过当前版本的检查，因此没有打开。 | U0-05 · invalid state | Refused before anything was applied | INVALID · WORLD_INVALID / ENVELOPE_* |
| `bad_content` | The saved voyage refers to something this version of the game does not have, so it was not opened. | 这份存档用到了当前版本里没有的内容，因此没有打开。 | U0-05 · unknown content | No other scene is shown in its place | INVALID_RECORD (unknown id) |
| `bad_refused` | Continue did not work: the saved voyage could not be restored. Nothing was changed, and you are back at the start. | “继续航程”没有成功：这段航程无法恢复。没有改动任何内容，现在回到了开始页。 | U0-05 · after Continue | The page reloaded once after a refused restore | RESUME_REFUSED |
| `bad_kept` | Your save has not been deleted or changed. | 你的存档没有被删除，也没有被改动。 | U0-05 | Closing line of every refusal | slot bytes untouched |
| `bad_next` | To play, start a new game. You will be asked to confirm first. | 要开始游玩，请开始新游戏。开始前会先请你确认。 | U0-05 | The one safe path forward | opens U0-03 |
| `nostore_h` | Progress cannot be saved right now | 现在无法保存进度 | U0-06 | Storage is unavailable in this browser | STORAGE_UNAVAILABLE |
| `nostore_p` | This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed. | 当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。 | U0-06 | Play is not blocked; no Continue is offered | probe write failed |
| `set_progress` | Progress | 进度 | U0-07, 08 | Label of the row |  |
| `set_save` | Save Game | 保存游戏 | U0-07, 08 | Manual save | VoyageSave.request('manual') |
| `set_auto` | The game also saves by itself at safe points in the voyage. | 航程中到了安全的节点，游戏也会自动保存。 | U0-07, 08 | Brief explanation of autosave |  |
| `st_saved` | Saved | 已保存 | U0-07, 09 | The game is exactly what is saved | SAVED |
| `st_saved_at` | Day {d} · {t} ST · saved {when} | 第 {d} 天 · 船时 {t} · {when} 保存 | U0-07 | Last successfully saved checkpoint and real time | status().saved + saved_at |
| `st_unsaved` | Not saved yet | 尚未保存 | U0-07, 09 | Nothing has been saved in this voyage yet | UNSAVED |
| `st_unsaved_p` | The first save is made at the first safe point. | 到第一个安全节点时会进行第一次保存。 | U0-07 |  | UNSAVED |
| `st_deferred` | Will save at the next safe point | 将在下一个安全节点保存 | U0-08, 09 | A save is waiting for a checkpoint | DEFERRED |
| `st_saving` | Saving… | 正在保存… | U0-09 | A save is being written | PUBLISHING |
| `st_failed` | Not saved | 未保存 | U0-09 | The last save did not succeed | FAILED |
| `st_failed_p` | The last save did not succeed. Your earlier save is still there. The game will try again at the next safe point. | 最近一次保存没有成功。之前的存档仍然保留。到下一个安全节点时，游戏会再试一次。 | U0-09 · Settings | Failure stays visible until a save succeeds | FAILED (any reason) |
| `st_failed_full` | This browser has no room left for the save. | 浏览器已经没有空间存放存档。 | U0-09 · Settings | Plain reason for a quota failure | SLOT_WRITE_EXCEPTION |
| `st_failed_keep` | The saved voyage on this device could not be checked, so nothing was written over it. Reload to return to the last save that can be opened. | 无法确认本设备上已保存的航程是否完好，因此没有覆盖它。重新载入后，会回到最近一份还能打开的存档。 | U0-09 · Settings | In-session damage: refusal, not repair | KEPT_GENERATION_* / HEAD_MISSING / HEAD_UNREADABLE |
| `st_retry` | Try again | 再试一次 | U0-09 · Settings | Retry the save now | VoyageSave.request('manual') |
| `st_off` | Not saving | 未在保存 | U0-09 | Saving is off for this page | DISABLED |
| `st_off_store` | This browser is not letting the game store anything. Progress on this page is not saved. | 当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。 | U0-09 · Settings |  | DISABLED · STORAGE_UNAVAILABLE |
| `st_off_refused` | A save on this device could not be opened and has been left untouched. Progress on this page is not saved. | 本设备上有一份打不开的存档，已原样保留。这个页面上的进度不会保存。 | U0-09 · Settings |  | DISABLED · EXISTING_SAVE_UNUSABLE |
| `st_stale` | Saving has stopped | 已停止保存 | U0-09, 10 | This page is a stale writer | STALE |
| `ind_saved` | Saved | 已保存 | U0-09 · HUD | Brief confirmation after a successful save | save_published |
| `ind_continue` | Continuing from Day {d} · {t} ST | 从第 {d} 天 · 船时 {t} 继续 | Restore · steps 2–4 | Shown while the scene is rebuilt; does not claim the restore is complete | voyage:restored (state installed) |
| `why_talk` | A conversation is in progress. | 对话正在进行。 | U0-08 |  | CONVERSATION; BUSY / LIST_RUNNING during dialogue or a choice |
| `why_choice` | Make your choice first. | 请先作出选择。 | U0-08 |  | BUSY / LIST_RUNNING with choices shown (needs U1: no separate code today) |
| `why_scene` | Wait for the scene to settle. | 请等这一幕结束。 | U0-08 |  | BUSY / LIST_RUNNING / TITLE |
| `why_confirm` | Finish or cancel this decision first. | 请先完成或取消这项决定。 | U0-08 |  | SHEET_OPEN (confirmation) |
| `why_board` | Confirm or close the planning board first. A plan that is not confirmed is not saved. | 请先确认或关闭计划板。没有确认的计划不会保存。 | U0-08 | Drafts are never saved | BOARD_OPEN |
| `why_replay` | Finish this step of the replay first. | 请先完成回放的这一步。 | U0-08 |  | GUIDED_REPLAY / MEMORY_SCENE |
| `why_settle` | The day is being settled. | 正在结算这一天。 | U0-08 |  | transaction or handoff in progress (synchronous; needs U1 to be observable) |
| `why_endcard` | The day has ended and is already saved. Go on to the next day to continue. | 这一天已经结束，并且已经保存。请进入下一天继续。 | U0-08 |  | END_CARD |
| `why_other` | The game cannot be saved at this moment. | 现在无法保存游戏。 | U0-08 | Fallback for any other restriction | any other NOT_AT_CHECKPOINT reason |
| `why_then` | It will save by itself at the next safe point. | 到下一个安全节点时会自动保存。 | U0-08 | Follows every reason except the planning board and the end card | request stays pending |
| `stale_adv_p` | This voyage was continued in another tab or window. This page can no longer save, and nothing done here from now on will be kept. | 这段航程已在另一个标签页或窗口里继续。这个页面不能再保存，从现在起在这里做的一切都不会保留。 | U0-10 |  | STALE · ADVANCED_ELSEWHERE |
| `stale_rep_p` | A new voyage was started in another tab or window. This page can no longer save, and nothing done here from now on will be kept. | 另一个标签页或窗口里已经开始了新的航程。这个页面不能再保存，从现在起在这里做的一切都不会保留。 | U0-10 |  | STALE · VOYAGE_REPLACED |
| `stale_last` | Last saved from this page: Day {d} · {t} ST | 这个页面最后一次保存：第 {d} 天 · 船时 {t} | U0-10 | What reloading gives up | status().saved |
| `stale_reload` | Reload and leave this page’s progress | 重新载入，放弃此页面的进度 | U0-10 | The action says what it discards | location.reload() |
| `stale_reload_p` | Reloading opens the voyage as it is now saved. Anything done on this page since its last save is lost. | 重新载入后，会打开现在保存着的航程。这个页面自上次保存以来所做的一切都会丢失。 | U0-10 |  |  |
| `ngu_h` | The new voyage could not be confirmed | 无法确认新航程是否已经建立 | U0-11 | Neither success nor failure | NEW_GAME_UNCERTAIN |
| `ngu_p` | The game tried to replace your saved voyage, but could not read back whether that happened. Your earlier save may still be there, or the new voyage may already have replaced it. | 游戏刚才尝试替换已保存的航程，但没能读回结果。之前的存档可能还在，也可能已经被新航程替换。 | U0-11 |  | head written or not: unknown |
| `ngu_p2` | Nothing else is saved until this is checked. | 在核对清楚之前，不会保存任何其他内容。 | U0-11 | Ordinary saving is frozen | publish() / durable() refuse |
| `ngu_check` | Check again | 重新核对 | U0-11 | Reconciles the SAME pending replacement; never a second New Game | newGame({ confirm: true }) with W.ng set |
| `ngu_still` | Still could not be checked. Try again in a moment. | 仍然无法核对。请稍后再试。 | U0-11 · after a retry |  | NEW_GAME_UNCERTAIN again |
| `pt_label` | Facilitator · formal timed playtest | 主持人填写 · 正式计时测试 | U0-12 | Facilitator control, in the facilitator line of the start card | sessionStorage 'northlight.playtest' |
| `pt_off` | Off | 关 | U0-12 |  |  |
| `pt_on` | On for this tab | 本标签页开启 | U0-12 | Tab-scoped |  |
| `pt_note` | Formal timed playtest · this tab only. Saving and Continue are off. A saved voyage on this device is not read or changed. | 正式计时测试 · 仅限本标签页。保存和“继续航程”已关闭。本设备上已保存的航程不会被读取或改动。 | U0-12 | Research-facing line, mono style, apart from the player card | saving: FORMAL_PLAYTEST |
| `pt_set` | Saving is off for this session. | 本次游玩不保存进度。 | U0-12 · Settings | What the player sees in Settings during a playtest | DISABLED · FORMAL_PLAYTEST |
| `rr_label` | Run record | 游玩记录 | Facilitator tools | Row label in Settings → Facilitator tools | status().outbox |
| `rr_none` | none owed | 无待写记录 | Facilitator tools |  | NONE |
| `rr_written` | written | 已写入 | Facilitator tools |  | WRITTEN |
| `rr_pending` | waiting for the save that owes it | 等待对应的存档发布 | Facilitator tools |  | PENDING · NOT_PUBLISHED |
| `rr_failed` | not written | 未写入 | Facilitator tools | Followed by the raw reason code, for the facilitator | FAILED · <reason> |
| `rr_note` | The player’s save is not affected. | 玩家的存档不受影响。 | Facilitator tools | A run-record failure is never shown as a save failure |  |

## 10. Screenshot inventory

Folders: `screens/desktop-1440x900/`, `screens/phone-upright-390x844/`, `screens/phone-sideways-844x390/`. Files are `<frame>_<en|zh>.webp`; `_full` is the whole scrolling page. Each image carries a "DESIGN PREVIEW · not functional" strip above the game frame. Phone images are at double density.

Overviews, in `screens/overview/`:

| File | Contents |
|---|---|
| `01-start-card-desktop-en.jpg` | Every start-card state, desktop, English |
| `02-settings-desktop-en.jpg` | Every Settings state, desktop, English |
| `03-indicator-desktop-en.jpg` | The indicator states and the restore frame, desktop, English |
| `04-phone-upright-en.jpg`, `07-phone-upright-zh.jpg` | Phone upright, both languages |
| `05-phone-sideways-en.jpg`, `08-phone-sideways-zh.jpg` | Phone sideways, both languages |
| `06-desktop-zh.jpg` | Desktop, Chinese |
| `09-indicator-seven-states.jpg` | The seven statuses side by side, top bar at full size |

| Frame | Family | State | Captured (D desktop, P phone upright, L phone sideways; + also the whole scrolling page) |
|---|---|---|---|
| `01` | U0-01 | Fresh start, no saved voyage | D·EN D·ZH P·EN P·ZH L·EN+ L·ZH+ |
| `02` | U0-02 | Existing valid save (route committed) | D·EN D·ZH P·EN+ P·ZH+ L·EN+ L·ZH+ |
| `02b` | U0-02 | Existing valid save (no route yet) | D·EN |
| `02x` | U0-02 | Alternative order (for decision) | D·EN |
| `03a` | U0-03 | New Game confirmation · healthy save | D·EN D·ZH P·EN+ P·ZH+ L·EN+ L·ZH+ |
| `03b` | U0-03 | New Game confirmation · refused save | D·EN D·ZH |
| `03c` | U0-03 | New Game confirmation · damaged save | D·EN |
| `03d` | U0-03 | Result · the old save could not be set aside | D·EN D·ZH |
| `03e` | U0-03 | Result · the save changed in another tab | D·EN |
| `04` | U0-04 | Recovered earlier checkpoint | D·EN D·ZH P·EN+ P·ZH+ L·EN+ L·ZH+ |
| `05a` | U0-05 | Cannot continue · damaged | D·EN D·ZH P·EN+ P·ZH |
| `05b` | U0-05 | Cannot continue · current-voyage record missing | D·EN D·ZH P·EN+ P·ZH L·EN+ L·ZH+ |
| `05c` | U0-05 | Cannot continue · newer version | D·EN D·ZH |
| `05d` | U0-05 | Cannot continue · invalid state | D·EN |
| `05e` | U0-05 | Cannot continue · unknown content | D·EN |
| `05f` | U0-05 | Cannot continue · refused after Continue | D·EN D·ZH P·EN+ P·ZH |
| `06` | U0-06 | Storage unavailable | D·EN D·ZH P·EN P·ZH L·EN+ L·ZH+ |
| `07a` | U0-07 | Settings · Save Game available | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `07b` | U0-07 | Settings · nothing saved yet | D·EN |
| `08a` | U0-08 | Save unavailable · conversation | D·EN D·ZH P·EN P·ZH |
| `08b` | U0-08 | Save unavailable · choice | D·EN |
| `08c` | U0-08 | Save unavailable · scene transition | D·EN |
| `08d` | U0-08 | Save unavailable · confirmation open | D·EN |
| `08e` | U0-08 | Save unavailable · planning board | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `08f` | U0-08 | Save unavailable · Guided Replay | D·EN |
| `08g` | U0-08 | Save unavailable · settlement or handoff | D·EN |
| `08h` | U0-08 | Save unavailable · end of the day | D·EN |
| `08i` | U0-08 | Save unavailable · any other restriction | D·EN |
| `09a` | U0-09 | Indicator · SAVED | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `09b` | U0-09 | Indicator · PUBLISHING | D·EN |
| `09c` | U0-09 | Indicator · UNSAVED | D·EN |
| `09d` | U0-09 | Indicator · DEFERRED | D·EN |
| `09e` | U0-09 | Indicator · FAILED | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `09f` | U0-09 | Indicator · DISABLED | D·EN |
| `09g` | U0-09 | Indicator · STALE | D·EN D·ZH |
| `09s` | U0-09 | Settings detail · FAILED | D·EN D·ZH P·EN P·ZH |
| `09t` | U0-09 | Settings detail · DISABLED | D·EN |
| `09u` | U0-09 | Settings detail · FAILED, the save on the device cannot be checked | D·EN D·ZH |
| `10a` | U0-10 | Stale writer · continued in another tab | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `10b` | U0-10 | Stale writer · new voyage started elsewhere | D·EN |
| `11` | U0-11 | Uncertain New Game | D·EN D·ZH P·EN+ P·ZH L·EN+ L·ZH+ |
| `11b` | U0-11 | Uncertain New Game · still unknown after a retry | D·EN |
| `12a` | U0-12 | Facilitator entry (switch off) | D·EN D·ZH P·EN+ P·ZH+ |
| `12b` | U0-12 | Formal timed playtest on | D·EN D·ZH P·EN+ P·ZH L·EN+ L·ZH+ |
| `12c` | U0-12 | Settings during a formal playtest | D·EN |
| `13a` | Restore | Restore · 1 Continue selected | D·EN D·ZH |
| `13b` | Restore | Restore · 2–4 scene rebuilt, story already running | D·EN D·ZH P·EN P·ZH L·EN L·ZH |
| `14` | Facilitator | Run record not written (facilitator only) | D·EN D·ZH |
| `14b` | Facilitator | Run record waiting for its save (facilitator only) | D·EN |
