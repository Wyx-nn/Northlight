/* content/route-outer.js */
/*
 * Northlight — Outer Pelagic: everything that happens ONLY on this route (English).
 *
 * THIS ROUTE'S FILES (a change to this route stays inside them):
 *   content/route-outer.js        scenes, dialogues, notes, inspects (this file)
 *   content/route-outer.zh.js     the same ids in Simplified Chinese
 *   src/art/route-outer.art.js    scenery of this route
 *   src/audio/route-outer.recordings.js   recordings of this route (files under assets/audio/route-outer/)
 * The other route (Sherrard Sound: route-inner) has the same four files. Shared story, rules and code are NOT edited from here:
 * tests/route_boundaries.py checks it, and on a branch named `route-outer/...` refuses any other changed file.
 *
 * IDS  Every scene, dialogue, note and inspect id in this file starts with `d24_outer` or `outer_`. An id that also
 *      exists in another content file is an error (pack.js reports it; the test fails).
 * Uses only what the engine already offers (scene fields and actions as in content/day23.js). If this route needs
 * something the engine cannot do, that is a change to shared code: raise it, do not work around it here.
 *
 * [V2.3 · Day 24 opening] The morning after Point Meridian: scenery for the committed route, one caption, an honest end
 * card. Reached only from the Day 23 end card / recap (chart.js). No Day 24 task, check-in, report, hidden state or
 * outcome exists here; this scene sets no flag and grants no card.
 *
 * [V3.3 content prep · Outer Pelagic Days 24–25] Source: the V3.3 bilingual narrative package (20 story beats,
 * D24-00 … D24-11 and D25-01 … D25-08; string ids NL_D24_… / NL_D25_…). Every spoken or narrated line taken from it
 * carries `src: '<string id>'`; its text is the catalogue text (only the wrapping quotation marks and the emphasis
 * asterisks are dropped, apostrophes are typographic). Do not reword these lines here.
 *   APPROVED CORRECTIONS (Xi Hu, 2026-11-24; consistency with Day 22–23, no change of meaning or speaker). The game's
 *   names win over the catalogue's: Wheelhouse / 驾驶台 (not "Bridge" as a place; spoken calls like "Bridge—Marek" stay),
 *   Foredeck / 前甲板, Cormorant 号, Meridian 岬, Northlight 研究站, 第 24 天 / 第 25 天, 船时 HH:MM. There is no Bridge
 *   Wing location: outdoor beats (sea, sunset, photographs to come) are on the Foredeck. Lines that differ from the
 *   catalogue for this reason: NL_D24_00_001 (zh), NL_D24_02_018 (zh), NL_D25_01_001 (zh), NL_D25_07_010 (en:
 *   "wheelhouse"), and NL_D24_03_016 (en + zh: the coffee is in the glass carafe of the mess's drip machine and the
 *   mugs hang on hooks, as the shared scenery shows it). Every remaining catalogue line needs the same names when
 *   it is brought in; in narration inside the room "bridge intercom" becomes "wheelhouse intercom" and "bridge glass"
 *   becomes "wheelhouse windows", while spoken calls ("Bridge—Marek.") stay as they are.
 *   CONTENT FREEZE (2026-11-24).
 *   Spelling: English text uses "grey", as the rest of the game does (the catalogue has "gray"): here in NL_D24_00_001,
 *   NL_D24_03_011 and NL_D24_03_016; every later line the same.
 *   Photography (NOT built; nothing below offers a photograph). Decided for when the shared photography work brings
 *   these strings in: the three buttons that decline a photograph, NL_D24_03_007, NL_D24_10_005 and NL_D25_02_007,
 *   all read "Don’t Take a Photo" / 「先不拍照」, under their own string ids. Declining closes the photography
 *   interaction and leaves the player where they were exploring: no film used, no photograph made, no change to any
 *   state, no move to another place.
 *   Every approved V3.3 beat stays part of the story, shown here or not (D24-11 included).
 *   NOT CONNECTED. No scene below is reachable from `d24_outer`, from Day 23 or from the board: they are entered only
 *   with `?start=<scene id>` for review. `d24_outer` itself is unchanged (Save/Load stage 2 adds its checkpoint).
 *   ONLY WHAT NEEDS NO STATE. These scenes play the lines that are the same in every voyage. Every line that depends on
 *   the Campaign State (Hold 2 / sea-chest status, who was assigned, the 10:30 observation, the arrival estimate, the
 *   radio owner, film left) is NOT here: the engine's conditions read flags and cards only, and this file must not
 *   keep a state of its own. Those lines stay in the catalogue until the shared selectors exist.
 *   No flag is set, no card is granted, no clock, task, morale value or film count is touched by anything below.
 *   Beat → scene:  D24-00 outer_d24_dawn · D24-02 (Jonas only) outer_d24_handover · D24-03 (hotspots B and D, coffee)
 *   outer_d24_walk_bridge / _deck / _mess · D25-01 (opening, Jonas, radio-window line) outer_d25_morning · D25-07
 *   (hotspot C, first two lines) outer_d25_evening_bridge. Scene ids keep the word `bridge`; the place is the Wheelhouse.
 *   Text held ready but shown by no scene: outer_d24_02_open_work (D24-02 closing line), outer_d24_03_cassette (D24-03
 *   hotspot C: Marek's own cassette in the engine room, no scenery yet; it is NOT the mess's tape player),
 *   outer_d24_10_sunset (D24-10 opening, on the Foredeck: no dusk light yet), outer_d24_11_jonas (D24-11 first line:
 *   a night Wheelhouse does not exist yet, and the evening one must not be shown as night).
 */
