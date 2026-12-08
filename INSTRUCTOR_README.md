# Northlight: The Final Passage — prototype for review

A desktop web game for undergraduate business students: you are the captain of a small research supply ship in 1998
and must deliver supplies by Day 28 while balancing **schedule, crew morale and cargo safety**. The learning goals are
judging evidence, deciding under constraints and managing a risk that changes over time. The game never grades you.

## Start it (about one minute)

The game must be served over HTTP (opening `index.html` directly does not load the audio). Python 3 is enough.

- **Windows:** double-click `launch/start-windows.bat`
- **macOS:** double-click `launch/start-mac.command` (first time: right-click → Open)
- **Linux / any terminal:** `sh launch/start-linux.sh`, or in this folder `python3 -m http.server 8000 --bind 127.0.0.1`
  and open <http://127.0.0.1:8000/>

Use a desktop browser (Chrome, Edge or Firefox; window 1366×768 or larger). Language: English or Simplified Chinese
(Settings, or add `#zh` to the address). Fonts load from Google Fonts when online; offline, system fonts are used.

## What is playable (about 40–60 minutes)

1. **Day 22** prologue (a guided first assignment).
2. **Day 23**: a full working day — morning briefing, assigning the crew on the chart table, the 14:00 report and a
   possible 14:10 change of plan, the 17:45 weather picture, and at 18:00 the choice of route: **Outer Pelagic** (open
   sea) or **Sherrard Sound** (inner channel through Gull Cut).
3. **Days 24–25** on the chosen route: daily dispatch, events that only some plans make visible, the results, the
   Captain's Journal with every filed record.
4. After the Day 25 end card, **Continue** opens the **Day 25 Debrief** ("The Wake of Your Decisions"): it is built
   from the voyage you actually played (four short screens; answers are optional and not scored). It ends at the
   **Ending Preview Hub**: three *illustrative* Day 28 endings (Smooth Arrival, Arrival at a Cost, A Troubled Arrival)
   that show the intended three-dimension evaluation. They are design examples, not the result of your voyage.

Days 26–28 are not built. **Return to Main Menu** goes back to the start screen.

## Good to know

- Progress is not saved by default (the save system is built but switched off for this build). To try it, open
  <http://127.0.0.1:8000/?save=1>; Continue Voyage then appears on the start screen.
- Placeholders are labelled as such (some scenery, the Day 28 illustrations). Not every line has a voice recording.
- Session logs for research stay in the browser (local storage); facilitator tools are under Settings.

## Online playtest link

The repository is public, so GitHub Pages can serve it with no build step. The repository owner turns it on once
(Settings → Pages → Build and deployment → *Deploy from a branch* → the release branch, folder `/ (root)` → Save); after
a minute the game is at `https://wyx-nn.github.io/Northlight/`.
