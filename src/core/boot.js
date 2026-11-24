/* Northlight — boot barrier [Save/Load stage 1 · docs/save-load-architecture.md §6.1, §8.4]
   Runs after the content and before every other script. It decides, once, whether this page starts a fresh voyage or
   resumes a recorded one, and publishes the answer as window.VoyageBoot (frozen, not replaceable):

     { mode: 'fresh' | 'resume', reason, fixture, save, checkWorld }

   The hidden world is rolled while chart.js loads, so a recorded world has to be known and checked before that file
   runs: that is the whole reason this script exists.

   STAGE 1: the only source is the TEST FIXTURE. It is read from its own key, and only when the page is opened with the
   test flag (?fixture=1). An ordinary page load never looks at it, so a player can never resume from a fixture. There
   is no player save yet: no slot, no Continue, nothing here writes to storage.

   The world block is exactly five fields. `hold2` is the outcome; the other four are a record of how it came about.
   VoyageWorld's `hidden` and `key` are derived from `hold2` in chart.js and are never stored. `roll` is not checked
   against `hold2`: a world set by hand, or made before a change of the slack chance, is valid as recorded.

   Nothing in here may throw past the outer try: a bad record must leave the page able to start normally. */
(() => {
  'use strict';
  const FIXTURE_KEY = 'northlight.test.fixture', FIXTURE_FLAG = 'fixture';
  const WORLD_KEYS = ['hold2', 'roll', 'seed', 'seedFixed', 'source'];
  const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
  // null when the block is a valid serialized world, else what is wrong with it.
  function checkWorld(w) {
    if (!isObj(w)) return 'NOT_AN_OBJECT';
    const keys = Object.keys(w).sort();
    if (keys.length !== WORLD_KEYS.length || keys.some((k, i) => k !== WORLD_KEYS[i])) return 'FIELDS';
    if (!Number.isInteger(w.seed) || w.seed < 0 || w.seed > 999999999) return 'SEED';
    if (typeof w.seedFixed !== 'boolean') return 'SEED_FIXED';
    if (typeof w.roll !== 'number' || !Number.isFinite(w.roll) || w.roll < 0 || w.roll > 1 || Math.round(w.roll * 1000) / 1000 !== w.roll) return 'ROLL';
    if (w.hold2 !== 'LATENT_SLACK' && w.hold2 !== 'NOMINAL_TENSION') return 'HOLD2';
    if (w.source !== 'seed' && w.source !== 'manual') return 'SOURCE';
    return null;
  }
  const freeze = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.keys(o).forEach(k => freeze(o[k])); } return o; };
  const out = { mode: 'fresh', reason: 'NO_SAVE_SOURCE', fixture: false, save: null, checkWorld };
  try {
    let flag = false;
    try { flag = new URLSearchParams(location.search).get(FIXTURE_FLAG) === '1'; } catch (_) { flag = false; }
    if (flag) {
      const raw = localStorage.getItem(FIXTURE_KEY);
      if (raw == null) out.reason = 'NO_FIXTURE';
      else {
        const o = JSON.parse(raw);
        if (!isObj(o) || o.format !== 'northlight.save') out.reason = 'NOT_A_SAVE';
        else if (o.save_version !== 1) out.reason = 'SAVE_VERSION';
        else if (o.origin !== 'test-fixture') out.reason = 'NOT_A_FIXTURE';   // the fixture key holds fixtures only
        else if (checkWorld(o.world)) out.reason = 'WORLD_INVALID';
        else { out.mode = 'resume'; out.reason = null; out.fixture = true; out.save = freeze(o); }
      }
    }
  } catch (_) { out.mode = 'fresh'; out.reason = 'BOOT_ERROR'; out.fixture = false; out.save = null; }
  try { Object.defineProperty(window, 'VoyageBoot', { value: Object.freeze(out), writable: false, configurable: false, enumerable: true }); }
  catch (_) { window.VoyageBoot = Object.freeze(out); }
})();
