/* audio */
/* [V2.3 audio] Audio assets are fetched from assets/audio and decoded with Web Audio.
   - Effects: page, stamp, creak, bell replace the synthesised versions (the synth stays as the fallback if decoding fails).
     card_place plays when a crew card lands on a task, work_begins on Start Work, pencil when My Current Read is saved.
     These three listen to the existing log events; they add no event and change no field.
   - Ambience loops complement the synthesised engine and wind. Ocean waves are strongest on the open sea,
     audible on deck, and softer in the sheltered inner passage.
   - Music: bgm_main in the wheelhouse and on Today's Work / Day 11, bgm_decision on the 14:10 and 18:00 boards.
     Recorded speech takes priority over music and ambience. Text-only dialogue also lowers the music.
   Everything goes through the engine's master output, so the Sound button and setting govern all of it.
   The 'music' { track } event is logged when the track changes. */
(function () {
  'use strict';
  const V = window.Voyage; if (!V) return;
  const files = window.VOYAGE_AUDIO_FILES || {};
  const LEVEL = { sfx_page: 0.8, sfx_stamp: 2.4, sfx_creak: 0.8, sfx_bell: 0.8, sfx_card_place: 1.5, sfx_pencil: 1.4, sfx_work_begins: 1.2,
    // second batch: the door and the ladder peak at 0 dB in the files, so they are turned well down and low-passed (SOFT)
    sfx_door_steel: 0.2, sfx_ladder: 0.2, sfx_hull_creak_soft: 2.4, sfx_coffee_pour: 1.8, sfx_cup_clink: 0.28,
    amb_wheelhouse: 0.55, amb_hold: 0.22, amb_mess: 2.4, amb_sherrard: 2.2, amb_foredeck: 0.9, amb_ocean_waves: 1.35,
    bgm_main: 0.23, bgm_decision: 0.24,
    // [2026-12-08] third batch, matched by measured loudness to the beds and music they sit beside: the channel fog to
    // amb_sherrard (-29 dBFS as played), the engine room to amb_hold (-27), the reflection and ending cues to bgm_main (-31)
    amb_channel_fog: 4.8, amb_engine_room: 1.3, bgm_reflection: 0.22, bgm_ending_smooth: 0.21, bgm_ending_cost: 0.23, bgm_ending_troubled: 0.35,
    sfx_camera_shutter: 1.2, sfx_radio_vhf: 0.7 };
  const SOFT = { sfx_door_steel: 3200, sfx_ladder: 3600 };   // low-pass corner in Hz: takes the hard edge off
  const SPEECH_MUSIC_GAIN = 0.34, TEXT_MUSIC_GAIN = 0.58;
  const SPEECH_WAVE_GAIN = 0.30, SPEECH_AMBIENCE_GAIN = 0.62;
  const SPEECH_SONAR_GAIN = 0.15;
  const SFX = { page: 'sfx_page', stamp: 'sfx_stamp', creak: 'sfx_creak', bell: 'sfx_bell' };
  const AMBIENCE = ['amb_wheelhouse', 'amb_hold', 'amb_mess', 'amb_sherrard', 'amb_foredeck', 'amb_ocean_waves', 'amb_channel_fog', 'amb_engine_room'];
  const MUSIC = ['bgm_main', 'bgm_decision', 'bgm_reflection', 'bgm_ending_smooth', 'bgm_ending_cost', 'bgm_ending_troubled'];
  const LOOPS = [...AMBIENCE, ...MUSIC];
  // The Day 28 ending previews (src/ui/ending-preview.js) by view: one melody, three treatments.
  const ENDING_CUE = { a: 'bgm_ending_smooth', b: 'bgm_ending_cost', c: 'bgm_ending_troubled' };
  const buf = {}, raw = {}, ch = {}, speaking = new Set(), speakingKeys = new Set();
  let ctx = null, out = null, decoding = false, track = null, sonar = null;
  const PHONE = { 'NL-MAREK-013': true };
  // Spoken replies when a crew member is put on a task (the quote already shown on the task card). Never blocks planning.
  const BARK = { 'CLAIRE>MF_RADIO': 'NL-CLAIRE-025', 'SAM>HOLD2': 'NL-SAM-029', 'MAREK>SEA_CHEST': 'NL-MAREK-021' };
  let bark = null;
  // Match the three cast recordings around the same median loudness and keep room for background audio.
  const VOICE_LEVEL = { SAM: 0.95, MAREK: 0.82, CLAIRE: 0.8 };
  // Start downloads at page load so the opening dialogue can use the recordings.
  // Playback starts through the engine's existing user-activated AudioContext.
  const downloads = Object.entries(files).map(([key, url]) => {
    const data = fetch(url)
      .then(response => response.ok ? response.arrayBuffer() : null)
      .then(bytes => { if (bytes) raw[key] = bytes; return bytes; })
      .catch(() => null);
    return [key, data];
  });
  // [2026-12-08] Spoken lines (NL-…) are decoded when they are about to be needed, not all at page load: about 170 takes
  // decoded at once would hold a few hundred MB of samples. A dialogue's takes are decoded when it starts; a take asked for
  // before it is decoded still plays, a few ms late, and its length is read from the MP3 frames so the subtitle waits for it.
  const isVoice = key => /^NL-/.test(key);
  const VOICE_KEEP = 48, vOrder = [], vPending = {};
  function decodeVoice(key) {
    if (buf[key]) return Promise.resolve(buf[key]);
    if (vPending[key]) return vPending[key];
    if (!ready() || !raw[key]) return Promise.resolve(null);
    return (vPending[key] = ctx.decodeAudioData(raw[key].slice(0)).then(b => {
      buf[key] = b; vOrder.push(key);
      while (vOrder.length > VOICE_KEEP) { const old = vOrder.shift(); if (!speakingKeys.has(old)) delete buf[old]; }
      return b;
    }).catch(() => null).finally(() => { delete vPending[key]; }));
  }
  // Length of an MP3 (MPEG-1/2 layer III) from its frame headers, in ms.
  function mp3Ms(bytes) {
    const b = new Uint8Array(bytes), BR = [[0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]];
    const SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
    let i = 0, s = 0;
    if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) i = 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | (b[9] & 127));
    while (i + 4 < b.length) {
      if (b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) { i++; continue; }
      const ver = (b[i + 1] >> 3) & 3, br = BR[ver === 3 ? 1 : 0][b[i + 2] >> 4], sr = (SR[ver] || [])[(b[i + 2] >> 2) & 3];
      if (!br || !sr) { i++; continue; }
      const spf = ver === 3 ? 1152 : 576; s += spf / sr;
      i += Math.floor((spf / 8) * br * 1000 / sr) + ((b[i + 2] >> 1) & 1);
    }
    return Math.round(s * 1000);
  }
  // Voiced lines named in the recording registries (VOYAGE_VOICE_LINES: `dialogue#index`, `dialogue#index.option.index`).
  (function attach() {
    const L = window.VOYAGE_VOICE_LINES || {}, D = (V.content && V.content.dialogues) || {};
    Object.keys(L).forEach(id => {
      const [did, path] = id.split('#'); let lines = D[did], ln = null;
      const parts = String(path).split('.');
      for (let j = 0; j < parts.length; j++) {
        if (j % 2 === 0) ln = lines ? lines[+parts[j]] : null;
        else { const o = ln && Array.isArray(ln.choice) && ln.choice.find(x => x.id === parts[j]); lines = o && o.then; ln = null; }
      }
      if (!ln || ln.choice || !files[L[id]]) { console.warn('[audio] voiced line not found:', id); return; }
      if (!ln.voice) ln.voice = L[id];
    });
  })();
  const voiceKeys = lines => { const k = []; (lines || []).forEach(ln => { if (!ln) return; if (ln.voice) k.push(ln.voice);
    if (Array.isArray(ln.choice)) ln.choice.forEach(o => k.push(...voiceKeys(o.then))); }); return k; };
  function ready() {
    const A = V.audio && V.audio(); if (!A) return false;
    if (!ctx) { ctx = A.ctx; out = A.out; }
    if (!decoding) {
      decoding = true;
      for (const [key, data] of downloads) {
        if (isVoice(key)) continue;
        data.then(async bytes => {
          if (bytes) buf[key] = await ctx.decodeAudioData(bytes);
        }).catch(() => { /* keep the existing sound fallback */ });
      }
    }
    return true;
  }
  function shot(name, o) {
    if (!ready() || !buf[name] || !V.settings.sound) return 0;
    o = o || {};
    const s = ctx.createBufferSource(); s.buffer = buf[name]; s.playbackRate.value = o.rate || 1;
    const g = ctx.createGain(); g.gain.value = (LEVEL[name] || 1) * (o.gain || 1);
    if (SOFT[name]) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = SOFT[name]; s.connect(f); f.connect(g); } else s.connect(g);
    g.connect(out); s.start(ctx.currentTime + 0.02 + (o.delay || 0), 0, o.dur || undefined);
    return buf[name].duration * 1000;
  }
  // A loop that cross-fades into itself, so an MP3's edges never click.
  function loop(name) {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(out);
    const b = buf[name], xf = Math.min(2.5, b.duration / 4);
    const one = at => { const s = ctx.createBufferSource(), e = ctx.createGain(), end = at + b.duration; s.buffer = b;
      e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(1, at + xf); e.gain.setValueAtTime(1, end - xf); e.gain.linearRampToValueAtTime(0, end);
      s.connect(e); e.connect(g); s.start(at); s.stop(end + 0.1);
      setTimeout(() => one(end - xf), Math.max(0, (end - xf - ctx.currentTime - 0.3) * 1000)); };
    one(ctx.currentTime + 0.05);
    return g;
  }
  const shown = n => !!(n && !n.hidden && n.getClientRects().length);
  const dialogueOpen = () => shown(document.getElementById('dialogue'));
  function want() {
    const st = V.state, sc = V.content.scenes[st.scene] || {}, art = sc.art, b = document.getElementById('cb'), mode = shown(b) ? b.dataset.mode : null;
    const live = st.started && !st.ended;
    const w = Object.fromEntries(LOOPS.map(k => [k, 0]));
    // The Debrief and the ending previews cover the whole page: no ship beds, only their own music.
    const EP = window.VoyageEndingPreview, DB = window.VoyageDebrief;
    const on = o => !!(o && typeof o.isOpen === 'function' && o.isOpen());
    if (on(EP) || on(DB)) {
      const cue = on(EP) && typeof EP.view === 'function' ? ENDING_CUE[EP.view()] : null;
      w[cue || 'bgm_reflection'] = 1;
      return w;
    }
    // Day 24 keeps its route ambience after the run ends.
    // [2026-12-08] Sherrard Sound's own views: Cape Wren takes the inner-channel ambience of the route's sea view, Gull Cut
    // its own channel-in-fog bed, the engine room the recorded engine room.
    const inner = (art === 'seaview' && (sc.artState || {}).route === 'inner') || art === 'inner_gull' || art === 'inner_cape', outer = art === 'seaview' && !inner;
    const onDeck = live && art === 'vista';
    if (st.started && art === 'inner_gull') {   // Gull Cut: idling in the narrow channel, the recorded channel-in-fog bed
      w.amb_channel_fog = 1;
      w.amb_ocean_waves = 0.25;
    } else if (st.started && inner) {
      w.amb_sherrard = 1;
      w.amb_ocean_waves = 0.4;
    }
    if (st.started && art === 'inner_engine') w.amb_engine_room = 1;   // Days 24–25 run after Day 23 'ended': not under `live`
    if ((st.started && outer) || onDeck) {
      w.amb_ocean_waves = outer ? 1 : 0.85;
      // Keep the original deck bed at full strength if the new loop fails to load.
      w.amb_foredeck = buf.amb_ocean_waves ? 0.44 : 1;
    }
    if (live) {
      if (art === 'wheelhouse' || art === 'logbook' || art === 'chart') w.amb_wheelhouse = 1;
      if (art === 'hold' || art === 'hold2') w.amb_hold = st.scene === 'd11_cove' ? 0.5 : 1;   // at anchor the engine is off: half level
      if (art === 'mess') w.amb_mess = 1;
      if (mode === 'revise' || mode === 'route') w.bgm_decision = 1;
      else if (mode === 'plan' || (art === 'wheelhouse' && sc.period !== 'memory')) w.bgm_main = 1;
    }
    if (speaking.size) {
      for (const key of AMBIENCE) w[key] *= key === 'amb_ocean_waves' ? SPEECH_WAVE_GAIN : SPEECH_AMBIENCE_GAIN;
    }
    const music = speaking.size ? SPEECH_MUSIC_GAIN : dialogueOpen() ? TEXT_MUSIC_GAIN : 1;
    for (const key of MUSIC) w[key] *= music;
    return w;
  }
  function applyMix() {
    if (sonar) updateSonarMix();
    const w = want();
    const time = ctx.currentTime;
    for (const key of LOOPS) {
      if (!buf[key]) continue;
      if (!ch[key] && w[key]) ch[key] = { gain: loop(key).gain, target: 0 };
      const channel = ch[key], target = w[key] * LEVEL[key];
      if (!channel || target === channel.target) continue;
      // Duck promptly at voice onset, then fade the beds back in more gently.
      const fade = speaking.size && target < channel.target ? 0.065 : 0.5;
      channel.gain.setTargetAtTime(target, time, fade);
      channel.target = target;
    }
    return w;
  }

  function updateSonarMix() {
    const voice = V.voice.cur;
    const playing = speaking.size || (voice instanceof HTMLMediaElement && !voice.paused && !voice.ended);
    const target = playing ? SPEECH_SONAR_GAIN : 1;
    if (!sonar) {
      const output = ctx.createGain();
      output.gain.value = target;
      output.connect(out);
      sonar = { output, target };
      return;
    }
    if (target === sonar.target) return;
    sonar.output.gain.setTargetAtTime(target, ctx.currentTime, playing ? 0.012 : 0.10);
    sonar.target = target;
  }

  // Use the echo's own animation clock so the sound follows artwork repaints and never comes from a transition copy.
  document.getElementById('art').addEventListener('animationiteration', e => {
    if (e.animationName !== 'wh-sonar-decay' || !e.target.isConnected || document.hidden ||
      !V.state.started || V.state.ended || !V.settings.sound || !ready() || ctx.state !== 'running') return;
    const animation = e.target.getAnimations?.().find(a => a.animationName === e.animationName);
    if (animation && animation.currentTime - animation.effect.getTiming().delay - e.elapsedTime * 1000 > 160) return;
    updateSonarMix();
    // Each pip starts on a silent bus. Set its gain before the new input becomes active.
    sonar.output.gain.setValueAtTime(sonar.target, ctx.currentTime);
    window.VoyageSfx.sonarPing(ctx, sonar.output);
  });

  const spot = { place: null, at: 0 };
  function tick() {
    if (!ready()) return;
    const w = applyMix();
    // Sparse one-off sounds, at random long intervals (never a rhythm, never a knock): a soft hull creak on deck, at sea and
    // in the hold; a mug touching the table in the mess. Skipped while anything is being said.
    const quiet = !dialogueOpen() && !speaking.size && !V.state.busy;
    const place = w.amb_mess ? 'mess' : (w.amb_foredeck || w.amb_hold) ? 'hull' : null;
    if (place !== spot.place) { spot.place = place; spot.at = ctx.currentTime + 12 + Math.random() * 18; }
    else if (place && quiet && ctx.currentTime > spot.at) { shot(place === 'mess' ? 'sfx_cup_clink' : 'sfx_hull_creak_soft', { rate: 0.94 + Math.random() * 0.12, gain: 0.7 + Math.random() * 0.3 }); spot.at = ctx.currentTime + 24 + Math.random() * 30; }
    const now = w.bgm_decision ? 'bgm_decision' : w.bgm_main ? 'bgm_main' : MUSIC.find(k => w[k]) || null;
    if (now !== track) { track = now; V.log.log('music', { track }); }
  }
  setInterval(tick, 300);

  // Effects: recorded versions of existing sounds; the original action and API are kept as the fallback.
  const orig = window.VoyageSfx && window.VoyageSfx.play;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function play(name) {
    const f = SFX[name]; ready();
    if (f && buf[f] && V.settings.sound) { V.log.log('sfx', { name, played: true, file: true }); await sleep(Math.min(shot(f), name === 'bell' ? 3000 : 1200)); return true; }
    return orig ? orig(name) : false;
  }
  if (window.VoyageSfx) window.VoyageSfx.play = play;
  V.registerAction('sfx', (name, a) => { const p = play(name); return a && a.wait === false ? undefined : p; });
  let radioAt = 0;
  const radio = () => { if (ctx && ctx.currentTime - radioAt < 4) return; radioAt = ctx ? ctx.currentTime : 0; if (shot('sfx_radio_vhf')) V.log.log('sfx', { name: 'radio_vhf', played: true, file: true }); };
  V.onEvent(e => {
    // [2026-12-08] the shared camera (a photograph actually taken), the VHF (the Day 25 11:30 call; local broadcasts heard)
    if (e.type === 'photo_captured' && shot('sfx_camera_shutter')) V.log.log('sfx', { name: 'camera_shutter', played: true, file: true });
    if ((e.type === 'dialogue_start' && e.dialogue === 'outer_d25_04_call') || e.type === 'day_local_radio') radio();
    if (e.type === 'dialogue_start' || e.type === 'ambient_start') voiceKeys(V.content.dialogues[e.dialogue] || []).forEach(decodeVoice);
    if (bark && (e.type === 'run_turn' || e.type === 'chart_close')) { bark.pause(); bark = null; }
    if (e.type === 'assign' || e.type === 'tutorial_assign') { shot('sfx_card_place');
      const k = e.type === 'assign' ? BARK[e.crew + '>' + e.task] : null;
      if (k && V.settings.sound) { if (bark) bark.pause(); bark = voice(k); if (bark) V.log.log('voice_play', { key: k, ms: bark.ms, bark: true }); } }
    else if (e.type === 'run_turn' || e.type === 'tutorial_run_turn') shot('sfx_work_begins');
    else if (e.type === 'read_saved') shot('sfx_pencil');
    else if (e.type === 'drink_poured') shot('sfx_coffee_pour');
    // Ladder: the recording is one footstep, so three are played in a row, each a little different in pitch and level.
    else if ((e.type === 'hotspot_click' && (e.id === 'hold2_below' || e.id === 'h2_ladder')) || (e.type === 'back_click' && e.to === 'd23_deck' && V.state.scene === 'd23_hold2'))
      [[0.05, 0.96, 1], [0.38, 1.04, 0.85], [0.72, 0.92, 0.7]].forEach(([delay, rate, gain]) => shot('sfx_ladder', { delay, rate, gain, dur: 0.6 }));
    else if (e.type === 'hotspot_click' && (e.id === 'door_deck' || e.id === 'wheelhouse_door')) shot('sfx_door_steel');
  });
  // Spoken lines (keys like NL-SAM-001). Returns a handle the engine's Voice can stop, or null if that line has no recording yet.
  function voice(key) {
    if (!ready()) return null;
    if (!buf[key]) {   // not decoded yet: start it now and play it when it is ready (unless stopped first)
      if (!raw[key]) return null;
      let inner = null;
      const h = { ms: mp3Ms(raw[key]) + 350, paused: false, pause() { h.paused = true; if (inner) inner.pause(); }, play() { return null; } };
      decodeVoice(key).then(b => { if (b && !h.paused && V.settings.sound) inner = voice(key); });
      return h;
    }
    const s = ctx.createBufferSource(), g = ctx.createGain(), who = (/^NL-(?:OUTER-|INNER-)?([A-Z]+)-/.exec(key) || [])[1];
    s.buffer = buf[key]; speakingKeys.add(key); g.gain.value = (VOICE_LEVEL[who] || 0.85) * (PHONE[key] ? 1.1 : 1);
    if (PHONE[key]) {   // spoken over the engine-room phone: narrow band, as a telephone carries it
      const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 380; lp.type = 'lowpass'; lp.frequency.value = 2900;
      s.connect(hp); hp.connect(lp); lp.connect(g);
    } else s.connect(g);
    g.connect(out); s.start(ctx.currentTime + 0.03);
    speaking.add(s);
    s.onended = () => { speaking.delete(s); speakingKeys.delete(key); applyMix(); };
    applyMix();
    const h = { ms: Math.round(buf[key].duration * 1000) + 350, paused: false,
      pause() { if (h.paused) return; h.paused = true; try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.03); s.stop(ctx.currentTime + 0.15); } catch (_) { /* ended */ } },
      play() { return null; } };
    return h;
  }
  window.VoyageAudio = { voice, get decoded() { return Object.keys(buf).sort(); }, get downloaded() { return Object.keys(raw).sort(); }, decodeVoice, want, get track() { return track; },
    levels: () => Object.fromEntries(LOOPS.map(k => [k, ch[k] ? +ch[k].gain.value.toFixed(3) : 0])) };
})();
