# Northlight · Save interface · U0 static frames, revision 2

**Design preview. Not functional.** Save/Load stage 4, work package U0, on `main @ 0ba96c0`.
Revision 2 applies the product-owner decisions of 27 November 2026 to the design published at `078ce70`. It is a candidate for final U0 visual verification; U1 and U2 are not started.

Nothing in this folder is loaded by the game. No production file was changed. The preview loads no game script, never calls `VoyageSave`, and reads and writes no storage. The save it shows is made-up example data.

## How to open it

```sh
python -m http.server 8000 --bind 127.0.0.1        # from the repository root
```

Then open `http://127.0.0.1:8000/design/save-load-ui/`. Pick a state on the left; switch language and window size at the top. Every control inside the mock frame is inert.

| File | What it is |
|---|---|
| `index.html` | Review page: state list, language and window-size switches, the mock frame |
| `frame.html`, `frame.js` | The mock game frame for one hard-coded state (`#state=02&lang=en`) |
| `preview.css` | The proposed styles for the new parts (class names start with `sv-`) |
| `strings.js` | The proposed wording, English and Chinese, with meaning and technical state |
| `catalog.js` | The list of mock states and what each is meant to do |
| `shell.js` | Static copies of existing markup (top bar, start card, Settings, one line of dialogue), captured from the game |
| `assets/` | Stills of existing scenes and of the existing Day 23 end card, captured from the game |
| `screens/` | **Revision 2** screenshots: three desktop window sizes, and `overview/` |
| `screens-superseded-078ce70/` | The first-round screenshots, kept as history. **Superseded**: old layout, old wording, phone sizes |

**About the screenshots.** They were taken from this preview in headless Chromium in a sandbox without internet access, so the game's web fonts (Alegreya, Atkinson Hyperlegible, IBM Plex Mono) did not load and local fallback fonts were used. Layout and wrapping were checked with those fallbacks only; the real fonts were **not** verified. Opened on a machine with internet access the preview uses the real fonts, and line breaks may differ slightly.

## 0. Product-owner decisions recorded here

### Platform: desktop-first, no dedicated mobile experience

Decided by the product owner on 27 November 2026. Northlight is a desktop-first browser game.

- Desktop and laptop browsers are supported; desktop window-size variation still matters.
- Phone upright and phone sideways adaptation are no longer required. Neither are phone-specific touch, safe-area or layout optimization.
- Real-phone verification is not a release acceptance requirement. New features need no mobile designs or screenshots.
- The existing responsive CSS in production is **not** removed, existing mobile behaviour is not deliberately broken, and no mobile-blocking mechanism is introduced. Mobile optimization and mobile acceptance simply leave the planned scope.

Review window sizes (one layout, three sizes to look at it in): **1440 × 900** (primary), **1366 × 768** (smaller laptop), **1920 × 1080** (full HD).

What this revision does about it: the phone-only rules were removed from `preview.css`; no phone frame is captured; the first-round phone screenshots are in the superseded folder.

**Requirements written earlier that this decision affects.** They are recorded here and were not edited: both documents are protected.

| Where | What it says | Effect of the decision |
|---|---|---|
| `docs/save-load-architecture.md` (branch `design/save-load-architecture`), section 12, after the future-work table: "Not automatable: actual sound after resume, real screens and **phones** (R8 covers the desktop case by hand)." | Lists phones among what has to be checked by hand or reported as unchecked | Phones drop out of that list. R8 (by hand, in a real desktop browser) is unchanged |
| `CLAUDE.md`, "Standing design decisions": "Desktop is the main target. The opening and the Journal were also made usable on phones; the tests do not cover phone layouts, so check by eye before changing them." | Asks for a check by eye of phone layouts before changing the opening or the Journal | That check is no longer required. The sentence should be updated when `CLAUDE.md` is next opened for editing |
| The U0 authorization itself (phone upright 390 × 844 and sideways 844 × 390 frames, touch-target size, safe areas) | First-round deliverables | Superseded. Kept as history only |

One further line of the architecture document is affected by a different decision below: section 7.7 proposes the playtest control "in the facilitator's part of the start card". It now sits in Settings → Facilitator tools.

### The other decisions

| # | Decision | Where it shows |
|---|---|---|
| 1 | The existing visual language, the New Game confirmation sheet, the Settings layout and the compact indicator on the gear are approved and not redesigned | 03a–03c, 07a, 09a–09g |
| 2 | Start card **layout B**: title and captain line, saved voyage, actions, lead, briefing, facilitator line. First-time players keep the original card | 02, 02b, 04; 01 |
| 3 | While the start card is up, the top bar shows no voyage state | every start-card frame |
| 4 | The mission says the story begins on Day 22; the date line is "July 1998" | every start-card frame |
| 5 | A save that cannot be restored offers New Game **and** Play Without Saving | 05a–05f, 05p, 05q |
| 6 | Wording claims only what is established: this version cannot safely restore the save | 03b, 03c, 05a |
| 7 | Whether Save Game can be used now is separate from what is saved; the end card proves nothing about the save | 08a–08i |
| 8 | Unavailable-wording matches the engine's existing reasons; one autosave line; an attempt is promised, not a result | 08a–08f |
| 9 | Autosave feedback rules (section 5) | 09a–09g |
| 10 | Uncertain New Game: "Check and Finish Request", the same confirmed request | 11, 11b |
| 11 | Stale writer: reload returns to the start screen; no promise about the other page's voyage; unsaved progress is lost | 10a |
| 12 | The formal-playtest control is in a facilitator-only place | 12a–12e |
| 13 | Chinese terms: 继续航程, 开始新航程, 保存进度, 航程进度, 保存点, 进度未保存, 保留原有存档, 正式计时试玩. "Last saved" / 上次保存 | throughout |

## 1. The current visual language (audit, unchanged from the first round)