window.VOYAGE_CONTENT = {
  scenes: {
    /* ── SCENE · Day 24 opening preview · Outer Pelagic (shown only if this route was committed) ───── */
    d24_outer: {
      period: 'present', day: 'Day 24', place: 'Outer Pelagic · open sea', time: 'Morning',
      art: 'seaview', artState: { route: 'outer' },
      audio: { engine: 0.2, sea: 0.4, wind: 0.4 },
      actors: [], hotspots: [],
      onFirstEnter: [
        // [11-20] The morning title rides on the dawn; the line stays long enough to read and the end card follows by
        // itself with a slow fade, the sea still behind it. No button on the view.
        { title: { kicker: 'Day 24 · Morning', text: 'OUTER PELAGIC', ms: 2300, pass: true } },
        { linger: { id: 'd24_outer', caption: 'Open water stretches to the horizon. No land is visible ahead.', auto: 3800, i18n: ['scenes', 'd24_outer', 'linger'] } },
        { title: { persist: true, prompt: false, fade: true, kicker: 'End of playtest preview', text: 'DAY 24', sub: 'The day’s work and its outcomes are not part of this build.', i18n: ['scenes', 'd24_outer', 'end'] } }
      ]
    },

    /* ── V3.3 · D24-00 · 06:15 · Wheelhouse, entering open water (narration only; not connected) ───────── */
    outer_d24_dawn: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '06:15 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: false, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [], hotspots: [],
      onFirstEnter: [{ dialogue: 'outer_d24_00_open' }]
    },

    /* ── V3.3 · D24-02 · 07:45 · Watch handover: Jonas's report only. The crew's lines about Hold 2, the sea-chest and
       the reassignment depend on the Campaign State and are not played. ───────────────────────────── */
    outer_d24_handover: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '07:45 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [
        { id: 'claire', x: 24, bottom: 0, h: 56 },
        { id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' },
        { id: 'sam', x: 62, bottom: 0, h: 60 },
        { id: 'marek', x: 81, bottom: 0, h: 64, prop: 'thermos' }
      ],
      hotspots: [],
      onFirstEnter: [{ dialogue: 'outer_d24_02_jonas' }]
    },

    /* ── V3.3 · D24-03 · 08:00 · Free look around before work (optional). Here: Claire's sketchbook on the foredeck and
       the coffee corner in the mess. Not here: the photo spot and the photo wall (shared photography), Marek's
       cassette (no engine-room scenery), the way to the assignment board (shared Day 24 dispatch). ──── */
    outer_d24_walk_bridge: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '08:00 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [],
      hotspots: [
        { id: 'outer_door_deck', label: 'Door · out to the foredeck', kind: 'optional', rect: [1400, 220, 200, 700],
          onClick: [{ goto: 'outer_d24_walk_deck', transition: 'light' }] },
        { id: 'outer_stairs_mess', label: 'Stairs · down to the mess', kind: 'optional', rect: [1110, 792, 280, 208],
          onClick: [{ goto: 'outer_d24_walk_mess', transition: 'fade' }] }
      ]
    },
    outer_d24_walk_deck: {
      period: 'present', day: 'Day 24', place: 'Foredeck', time: '08:00 ST',
      art: 'vista',
      audio: { engine: 0.15, sea: 0.4, wind: 0.3 },
      actors: [{ id: 'claire', x: 30, bottom: 6, h: 21 }],
      back: { to: 'outer_d24_walk_bridge', label: 'Back to the wheelhouse', transition: 'fade' },
      hotspots: [
        { id: 'outer_claire_sketchbook', label: 'Claire’s sketchbook', kind: 'optional', actor: 'claire', rect: [-14, -4, 228, 408],
          onClick: [{ dialogue: 'outer_d24_03_sketchbook' }] }
      ]
    },
    outer_d24_walk_mess: {
      period: 'present', day: 'Day 24', place: 'Mess', time: '08:00 ST',
      art: 'mess', artState: { light: 'morning', clock: '08:00', galley: true },
      audio: { engine: 0.3, sea: 0.15 },
      actors: [],
      back: { to: 'outer_d24_walk_bridge', label: 'Back up to the wheelhouse', transition: 'fade' },
      hotspots: [
        { id: 'outer_coffee_corner', label: 'Coffee corner', kind: 'optional', rect: [132, 282, 236, 206],
          onClick: [{ dialogue: 'outer_d24_03_coffee', mode: 'ambient' }] }
      ]
    },

    /* V3.3 · D24-11 · Night · Jonas takes the wheel: NO SCENE YET. The beat is part of the approved story; only its picture
       is missing. The shared wheelhouse has a day and an evening look; the night look is an optional lighting variant of
       the shared art, built on a shared branch (decided 2026-11-24; never redrawn in the route's own art file). When it
       is approved, the scene comes back under its id `outer_d24_night` with the line held ready below, unchanged. */

    /* ── V3.3 · D25-01 · 07:30 · Day 25 morning: the opening narration, Jonas, and Claire's line about the 11:30 radio
       window. Marek's line (mandatory work) and Claire's line about the arrival estimate depend on the Campaign
       State and are not played; Marek is not on stage because where he stands depends on it too. ───── */
    outer_d25_morning: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: '07:30 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [
        { id: 'claire', x: 24, bottom: 0, h: 56 },
        { id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' },
        { id: 'sam', x: 62, bottom: 0, h: 60 }
      ],
      hotspots: [],
      onFirstEnter: [{ dialogue: 'outer_d25_01_open' }, { dialogue: 'outer_d25_01_radio_window' }]
    },

    /* ── V3.3 · D25-07 · Evening · Wheelhouse: Jonas before the night watch (hotspot C, the two lines that are the same in
       every voyage; his line about Marek depends on the Day 25 lock). It stays an Evening beat and does not wait for
       the night look. The narration "Night lamps come on" is approved and stays. VISUAL ACCEPTANCE REQUIREMENT
       (2026-11-24): the final Evening picture must really show the lamps lighting up; today's evening look does not.
       That lighting is shared art work, not done in this file. ──────────────────────────────────────── */
    outer_d25_evening_bridge: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: 'Evening',
      art: 'wheelhouse', artState: { logOpen: false, mug: false, day23: true, evening: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [{ id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' }],
      hotspots: [
        { id: 'outer_jonas_talk', label: 'Jonas', kind: 'optional', actor: 'jonas', rect: [0, 0, 200, 400],
          onClick: [{ dialogue: 'outer_d25_07_jonas' }] }
      ]
    }
  },

  /* ── V3.3 dialogues. `src` = string id in the V3.3 catalogue; the Chinese file holds the same lines in the same order. ── */
  dialogues: {
    /* D24-00 */
    outer_d24_00_open: [
      { src: 'NL_D24_00_001', text: 'At eighteen hundred last night, you brought the Cormorant past Point Meridian and set out onto the outer pelagic track. Overnight, the last of the coastal shoals dropped astern. Beyond the three forward windows there is no coastline left—only grey-blue water and low northern light.' }
    ],
    /* D24-02 · always said */
    outer_d24_02_jonas: [
      { src: 'NL_D24_02_001', who: 'jonas', text: 'Morning, Captain. Quiet watch. Around zero-three-hundred the short chop lengthened into a steady swell—nothing sharp. Engine sounded even from up here.' },
      { src: 'NL_D24_02_002', text: 'Jonas gives a brief nod and heads down the ladder to rest.', do: [{ actor: { id: 'jonas', hide: true, exit: 'down' } }] }
    ],
    /* D24-02 · closing line, always said, but it follows the state-dependent crew lines: held ready, shown by no scene */
    outer_d24_02_open_work: [
      { src: 'NL_D24_02_018', who: 'claire', text: 'Aside from below decks, we haven’t reconciled our run or updated our arrival estimate since clearing the coast—Northlight’s going to ask tomorrow. And if we have the hands to spare, it’s worth checking whether the offshore swell still sits inside our working assumptions.' }
    ],
    /* D24-03 · hotspot B */
    outer_d24_03_sketchbook: [
      { src: 'NL_D24_03_008', text: 'Sea wind tugs at the pages of a small spiral sketchbook weighted against the rail. Two pale fulmars glide along the stern draft without a single wingbeat.' },
      { src: 'NL_D24_03_009', who: 'claire', text: 'They’ve been riding our wake since first light. Three weeks at sea and I still can’t get the curve of their wings right.' },
      { src: 'NL_D24_03_010', who: 'captain', text: 'Going on a postcard to Halifax?' },
      { src: 'NL_D24_03_011', who: 'claire', text: 'Maybe. I can’t write ‘the sea was grey today’ on every postcard. After a while, the family won’t believe a word of it.' }
    ],
    /* D24-03 · hotspot C: held ready, shown by no scene (no engine-room scenery yet) */
    outer_d24_03_cassette: [
      { src: 'NL_D24_03_012', text: 'Beside the red thermos on the workbench sits an old cassette player, a thin acoustic guitar drifting out through tape hiss.' },
      { src: 'NL_D24_03_013', who: 'marek', text: 'Bought it in Prague in ’91. Half the chorus is worn down to static—honestly, it makes the lyrics sound better.' },
      { src: 'NL_D24_03_014', who: 'marek', text: 'The day the diesel drowns out that guitar is the day you start worrying. Wherever you put me on the board, I’ll be there.' }
    ],
    /* D24-03 · hotspot D, coffee corner */
    outer_d24_03_coffee: [
      { src: 'NL_D24_03_016', text: 'Half a pot of strong early-morning coffee sits in the drip machine’s glass carafe, mugs hanging on their hooks while the grey-blue horizon lifts and falls outside the porthole.' }
    ],
    /* D24-10 · mandatory opening: held ready, shown by no scene (no dusk scenery yet) */
    outer_d24_10_sunset: [
      { src: 'NL_D24_10_001', text: 'The cloud bank along the western horizon splits open. Low northern sunlight turns the slate-blue swell dark copper. For a full minute, no one on deck says a word.' },
      { src: 'NL_D24_10_002', who: 'claire', text: 'Twenty-four days out, and this is still the best part of the passage.' },
      { src: 'NL_D24_10_003', who: 'marek', text: 'Quiet, too. Even the hull stops complaining for a minute.' }
    ],
    /* D24-11 · first line, always said: held ready, shown by no scene (no night Wheelhouse yet) */
    outer_d24_11_jonas: [
      { src: 'NL_D24_11_001', who: 'jonas', text: 'I have the wheel, Captain. Today’s logs are all filed on the chart table.' }
    ],
    /* D25-01 · always said */
    outer_d25_01_open: [
      { src: 'NL_D25_01_001', text: 'Day 25. Two days out from the coast, and the offshore swell has leveled into a steady rhythm. Northlight Research Station is close enough now that every choice on today’s board lands directly on arrival readiness.' },
      { src: 'NL_D25_01_002', who: 'jonas', text: 'Morning, Captain. Steady night—log’s on the chart table.', do: [{ actor: { id: 'jonas', hide: true, exit: 'down' } }] }
    ],
    outer_d25_01_radio_window: [
      { src: 'NL_D25_01_009', who: 'claire', text: 'For the eleven-thirty radio window, if we want to coordinate a receiving crew with the station today, someone needs to be assigned to the radio on the board.' }
    ],
    /* D25-07 · hotspot C · always said */
    outer_d25_07_jonas: [
      { src: 'NL_D25_07_010', text: 'Night lamps come on as Jonas climbs to the wheelhouse with a fresh mug of coffee, getting ready to take the night watch.' },
      { src: 'NL_D25_07_011', who: 'jonas', text: 'Almost time to take over. Funny thing—every time we get within two days of port, the ship goes quieter. Nobody’s even sighted the pier yet, and half the crew’s already packing in their heads.' }
    ]
  }
};
