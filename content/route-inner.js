/* content/route-inner.js */
/*
 * Northlight — Sherrard Sound: everything that happens ONLY on this route (English).
 *
 * THIS ROUTE'S FILES (a change to this route stays inside them):
 *   content/route-inner.js        scenes, dialogues, notes, inspects (this file)
 *   content/route-inner.zh.js     the same ids in Simplified Chinese
 *   src/art/route-inner.art.js    scenery of this route
 *   src/audio/route-inner.recordings.js   recordings of this route (files under assets/audio/route-inner/)
 * The other route (Outer Pelagic: route-outer) has the same four files. Shared story, rules and code are NOT edited from here:
 * tests/route_boundaries.py checks it, and on a branch named `route-inner/...` refuses any other changed file.
 *
 * IDS  Every scene, dialogue, note and inspect id in this file starts with `d24_inner` or `inner_`. An id that also
 *      exists in another content file is an error (pack.js reports it; the test fails).
 * Uses only what the engine already offers (scene fields and actions as in content/day23.js). If this route needs
 * something the engine cannot do, that is a change to shared code: raise it, do not work around it here.
 *
 * [V2.3 · Day 24 opening] The morning after Point Meridian: scenery for the committed route, one caption, an honest end
 * card. Reached only from the Day 23 end card / recap (chart.js). No Day 24 task, check-in, report, hidden state or
 * outcome exists here; this scene sets no flag and grants no card.
 */
window.VOYAGE_CONTENT = {
  scenes: {
    /* ── SCENE · Day 24 opening preview · Sherrard Sound (shown only if this route was committed) ───── */
    d24_inner: {
      period: 'present', day: 'Day 24', place: 'Sherrard Sound · inner passage', time: 'Morning',
      art: 'seaview', artState: { route: 'inner' },
      audio: { engine: 0.25, sea: 0.15, wind: 0.1 },
      actors: [], hotspots: [],
      onFirstEnter: [
        // [Save/Load stage 2] Checkpoint: the Day 24 handoff has happened (on entering this scene). Everything below is presentation.
        { checkpoint: 'd24_inner_open' },
        { title: { kicker: 'Day 24 · Morning', text: 'SHERRARD SOUND', ms: 2300, pass: true } },
        { linger: { id: 'd24_inner', caption: 'The coastline comes into view on either side as the Cormorant follows the inner passage.', auto: 3800, i18n: ['scenes', 'd24_inner', 'linger'] } },
        { title: { persist: true, prompt: false, fade: true, kicker: 'End of playtest preview', text: 'DAY 24', sub: 'The day’s work and its outcomes are not part of this build.', i18n: ['scenes', 'd24_inner', 'end'] } }
      ]
    }
  }
};