| Element | What the game does today | How the proposal uses it |
|---|---|---|
| Palette | Shell tokens: hull `#12282D`, teal `#213D44`, gold `#EAC48A`, paper `#F3E9D7`, mist `#B1BDB7`, sage `#9CB8A2`, blue `#6D929F`, rust `#C77B67` | No new colour. Gold for the primary action and headings, sage for "saved", blue for information, rust for problems and the destructive action |
| Type | Serif for titles and the top bar, Atkinson for body and buttons, mono for facilitator text | Same roles |
| Start card | Date line, title, captain line, italic lead, two columns (mission, stakes), one gold-outlined button, a mono facilitator line | Kept. For a returning player the order changes (layout B); nothing is added but the saved-voyage line, the notice and the buttons |
| Buttons | `.btn-primary` and `.btn.ghost` | Continue Voyage is primary; everything else is the ghost form. One new variant, rust-outlined, for the destructive confirmation |
| Confirmation | `.cb-sheet` | Used as it is |
| Settings | `.panel` rows, with a "Facilitator tools" disclosure | A Progress block in the same row form at the top; the playtest row inside the disclosure |
| Top bar | Name plate (hidden at these widths during play), day and place, timeline, two status items, four labelled buttons, sound, gear | During play: unchanged, the indicator hangs under the gear. On the start screen: name plate, sound, gear |
| Facilitator | Mono type, dashed gold outlines | The playtest note and the run-record row |

## 2. State → interface (updated)

| Technical state (Stage 3) | Where it shows | What the player sees | Frames |
|---|---|---|---|
| Start card visible, any boot mode | Top bar | Name plate, Sound, Settings. No day, time, place, timeline, morale, cargo or voyage buttons | all start frames |
| Boot `fresh`, `NO_SAVE` | Start card | Original card; "Meet Your Crew" | 01 |
| Boot `resume` | Start card | Layout B: saved voyage, Continue Voyage, New Game | 02, 02b |
| Boot `resume`, `recovered` | Start card | Caution notice, then the same | 04 |
| Boot `fresh`, class `DAMAGE` / `INCOMPATIBLE` / `INVALID`; `HEAD_MISSING` / `HEAD_UNREADABLE`; `RESUME_REFUSED` | Start card | "Cannot be continued"; New Game and Play Without Saving | 05a–05f |
| Start pressed on such a page (`DISABLED · EXISTING_SAVE_UNUSABLE`) | Top bar, Settings | "Not saving", persistent; Settings says the existing save is kept | 05p, 05q |
| `STORAGE_UNAVAILABLE` | Start card, top bar, Settings | Information notice; Start unchanged; "Not saving" | 06, 09f, 09t |
| `newGame()` not yet confirmed | Sheet | Confirmation; Cancel focused | 03a–03c |
| `KEPT_WRITE_FAILED`, `HEAD_WRITE_FAILED` | Start card | Nothing was replaced; both ways on again | 03d |
| `STALE_WRITER`, `VOYAGE_REPLACED`, `ADVANCED_ELSEWHERE` from `newGame()` | Start card | The save changed elsewhere; Reload | 03e |
| `NEW_GAME_UNCERTAIN` | Start card | Pending notice; "Check and Finish Request" only | 11, 11b |
| `SAVED` after an autosave | Top bar, brief; Settings | "Saved" | 09a, 07a |
| `SAVED` after a manual save | Top bar; Settings | "Progress saved" | 09b, 07a |
| `UNSAVED` | Settings only | "Not saved yet" | 09c, 07b |
| `DEFERRED` by itself (automatic) | Settings only | Reason line and "Changes since the last save" | 09c, 08a–08f |
| `DEFERRED` after an accepted manual request | Top bar | "Will try to save at the next checkpoint" | 09d |
| `saveState()` reason `BUSY`, `LIST_RUNNING`, `TITLE` | Settings, reason line | "Wait until the current scene or interaction finishes." | 08a |
| `CONVERSATION` | Settings, reason line | "Wait until the conversation finishes." | 08b |
| `SHEET_OPEN` | Settings, reason line | "Finish or close the current interaction first." | 08c |
| `BOARD_OPEN` | Settings, reason line | "Unconfirmed plans are not saved." | 08d |
| `GUIDED_REPLAY`, `MEMORY_SCENE` | Settings, reason line | "Finish the current part of the replay first." | 08e |
| `END_CARD` | Settings, reason line | "The day has ended. Manual saving is unavailable at this point." The status line is whatever the save status is | 08g, 08i |
| Any other reason | Settings, reason line | "Manual saving is unavailable at this point." | 08f |
| `FAILED` + reason | Top bar, persistent; Settings | Mark on the gear, "Progress not saved"; reason; Try again where a save is possible | 09e, 09s, 09u, 08g, 08h |
| `PUBLISHING` | — | No frame. A save is written in one synchronous step; no delay is added to show it | — |
| `DISABLED · FORMAL_PLAYTEST` | Start card facilitator line, Settings | Research note; "Saving is off for this session"; no autosave feedback | 12c, 12e |
| `DISABLED · NOT_ENABLED`, `FIXTURE`, `FACILITATOR_START`, `TEST_MODE` | Nowhere for the player | Nothing | — |
| `STALE` | Top bar, persistent; Settings | "Saving has stopped"; a reload that names the loss | 09g, 10a |
| `resume()` called | Start card | "Opening your voyage…"; top bar still quiet | 13a |
| `voyage:restored`, `resume()` still pending | Whole frame | Start card gone, gameplay top bar back, "Continuing from Day 23 · 08:30 ST" | 13b |
| `status().outbox` `FAILED` / `PENDING` | Settings → Facilitator tools | Run-record row, mono, with the raw reason | 14, 14b |

## 3. What changed in each frame family

**U0-01 Fresh start.** Top bar: name plate, Sound, Settings only. Date line "July 1998". Mission: "Your story begins on Day 22 of the voyage. Your mission is to deliver medical and scientific supplies to Northlight Research Station by Day 28, 07:30 ST." Otherwise the original card and "Meet Your Crew".

**U0-02 Valid save.** Layout B. Under the title and the captain line: "Saved voyage", the log line (day, ship time, route once committed), "Last saved 26 Nov 2026, 13:05" in full. Then Continue Voyage and New Game. Then the italic lead and the briefing. The saved voyage's Day 23 and the story's Day 22 no longer sit in the same line of sight as a contradiction: the top bar is quiet, and the mission states where the story begins.

**U0-03 New Game confirmation.** The approved sheet. For a save that cannot be restored: "This version of Northlight cannot safely restore the existing save. Starting a new voyage will replace it, and it will no longer be available to continue." For an incompatible or invalid save a second paragraph: a copy is set aside first, nothing is replaced if the copy cannot be made, and the copy cannot be opened from the game. No claim about other versions.

**U0-04 Recovered save point.** "The latest save point could not be loaded. An earlier save point of the same voyage is available. Progress made after it is not included in the recovered save."

