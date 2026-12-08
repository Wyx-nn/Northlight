# Northlight: audio to generate (English prompts)

Common specs for every file: MP3, 44.1 kHz, stereo. Loops must loop seamlessly (no fade at either end).
Loudness: music about -18 LUFS, ambience about -22 LUFS. No vocals, no lyrics, no spoken words in any file.
Setting: a small research supply ship in northern waters, July 1998. Mood: restrained, realistic, not cinematic.

## 1. bgm_reflection.mp3 (highest priority)
Used on: Day 25 Debrief and the Ending Preview page. Length: 2-3 minutes, seamless loop.

Prompt:
Calm, introspective instrumental for a reflective debrief screen. Solo piano with soft sustained strings, slow tempo
(about 60-70 BPM), gentle and unhurried, a quiet northern maritime feeling, like an evening at a ship's chart table
after a long day. Warm but slightly melancholic, never dramatic or sentimental. No drums, no percussion, no vocals,
no sudden swells. Even dynamics so it can sit under on-screen text. Seamless loop.

## 2. Ending themes (three cues, one melody, three treatments)
Used on: the three Day 28 endings. Length: 45-60 seconds each, seamless loop. Same key and tempo for all three.

bgm_ending_smooth.mp3:
Gentle orchestral cue for a ship arriving safely at a remote northern research station on a clear morning. Piano and
light strings with a soft horn, warm and hopeful, a sense of relief and quiet accomplishment, not triumphant. No drums,
no vocals. Seamless loop.

bgm_ending_cost.mp3:
The same melody, more muted: an arrival under an overcast sky. Piano and low strings, restrained and slightly
bittersweet, the goal reached but something lost on the way. Subdued dynamics, no drums, no vocals. Seamless loop.

bgm_ending_troubled.mp3:
The same melody, sparse and low: a late arrival in dim northern summer light at a quiet station. Solo piano with a
distant low cello drone, long silences between phrases, restrained disappointment, not tragic, not dark or scary.
No drums, no vocals. Seamless loop.

## 3. sfx_camera_shutter.mp3 (high priority)
Used on: taking a photograph with the shared instant camera. Length: about 2 seconds, not a loop.

Prompt:
A 1990s instant film camera taking one picture: a crisp mechanical shutter click, immediately followed by the
motorized whir of the photo being ejected from the front of the camera. Close-mic, dry, recorded indoors, no
background noise, no voices.

## 4. sfx_radio_vhf.mp3
Used on: radio calls (the Day 25 call with the research station, local coastal broadcasts). Length: 1.5-2 seconds.

Prompt:
Marine VHF radio handset: the click of the push-to-talk button, a short burst of radio static and squelch, then the
squelch closing with a short tail. Realistic ship's radio in a wheelhouse, slightly band-limited, no voices,
no music.

## 5. amb_engine_room.mp3
Used on: the engine room scene (sea-chest maintenance). Length: 60 seconds, seamless loop.

Prompt:
Interior of a small cargo ship's diesel engine room at sea: a steady, low, rumbling diesel engine close by, the hum
of machinery and ventilation, occasional faint metallic ticks and a soft creak of the hull. Constant and even, no
sudden loud events, no voices, no music. Seamless loop.

## 6. amb_channel_fog.mp3
Used on: Gull Cut, the narrow inner channel where the ship waits for passage. Length: 60 seconds, seamless loop.

Prompt:
A ship idling in a narrow, sheltered channel in light fog: calm water lapping against the hull, a soft distant
engine idle, very distant gull calls, and every 20-30 seconds a faraway bell buoy or a distant foghorn. Quiet,
slightly tense, wide and open. No voices, no music. Seamless loop.

## After generating
Put the files in assets/audio/music (bgm_*), assets/audio/sfx (sfx_*) or assets/audio/ambience (amb_*), with exactly
these names. The game then needs them registered and wired to their scenes (a small code change, done after delivery).