**U0-05 Cannot be continued.** Two ghost buttons of equal weight, New Game and Play Without Saving, with one line each saying what it does. No Continue. After Play Without Saving the session shows a quiet persistent "Not saving", and Settings says the existing save is kept (05p, 05q).

**U0-06 Storage unavailable.** Unchanged, apart from the top bar and mission text.

**U0-07 / 08 Settings.** The Progress block now has two separate lines when Save Game cannot be used: a dashed line with the reason, and the status line (Saved, Changes since the last save, Progress not saved, Not saved yet) with "Last saved: Day 23 · 08:30 ST · Today, 13:05". One help line: "The game will try to save automatically at the next available checkpoint." The disabled button accepts nothing and no text suggests it did.

**End card (08g, 08h, 08i).** Over the real end card. Reason line: "The day has ended. Manual saving is unavailable at this point." In 08g and 08h the status is "Progress not saved" and the mark stays on the gear; in 08i it is "Saved". The end card itself is not evidence either way.

**U0-09 Autosave feedback.** See section 5.

**U0-10 Stale writer.** "This page can no longer save: the saved voyage was advanced or replaced in another tab or window." The reload returns to the start screen and the saved voyage available there, does not guarantee the other page's voyage, and loses this page's unsaved progress. Button: "Reload and lose unsaved progress". No retry.

**U0-11 Uncertain New Game.** Button "Check and Finish Request". The text says it continues the same confirmed request: it confirms the new voyage if it is in place, or finishes replacing the save if it is not.

**U0-12 Formal timed playtest.** The switch left the start card. It is a row inside Settings → Facilitator tools (closed by default): state "off in this tab", button "Turn on and reload", and a help line that explains the reload and the effect before anything is pressed. The `?playtest=1` address entry stays. When active: the fresh start card, no Continue, the dashed research note in the facilitator line. The participant code plays no part.

**Restore (13a, 13b).** 13a: Continue pressed, top bar still quiet. 13b: the state is installed, the start card is gone, the ordinary gameplay top bar is back with the restored values, and a brief label says where the voyage continues from. No overlay.

## 4. Component placement and specifications

| Component | Placement | Specification |
|---|---|---|
| Start-screen top bar | The existing bar | Shows `.hud-brand` (mountain mark, NORTHLIGHT, M/S CORMORANT: already in the bar's markup), Sound and Settings. Day, place, timeline, morale, cargo and the four voyage buttons are not shown. Nothing new is drawn |
| Saved-voyage line `.sv-voyage` | Start card, directly under the captain line | Max width 640px, hairline rule above and below. Heading in `.start-h`. Main line serif 17–23px with gold middle dots. "Last saved" line 13–15px in mist |
| Actions `.sv-actions` | Under the saved-voyage line or the notice | Existing 44px buttons, 12px apart, each at least 168px wide. The ghost button's outline is 62% mist |
| Choice explanation `.sv-choice` | Under the two actions of a refused save | 13–15px in mist, centred, two lines |
| Notice `.sv-notice` | Start card, under the captain line | Max width 640px, 1px rule, 3px left edge in the tone colour, 22px line icon, heading 15–17px bold, text 14–16px |
| Destructive button `.sv-danger` | New Game sheet | Approved; unchanged |
| Progress block `.sv-save` | First block of Settings | Approved; the reason line `.sv-why` is new: 1px dashed outline, 18px icon, 14.5px text |
| Indicator `.sv-pill`, `.sv-badge` | On and under the gear | Approved; unchanged |
| Playtest row | Settings → Facilitator tools, first row | Existing `.p-row`; state in mono gold; `.btn.ghost`; `.p-help` under it |
| Playtest note `.sv-pt-note` | Start card facilitator line, when active | Mono 12px, 1px dashed gold outline |

## 5. Autosave feedback (specification; no timers are implemented here)

- A verified autosave may show a brief "Saved" under the gear (09a).
- Autosaves that follow closely on one another are **coalesced**: the label is shown once for the group, not once each. The window is for U1 to set; a few seconds is the intent.
- A verified manual save always shows "Progress saved" (09b).
- Ordinary automatic deferral shows nothing in the top bar (09c).
- A manual request that was really accepted and then had to wait shows "Will try to save at the next checkpoint" (09d). With the unavailable button disabled this cannot arise from the button; the frame covers a request accepted at a checkpoint that closed before the save was written.
- A failed save stays visible until a save succeeds (09e, 08h). A stale-writer warning stays (09g).
- Success is shown only after the publication has been verified (`save_published`), never on arrival at a checkpoint, an end card, a settlement or a handoff.
- No artificial delay is added to make the synchronous `PUBLISHING` state visible; it has no frame.
- A formal playtest session shows no autosave-success feedback.

## 6. Desktop layout and accessibility results

**Window sizes.** Every start-card and Settings frame was laid out at 1440 × 900 and representative ones at 1366 × 768 and 1920 × 1080.

- 1440 × 900: all frames fit the stage. The italic lead is shown for a returning player without a notice; it is dropped when a notice is shown.
- 1366 × 768: all frames fit. The italic lead is dropped for returning players and for notices (rule: window height under 820px). The tallest cards (04 and 11) have little room to spare; the measured margins are in the next paragraph.
- 1920 × 1080: all frames fit. The page is about 10px taller than the window; the game itself is 12px taller than the window at this size today, so this is existing behaviour, not a result of the proposal.
- No frame scrolls sideways at any of the three sizes.
- Measured: all 17 start-card states, in both languages, at the three sizes. None is clipped and none scrolls inside the stage. Smallest clear margin above and below the card: 59px at 1440 × 900 (frame 04, Chinese), 37px at 1366 × 768 (11b, English), 102px at 1920 × 1080 (11b, English). Fallback fonts.

**Contrast.** Measured from the computed colours of the preview at 1440 × 900 (WCAG relative luminance). Where a surface is translucent over the scene art, its fill was composited on the hull colour `#12282D`, so those figures are approximations of text over artwork.

| Element | Colour | On | Ratio |
|---|---|---|---|
| saved-voyage line (frame 02) | `#f5f0e5` | `#12282d` | 13.52:1 |
| "Last saved" line (frame 02) | `#b1bdb7` | `#12282d` | 7.92:1 |
| "Saved voyage" heading (frame 02) | `#eac48a` | `#12282d` | 9.33:1 |
| New Game label (frame 02) | `#f5f0e5` | `#12282d` | 13.52:1 |
| New Game outline (frame 02) | `#748482 (62% mist)` | `#12282d` | 3.95:1 |
| Continue Voyage label (frame 02) | `#f5f0e5` | `#213d44` | 10.18:1 |
| notice heading (frame 05a) | `#f5f0e5` | `#12282d` | 13.52:1 |
| notice text (frame 05a) | `#e3e0d6` | `#12282d` | 11.63:1 |
| notice quiet line (frame 05a) | `#b1bdb7` | `#12282d` | 7.92:1 |
| problem icon (frame 05a) | `#c77b67` | `#12282d` | 4.72:1 |
| choice explanation (frame 05a) | `#b1bdb7` | `#12282d` | 7.92:1 |
| caution icon (frame 04) | `#eac48a` | `#12282d` | 9.33:1 |
| information icon (frame 06) | `#6d929f` | `#12282d` | 4.58:1 |
| sheet text (frame 03a) | `#f5f0e5` | `#213d44` | 10.18:1 |
| sheet quiet line (frame 03a) | `#b1bdb7` | `#213d44` | 5.97:1 |
| destructive label (frame 03a) | `#f0c4b7` | `#213d44` | 7.32:1 |
| destructive outline (frame 03a) | `#c77b67` | `#213d44` | 3.56:1 |
| Cancel label (frame 03a) | `#f5f0e5` | `#213d44` | 10.18:1 |
| status head (frame 07a) | `#f5f0e5` | `#12282d` | 13.52:1 |
| status quiet line (frame 07a) | `#b1bdb7` | `#12282d` | 7.92:1 |
| saved icon (frame 07a) | `#9cb8a2` | `#12282d` | 7.16:1 |
| help line (frame 07a) | `#b1bdb7` | `#12282d` | 7.92:1 |
| reason line (frame 08a) | `#f5f0e5` | `#12282d` | 13.52:1 |
| reason icon (frame 08a) | `#b1bdb7` | `#12282d` | 7.92:1 |
| disabled Save Game label (frame 08a) | `#81908e` | `#12282d` | 4.63:1 |
| disabled outline (frame 08a) | `#697a79` | `#12282d` | 3.41:1 |
| failure icon (frame 09s) | `#c77b67` | `#12282d` | 4.72:1 |
| indicator label (frame 09e) | `#f5f0e5` | `#12272c` | 13.68:1 |
| indicator icon (frame 09e) | `#c77b67` | `#12272c` | 4.78:1 |
| gear mark (frame 09e) | `#c77b67` | `#12282d` | 4.72:1 |
| "Saved" icon (frame 09a) | `#9cb8a2` | `#12272c` | 7.25:1 |
| facilitator state text (frame 12b) | `#eac48a` | `#12282d` | 9.33:1 |
| playtest note (frame 12c) | `#eac48a` | `#12282d` | 9.33:1 |

All text is above 4.5:1. All icons and outlines that carry meaning are above 3:1. The New Game outline was 1.9:1 with the hairline rule colour and was raised to 62% mist (3.95:1). The disabled Save Game label is 4.6:1 by design dimmer than an enabled one, and is distinguished also by its dashed outline.

**Not colour alone.** Each tone has its own icon and words: information (circled i), caution (clock-arrow, dashed clock), problem (triangle), stale (two windows), off (slashed circle).

**Keyboard focus (design; nothing is wired).**

- New Game sheet: opens with Cancel focused, shown with the game's gold ring. Order: Cancel, then the destructive action. Escape cancels.
- Start card, returning player: Continue Voyage, New Game, then the facilitator field. Refused save: New Game, Play Without Saving.
- Uncertain New Game: one button, focused.
- Settings: Save Game is first in the panel. When unavailable it stays focusable (`aria-disabled`, not `disabled`) so the reason beside it can be reached and read.
- Facilitator tools: the disclosure summary, then the playtest button.

**Obstruction.** The indicator label covers the right end of the stage's top strip. On the three stills it covers nothing interactive. Other scenes must be checked in U1.

## 7. Dependencies left to U1

1. **Start-screen top bar.** The bar must show no voyage state until play starts or a restore installs the live state, and must not be filled from the save. Today the engine fills it at boot with the opening scene's values.
2. **Start card order and copy.** Layout B for returning players, the new date line and the new mission sentence are production markup and localization changes (`content/meta.js` and its Chinese file).
3. **Play Without Saving.** It is the existing Start on a page whose save was refused (`DISABLED · EXISTING_SAVE_UNUSABLE`). U1 wires the button to that and adds nothing to storage.
4. **The "Last saved" line needs fields `status()` does not give.** `status().saved` has the generation and the checkpoint id; day, ship time and real save time are in the envelope and the boot record.
5. **"Changes since the last save".** U1 must decide what backs this line: `status().pending` today means a save attempt is waiting, which is close but not identical.
6. **Manual request accepted, then deferred (09d).** Needs a way to tell an accepted manual request from an automatic one once it is pending.
7. **Coalescing window** for the "Saved" label, and its duration.
8. **Reasons.** The wording now matches the existing codes; no engine change is needed for it. Settlement and handoff are synchronous and have no wording.
9. **Restore.** `voyage:restored` means the state is installed, not that the restore finished; `resume()` can stay pending. The label says "Continuing from…". A refusal arrives as one reload to card 05f.
10. **Playtest row.** Turning the mode on or off must set or clear the tab flag and reload. Settings must be reachable on the start screen (it is today).
11. **Uncertain New Game lives in the page only.** A reload instead of "Check and Finish Request" shows whatever the head now says.
12. **Progress block on the start screen.** Settings opened from the start screen shows no Progress block (12a, 12b): there is no voyage to save yet.
13. **Checks not made here:** real fonts, a real desktop browser by hand, non-Chromium browsers, the indicator's position in every scene.

**Left to U2:** `formal_playtest: true` on `session_start`; any event for the facilitator's use of the playtest row; decision-event `txn` linkage; `spans_resume`, visibility events, `hidden_ms`. No telemetry is proposed or drawn beyond the run-record row, which reads the existing `status().outbox`.

## 8. Open points

None that blocks the frames. Two things the frames assume and U1 should confirm rather than decide silently:

- The saved-voyage line and the "Last saved" line use the same real time; the start card shows it in full and Settings shows "Today, 13:05" with a full-date fallback for older saves.
- After Play Without Saving the "Not saving" mark stays for the whole session (it is a `DISABLED` state the player chose, shown the same way as storage being unavailable).

## 9. Wording inventory (English and Simplified Chinese)

Existing game strings reused unchanged are not listed. The two start-card strings at the top are changed in the preview only; the production copy change is U1.

| Key | English | 简体中文 | Shown in | Meaning | Technical state or reason |
|---|---|---|---|---|---|
| `start_when` | July 1998 | 1998 年 7 月 | Start card | The date line, without the voyage day | replaces "July 1998 · Day 22 of the voyage" |
| `start_mission` | Your story begins on Day 22 of the voyage. Your mission is to deliver medical and scientific supplies to Northlight Research Station by Day 28, 07:30 ST. | 故事从航程第 22 天开始。你的任务是在第 28 天船时 07:30 前，将医疗与科研物资送达 Northlight 研究站。 | Start card · Your mission | Says where the story starts, apart from any saved progress | approved wording |
| `sum_kicker` | Saved voyage | 已保存的航程 | U0-02, 04 | Heading of the saved-voyage summary | boot: resume |
| `sum_day` | Day {d} | 第 {d} 天 | U0-02, 04 | Voyage day of the saved checkpoint | cursor.day |
| `sum_time` | {t} ST | 船时 {t} | U0-02, 04 | Ship time of the saved checkpoint (never the real time) | cursor.ship_time |
| `sum_route` | Route: {r} | 航线：{r} | U0-02 | The committed route; shown only once one is committed | cursor.route |
| `sum_saved` | Last saved {date}, {time} | 上次保存：{date} {time} | U0-02, 04 | The full local date and time of the save, apart from ship time | meta.saved_at |
| `btn_continue` | Continue Voyage | 继续航程 | U0-02, 04 | Primary action: resume the saved voyage | VoyageSave.resume() |
| `btn_new` | New Game | 开始新航程 | U0-02, 04, 05 | Opens the confirmation; replaces nothing by itself | opens U0-03 |
| `btn_continuing` | Opening your voyage… | 正在打开航程… | Restore · step 1 | Continue was pressed; the saved state is being installed | resume() called, before voyage:restored |
| `ng_title` | Start a new voyage? | 开始新航程？ | U0-03 | Title of the confirmation | newGame() not yet called |
| `ng_body` | Your saved voyage will be replaced. This cannot be undone. | 已保存的航程会被替换，无法恢复。 | U0-03 · healthy save | A healthy save is replaced and is not kept | class null; kept: false |
| `ng_body_what` | Replaces: Day {d} · {t} ST · last saved {date}, {time} | 将被替换：第 {d} 天 · 船时 {t} · 上次保存 {date} {time} | U0-03 · healthy save | Says exactly which voyage is replaced | boot record display fields |
| `ng_body_cannot` | This version of Northlight cannot safely restore the existing save. Starting a new voyage will replace it, and it will no longer be available to continue. | 当前版本的 Northlight 无法安全恢复这份存档。开始新航程将替换原有存档，之后将无法继续原来的航程。 | U0-03 · refused or damaged save | Only what is established: THIS version cannot safely restore it | class DAMAGE / INCOMPATIBLE / INVALID |
| `ng_body_kept` | Before it is replaced, a copy of the existing save is set aside on this device. If the copy cannot be made, nothing is replaced. The copy cannot be opened from the game. | 替换之前，会先在本设备上保留一份原有存档的副本。如果副本没能保留，就不会替换任何内容。这份副本无法在游戏里打开。 | U0-03 · incompatible or invalid save | The kept copy is conditional and is not selectable | northlight.save.kept (INCOMPATIBLE / INVALID only) |
| `ng_cancel` | Cancel | 取消 | U0-03 | Safe default; has focus when the dialog opens | { confirm: false } |
| `ng_go` | Replace and start new | 替换并开始新航程 | U0-03 | Explicit destructive confirmation | newGame({ confirm: true }) |
| `ng_kept_failed_h` | Nothing was replaced | 没有替换任何内容 | U0-03 · result | The copy could not be made, so New Game did not go ahead | KEPT_WRITE_FAILED |
| `ng_kept_failed` | A copy of the existing save could not be set aside on this device, so the save was left exactly as it was. | 没能在本设备上保留原有存档的副本，所以存档原样未动。 | U0-03 · result | Never claim a copy was kept when it was not | KEPT_WRITE_FAILED |
| `ng_notwritten_h` | The new voyage was not started | 新航程没有开始 | U0-03 · result (same card as "Nothing was replaced") | The replacement was definitely not written | HEAD_WRITE_FAILED |
| `ng_notwritten` | Nothing was replaced. You can try again. | 没有替换任何内容。你可以再试一次。 | U0-03 · result |  | HEAD_WRITE_FAILED |
| `ng_changed_h` | This save has changed | 这份存档已经变了 | U0-03 · result | Another tab changed the saved voyage after this page opened | STALE_WRITER / VOYAGE_REPLACED / ADVANCED_ELSEWHERE |
| `ng_changed` | The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current start screen. | 这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入，查看当前的开始页。 | U0-03 · result |  | newGame() refused |
| `btn_reload` | Reload | 重新载入 | U0-03 result, U0-09 | Reload the page | location.reload() |
| `rec_h` | The latest save point could not be loaded | 最近的保存点无法载入 | U0-04 |  | boot: resume, recovered: true |
| `rec_p` | An earlier save point of the same voyage is available. Progress made after it is not included in the recovered save. | 同一段航程里较早的一个保存点可以使用。在它之后的进度不包含在这份恢复出来的存档里。 | U0-04 | No claim that later data was destroyed, no promise to bring it back | readable-head fallback |
| `bad_h` | This saved voyage cannot be continued | 这段已保存的航程无法继续 | U0-05 | Heading shared by every refusal | boot: fresh, exists: true |
| `bad_damaged` | This version of Northlight cannot safely restore the save on this device: the save data is damaged. | 当前版本的 Northlight 无法安全恢复本设备上的存档：存档数据已损坏。 | U0-05 · damaged |  | DAMAGE · NO_USABLE_GENERATION |
| `bad_head` | Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded. | 本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。 | U0-05 · record missing | Fail-closed head policy, in plain words | DAMAGE · HEAD_MISSING / HEAD_UNREADABLE |
| `bad_newer` | This voyage was saved by a newer version of Northlight. This version cannot restore it. | 这段航程是由更新版本的 Northlight 保存的，当前版本无法恢复。 | U0-05 · newer version |  | INCOMPATIBLE · SAVE_VERSION_NEWER |
| `bad_invalid` | The save did not pass this version’s checks, so it was not restored. | 这份存档没有通过当前版本的检查，因此没有恢复。 | U0-05 · invalid state |  | INVALID · WORLD_INVALID / ENVELOPE_* |
| `bad_content` | The save refers to something this version of the game does not have, so it was not restored. | 这份存档用到了当前版本里没有的内容，因此没有恢复。 | U0-05 · unknown content | No other scene is shown in its place | INVALID_RECORD (unknown id) |
| `bad_refused` | Continue Voyage did not work: the save could not be restored. Nothing was changed, and you are back at the start. | “继续航程”没有成功：这份存档无法恢复。没有改动任何内容，现在回到了开始页。 | U0-05 · after Continue | The page reloaded once after a refused restore | RESUME_REFUSED |
| `bad_kept` | The existing save has not been deleted or changed. | 原有存档没有被删除，也没有被改动。 | U0-05 | Closing line of every refusal | slot bytes untouched |
| `btn_nosave` | Play Without Saving | 不保存进度，直接游玩 | U0-05 | Starts a session that keeps the existing save and saves nothing | Start on a fresh page with saving DISABLED · EXISTING_SAVE_UNUSABLE |
| `bad_choice_new` | New Game replaces the existing save, after you confirm. | “开始新航程”会在你确认之后替换原有存档。 | U0-05 | What the first action does | opens U0-03 |
| `bad_choice_keep` | Play Without Saving keeps the existing save. Progress in that session is not saved. | “不保存进度，直接游玩”会保留原有存档；这次游玩的进度不会保存。 | U0-05 | What the second action does | existing stage 3 behaviour |
| `nostore_h` | Progress cannot be saved right now | 现在无法保存进度 | U0-06 | Storage is unavailable in this browser | STORAGE_UNAVAILABLE |
| `nostore_p` | This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed. | 当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。 | U0-06 | Play is not blocked; no Continue is offered | probe write failed |
| `set_progress` | Progress | 航程进度 | U0-07, 08 | Label of the row |  |
| `set_save` | Save Game | 保存进度 | U0-07, 08 | Manual save | VoyageSave.request('manual') |
| `set_auto` | The game will try to save automatically at the next available checkpoint. | 游戏将在下一个可保存的时机尝试自动保存。 | U0-07, 08 | The one line about autosave; promises an attempt, not a result |  |
| `st_saved` | Saved | 已保存 | U0-07, 09 | The game is exactly what is saved | SAVED |
| `st_last` | Last saved: Day {d} · {t} ST · {when} | 上次保存：第 {d} 天 · 船时 {t} · {when} | U0-07, 08, 09 | The last save that succeeded: ship time, then real time | status().saved + saved_at |
| `st_unsaved` | Not saved yet | 尚未保存 | U0-07 | Nothing has been saved in this voyage yet | UNSAVED |
| `st_changed` | Changes since the last save | 上次保存后有新的进度 | U0-08 | The game has moved on since the last save; says nothing about a future save | DEFERRED (pending) |
| `st_failed` | Progress not saved | 进度未保存 | U0-08, 09 | The last save did not succeed | FAILED |
| `st_failed_p` | The last save did not succeed. Your earlier save is still there. | 最近一次保存没有成功。之前的存档仍然保留。 | U0-09 · Settings | Failure stays visible until a save succeeds | FAILED (any reason) |
| `st_failed_full` | This browser has no room left for the save. | 浏览器已经没有空间存放存档。 | U0-09 · Settings | Plain reason for a quota failure | SLOT_WRITE_EXCEPTION |
| `st_failed_keep` | The save on this device could not be checked, so nothing was written over it. Reloading returns to the start screen and whatever save can still be restored; progress since then is lost. | 无法确认本设备上的存档是否完好，因此没有覆盖它。重新载入会回到开始页，以及当时仍能恢复的存档；在那之后的进度会丢失。 | U0-09 · Settings | In-session damage: refusal, not repair | KEPT_GENERATION_* / HEAD_MISSING / HEAD_UNREADABLE |
| `st_retry` | Try again | 再试一次 | U0-09 · Settings | Retry the save now (only where a save is possible) | VoyageSave.request('manual') |
| `st_off` | Not saving | 未在保存 | U0-09 | Saving is off for this page | DISABLED |
| `st_off_store` | This browser is not letting the game store anything. Progress on this page is not saved. | 当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。 | U0-09 · Settings |  | DISABLED · STORAGE_UNAVAILABLE |
| `st_off_refused` | You chose to play without saving. The existing save is kept as it was; progress on this page is not saved. | 你选择了不保存进度直接游玩。原有存档保持原样；这个页面上的进度不会保存。 | U0-05 → Settings | The non-saving session, stated in Settings | DISABLED · EXISTING_SAVE_UNUSABLE |
| `st_stale` | Saving has stopped | 已停止保存 | U0-09, 10 | This page is a stale writer | STALE |
| `ind_saved` | Saved | 已保存 | U0-09 · HUD | Brief confirmation of a verified autosave | save_published (auto) |
| `ind_saved_manual` | Progress saved | 进度已保存 | U0-09 · HUD | Clear confirmation of a manual save that was verified | save_published (manual) |
| `ind_pending` | Will try to save at the next checkpoint | 将在下一个可保存的时机尝试保存 | U0-09 · HUD | Only if a manual request was really accepted and then deferred | request('manual') → DEFERRED, pending |
| `ind_continue` | Continuing from Day {d} · {t} ST | 从第 {d} 天 · 船时 {t} 继续 | Restore · steps 2–4 | Shown while the scene is rebuilt; does not claim the restore is complete | voyage:restored (state installed) |
| `why_busy` | Wait until the current scene or interaction finishes. | 请等待当前场景或互动结束。 | U0-08 |  | BUSY / LIST_RUNNING / TITLE |
| `why_talk` | Wait until the conversation finishes. | 请等待对话结束。 | U0-08 |  | CONVERSATION |
| `why_sheet` | Finish or close the current interaction first. | 请先完成或关闭当前操作。 | U0-08 |  | SHEET_OPEN |
| `why_board` | Unconfirmed plans are not saved. | 尚未确认的计划不会保存。 | U0-08 | Drafts are never saved | BOARD_OPEN |
| `why_replay` | Finish the current part of the replay first. | 请先完成回放的当前部分。 | U0-08 |  | GUIDED_REPLAY / MEMORY_SCENE |
| `why_endcard` | The day has ended. Manual saving is unavailable at this point. | 当天的航程已结束，当前无法手动保存。 | U0-08 | Says nothing about whether the day was saved | END_CARD |
| `why_other` | Manual saving is unavailable at this point. | 当前无法手动保存。 | U0-08 | Fallback for any other restriction | any other NOT_AT_CHECKPOINT reason |
| `stale_p` | This page can no longer save: the saved voyage was advanced or replaced in another tab or window. | 这个页面不能再保存：已保存的航程已在另一个标签页或窗口里被推进或替换。 | U0-10 |  | STALE · ADVANCED_ELSEWHERE / VOYAGE_REPLACED |
| `stale_reload` | Reload and lose unsaved progress | 重新载入，放弃未保存的进度 | U0-10 | The action says what it discards | location.reload() |
| `stale_reload_p` | Reloading returns to the start screen and the saved voyage available there. It does not guarantee that the other page’s voyage can be restored. Unsaved progress from this page will be lost. | 重新载入会回到开始页，以及那里可用的已保存航程。这并不保证另一个页面上的航程一定能恢复。这个页面上未保存的进度将会丢失。 | U0-10 |  |  |
| `ngu_h` | The new voyage could not be confirmed | 无法确认新航程是否已经建立 | U0-11 | Neither success nor failure | NEW_GAME_UNCERTAIN |
| `ngu_p` | You confirmed a new voyage. The game tried to replace the saved voyage but could not read back whether that happened: the earlier save may still be there, or the new voyage may already have replaced it. | 你已确认开始新航程。游戏尝试替换已保存的航程，但没能读回结果：之前的存档可能还在，也可能已经被新航程替换。 | U0-11 |  | head written or not: unknown |
| `ngu_p2` | Check and Finish Request continues that same request: it confirms the new voyage if it is already in place, or finishes replacing the save if it is not. Nothing else is saved until then. | “核对并完成请求”会继续同一次请求：如果新航程已经建立，就予以确认；如果还没有，就完成替换。在此之前不会保存任何其他内容。 | U0-11 | Not a read-only check; never a second New Game | publish() / durable() refuse meanwhile |
| `ngu_check` | Check and Finish Request | 核对并完成请求 | U0-11 | Reconciles the SAME pending replacement | newGame({ confirm: true }) with W.ng set |
| `ngu_still` | It still could not be checked. Try again in a moment. | 仍然无法核对。请稍后再试。 | U0-11 · after a retry |  | NEW_GAME_UNCERTAIN again |
| `pt_label` | Formal timed playtest | 正式计时试玩 | U0-12 · Facilitator tools | Row label | sessionStorage 'northlight.playtest'; also ?playtest=1 |
| `pt_state_off` | off in this tab | 本标签页未开启 | U0-12 · Facilitator tools |  |  |
| `pt_state_on` | on in this tab | 本标签页已开启 | U0-12 · Facilitator tools |  | FORMAL_PLAYTEST |
| `pt_turn_on` | Turn on and reload | 开启并重新载入 | U0-12 · Facilitator tools | The label says the page reloads | sets the tab flag, reloads |
| `pt_turn_off` | Turn off and reload | 关闭并重新载入 | U0-12 · Facilitator tools |  | clears the tab flag, reloads |
| `pt_help` | For this tab only. The page reloads: do this before the participant starts. While it is on, nothing is saved, Continue Voyage is not offered, and a saved voyage on this device is not read or changed. The participant code does not turn it on. | 仅对本标签页有效。页面会重新载入，请在参与者开始之前操作。开启期间不保存任何进度，不提供“继续航程”，本设备上已保存的航程不会被读取或改动。参与者编号不会开启此模式。 | U0-12 · Facilitator tools | Explains the reload before activation |  |
| `pt_note` | Formal timed playtest · this tab only. Saving and Continue Voyage are off. A saved voyage on this device is not read or changed. | 正式计时试玩 · 仅限本标签页。保存进度和“继续航程”已关闭。本设备上已保存的航程不会被读取或改动。 | U0-12 · start card, facilitator line | Research-facing line, mono style, apart from the player card | saving: FORMAL_PLAYTEST |
| `pt_set` | Saving is off for this session. | 本次游玩不保存进度。 | U0-12 · Settings | What the player sees in Settings during a playtest | DISABLED · FORMAL_PLAYTEST |
| `rr_label` | Run record | 游玩记录 | Facilitator tools | Row label | status().outbox |
| `rr_none` | none owed | 无待写记录 | Facilitator tools |  | NONE |
| `rr_written` | written | 已写入 | Facilitator tools |  | WRITTEN |
| `rr_pending` | waiting for the save that owes it | 等待对应的存档发布 | Facilitator tools |  | PENDING · NOT_PUBLISHED |
| `rr_failed` | not written | 未写入 | Facilitator tools | Followed by the raw reason code, for the facilitator only | FAILED · <reason> |
| `rr_note` | The player’s save is not affected. | 玩家的存档不受影响。 | Facilitator tools | A run-record failure is never shown as a save failure |  |

### Wording changed since the first round

| Was (078ce70) | Is (revision 2) | Why |
|---|---|---|
| New Game / 新游戏 | New Game / 开始新航程 | Approved Chinese term |
| Save Game / 保存游戏; Progress / 进度 | Save Game / 保存进度; Progress / 航程进度 | Approved Chinese terms |
| checkpoint / 存档点 | save point / 保存点 | Approved Chinese term |
| Not saved / 未保存 | Progress not saved / 进度未保存 | Approved Chinese term |
| 正式计时测试 | 正式计时试玩 | Approved Chinese term |
| Saved on this device · {date}, {time} | Last saved {date}, {time} / 上次保存 | "Last saved" preferred |
| "It cannot be opened by this or any version." | "This version of Northlight cannot safely restore the existing save…" | Only what is established |
| "Your latest save could not be used… Progress made after it cannot be brought back." | "The latest save point could not be loaded… Progress made after it is not included in the recovered save." | No claim that later data is destroyed |
| "The day has ended and is already saved." | "The day has ended. Manual saving is unavailable at this point." | An end card does not show that the save succeeded |
| Nine reason sentences, some with no code behind them (choice, settlement) | Seven, one per existing reason group | Matches the engine |
| "It will save by itself at the next safe point." and "The game also saves by itself at safe points." | "The game will try to save automatically at the next available checkpoint." (once) | One line; promises an attempt |
| "Will save at the next safe point" as a status | "Changes since the last save" as the status; the reason on its own line | Availability apart from status |
| Check again / 重新核对 | Check and Finish Request / 核对并完成请求 | It is not a read-only check |
| Two stale texts; "Reload and leave this page's progress" | One text; "Reload and lose unsaved progress"; no promise about the other page's voyage | Accuracy |
| Playtest switch "Off / On for this tab" on the start card | Row in Facilitator tools: "off in this tab", "Turn on and reload", help line | Facilitator-only place; reload explained first |
| "To play, start a new game. You will be asked to confirm first." | Two actions and a line for each | Play Without Saving |
| July 1998 · Day 22 of the voyage | July 1998 | Story day stated in the mission instead |

## 10. Screenshot inventory (revision 2)

Folders: `screens/desktop-1440x900/`, `screens/laptop-1366x768/`, `screens/desktop-1920x1080/`. Files are `<frame>_<en|zh>.webp`. Each image carries a "DESIGN PREVIEW rev 2 · not functional" strip above the game frame.

Overviews, in `screens/overview/`:

| File | Contents |
|---|---|
| `01-required-frames-1440-en.jpg` | The required revised frames, 1440 × 900, English |
| `02-required-frames-1440-zh.jpg` | The same in Chinese |
| `03-smaller-laptop-1366.jpg` | Representative frames at 1366 × 768, English and three in Chinese |
| `04-full-hd-1920.jpg` | Representative frames at 1920 × 1080 |
| `05-autosave-feedback.jpg` | The indicator in each case, top bar at full size |
| `06-start-card-all-states-1440-en.jpg` | Every start-card state |
| `07-settings-all-states-1440-en.jpg` | Every Settings state |
| `08-before-after-1440-en.jpg` | Before (078ce70, superseded) and after, for the changed components |

| Frame | Family | State | Captured (window width · language) |
|---|---|---|---|
| `01` | U0-01 | Fresh start, no saved voyage | 1440·EN 1440·ZH 1366·EN 1366·ZH 1920·EN 1920·ZH |
| `02` | U0-02 | Valid save (approved layout B) | 1440·EN 1440·ZH 1366·EN 1366·ZH 1920·EN 1920·ZH |
| `02b` | U0-02 | Valid save, no route yet | 1440·EN |
| `03a` | U0-03 | New Game confirmation · healthy save | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `03b` | U0-03 | New Game confirmation · incompatible or invalid save | 1440·EN 1440·ZH |
| `03c` | U0-03 | New Game confirmation · damaged save | 1440·EN |
| `03d` | U0-03 | Result · the copy could not be made | 1440·EN |
| `03e` | U0-03 | Result · the save changed in another tab | 1440·EN |
| `04` | U0-04 | Recovered earlier save point | 1440·EN 1440·ZH 1366·EN 1366·ZH 1920·EN 1920·ZH |
| `05a` | U0-05 | Cannot continue · damaged | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `05b` | U0-05 | Cannot continue · current-voyage record missing | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `05c` | U0-05 | Cannot continue · newer version | 1440·EN |
| `05d` | U0-05 | Cannot continue · invalid state | 1440·EN |
| `05e` | U0-05 | Cannot continue · unknown content | 1440·EN |
| `05f` | U0-05 | Cannot continue · refused after Continue | 1440·EN 1440·ZH |
| `05p` | U0-05 | Playing without saving · top bar | 1440·EN |
| `05q` | U0-05 | Playing without saving · Settings | 1440·EN 1440·ZH |
| `06` | U0-06 | Storage unavailable | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `07a` | U0-07 | Settings · Save Game available | 1440·EN 1440·ZH 1366·EN 1366·ZH 1920·EN 1920·ZH |
| `07b` | U0-07 | Settings · nothing saved yet | 1440·EN |
| `08a` | U0-08 | Save unavailable · scene or interaction running | 1440·EN 1440·ZH |
| `08b` | U0-08 | Save unavailable · conversation | 1440·EN |
| `08c` | U0-08 | Save unavailable · sheet open | 1440·EN |
| `08d` | U0-08 | Save unavailable · planning board | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `08e` | U0-08 | Save unavailable · replay | 1440·EN |
| `08f` | U0-08 | Save unavailable · any other restriction | 1440·EN |
| `08g` | U0-08 | End card · progress NOT saved (Settings) | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `08h` | U0-08 | End card · progress NOT saved (top bar) | 1440·EN 1440·ZH |
| `08i` | U0-08 | End card · saved (Settings) | 1440·EN |
| `09a` | U0-09 | Indicator · autosave verified | 1440·EN 1440·ZH |
| `09b` | U0-09 | Indicator · manual save verified | 1440·EN 1440·ZH |
| `09c` | U0-09 | Indicator · unsaved or waiting | 1440·EN |
| `09d` | U0-09 | Indicator · manual request accepted, then deferred | 1440·EN |
| `09e` | U0-09 | Indicator · FAILED | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `09f` | U0-09 | Indicator · DISABLED | 1440·EN |
| `09g` | U0-09 | Indicator · STALE | 1440·EN |
| `09s` | U0-09 | Settings detail · FAILED | 1440·EN 1440·ZH |
| `09t` | U0-09 | Settings detail · DISABLED (storage) | 1440·EN |
| `09u` | U0-09 | Settings detail · FAILED, the save cannot be checked | 1440·EN |
| `10a` | U0-10 | Stale writer | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `11` | U0-11 | Uncertain New Game | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `11b` | U0-11 | Uncertain New Game · still unknown after a retry | 1440·EN |
| `12a` | U0-12 | Facilitator controls collapsed | 1440·EN 1440·ZH |
| `12b` | U0-12 | Facilitator controls expanded | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `12c` | U0-12 | Formal timed playtest active | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `12d` | U0-12 | Formal timed playtest active · Facilitator tools | 1440·EN |
| `12e` | U0-12 | Settings during a formal playtest | 1440·EN |
| `13a` | Restore | Restore · Continue selected | 1440·EN 1440·ZH |
| `13b` | Restore | Restore · state installed, story running | 1440·EN 1440·ZH 1366·EN 1366·ZH |
| `14` | Facilitator | Run record not written (facilitator only) | 1440·EN 1440·ZH |
| `14b` | Facilitator | Run record waiting for its save (facilitator only) | 1440·EN |
