# Kick Kitten v0.2 spec: three pages

Status: design, not built. Old saves and all 21 factory presets must sound the same (every new control defaults to off or neutral). Mockup first, then engine port, then editor.

## Pages
1. **Kick** (today's page): pitch, click, body, sub, layers, drive, Sauce, glue, tone, limiter, Match, Render.
2. **Hardstyle**: style switch, tok, tail tuning, per-part distortion stages, reverse tail.
3. **FX**: effect rack (see below), multiband saturation, dynamic EQ, FX per EQ band.
4. **Mixer**: one strip per part (TOK, BODY, SUB, LAYER 1 to 3, REV) plus a master strip.

## Parts (sources)
TOK (click plus short punch), BODY (sine with pitch drop), SUB (sine at the tail pitch), LAYERS (3 sample layers), REV (reversed tail copy). Each part has level, solo and mute.

## Pitch drop
- Sweep range 0 to 1400 ms (was 8 to 80). 0 means no sweep (starts at tail pitch).
- Pitch dots may sit anywhere from 0 to 1400 ms (was max 100 ms); minimum gap 1 ms stays.
- Kick length must follow the longest of decay and drop.
- Sources for typical values: gabber 10 to 50 ms, hardstyle 20 to 50 ms, 100 to 200 ms and 200 to 400 ms (they disagree, so the range covers all).

## Distortion stages (Hardstyle page)
- Up to 3 stages in series. Each stage: type (Drive, Transistor, Fuzz, Hard clip, Soft clip, Fold), amount, pre-EQ (freq 100 to 3000 Hz, gain -12 to +18 dB, Q), post tone, mix, on/off.
- **Target mask per stage**: tick any of TOK, BODY, SUB, LAYERS, REV. A part not ticked bypasses that stage. This gives "only the click", "only the sub", "tail only, tok stays clean".
- Tok clean switch: TOK skips all stages and joins after the last one (default on in the Hardstyle styles).
- Stages run at the oversampled rate (same 16x final path as now), level-matched so louder never reads as better.
- The old Drive, Transistor, Fuzz, Clip on the Kick page stay as stage 0 on all parts (unchanged sound).

## Tune
Note readout (name plus cents) for the tail pitch, note nudge in semitones and cents, and a key list F1 to C2 for quick tuning.

## Reverse tail
Copy of the tail reversed, high-passed, level, length, lead-in before the hit. Off by default.

## Styles (starting values to tune by ear, not measured)
- **Euphoric**: moderate drive, softer tok, tail tuned, 2 stages.
- **Raw**: heavy 3 stages, pre-EQ boost 400 to 1000 Hz, longer dissonant tail, shorter modern variant.
- **Hardcore (gabber)**: 909-style kick, fast 10 to 50 ms drop, hard clip to near-square, post EQ lower-mid cut, optional phaser or bitcrush before the clip.
- **UK / happy hardcore**: thin research (few sources); presets are a guess.
- **Trance / standard dance**: clean tok, light drive.

## FX page
- **Multiband saturation**: 4 bands (3 crossovers, 40 to 12000 Hz, Linkwitz-Riley), each band: type, drive, mix, level, solo, mute. Linear-sum neutral when all drives are 0.
- **Dynamic EQ**: 6 bands (low shelf, 4 bells, high shelf). Per band: freq, gain, Q, threshold, ratio, attack, release, mode (static, cut when above, boost when above, boost when below). Live gain-reduction ring per band.
- **FX per EQ band**: each dynamic band has a small FX slot applied to what that band selects: saturation, transient, bitcrush, none. Implementation: split the band with its filter pair, process, add back (parallel), so bands never fight each other.
- dB scale on every meter, hover info bubbles, no scrollbars.

## FX rack (FX page)
- Effects: EQ (parametric, 6 bands), OTT-style multiband upward/downward compressor, opto-style compressor, multiband compressor, reverb (short room to plate, high-passed, mono-safe), limiter, plus the saturation and dynamic EQ above.
- The same rack exists in two places: **per part** (each part has its own chain, up to 4 slots, drag to reorder) and **master** (after the part sum, before Sauce, glue and limiter).
- Reverb on a kick is a tail shaper: pre-delay, size, damping, high-pass, mix; render length grows with it, and a tail cap protects the render.
- Original DSP only (no copied presets or code); each effect gets a level-match so louder never reads as better.
- Latency: lookahead limiter and multiband crossovers report exact latency; offline render compensates it.

## Reverb tail control (decided 2026-12-06)
Reverb is not capped in post. Two exact tools on the FX page instead:
- **Multiband reverb**: 4 bands (crossovers), each band has mix, decay, pre-delay, damping and **Stop at (ms)**: the band's reverb is faded out and cut at exactly that time after the hit, so you choose where the reverb lives (for example sub band 0 ms = dry, mids 300 ms, highs 900 ms).
- **Multiband gate**: 4 bands, each with threshold, attack, hold, release, range, and a **time gate** mode that closes the band at an exact ms after the hit whatever the level.
The render length grows to the longest Stop at (hard limit 3000 ms), so nothing is cut by accident.

## Stereo (decided 2026-12-06)
- Every part strip in the Mixer has **Pan, Width, Mono** (Mono forces centre and no width; default is centre, mono-compatible).
- Width on a mono part adds decorrelated side content above about 250 Hz only, so the sum stays mono-safe.
- The engine runs 1 channel when everything is centred and 2 linked channels otherwise; glue, limiter and saturation share detectors so the image does not shift.
- Master: **Mono below** frequency (default 120 Hz) and a **multiband widener** on the FX page (4 bands, width 0 to 200 percent each, lowest band mono by default).
- Mixer strips: TOK (synth click), BODY, SUB, LAYER 1 to 3 (these hold the click and attack samples, each strip shows its source name), REV.

## Mixer page
- One strip per part: level fader with dB scale, pan is not used (kick stays mono), mute, solo, polarity flip, nudge in ms (phase and timing between layers), high-pass and low-pass, send to the part's FX chain (open it from the strip), meter with dB scale.
- Master strip: output fader, true-peak meter, LUFS readout, mono check, the current phase-align toggle.
- Solo and mute are for auditioning and never change the exported kick unless the user leaves them set.
- Mixer values are saved with the preset.

## Rules carried over
No telemetry. Offline installers. Parity test between JS mockup and C++ on every factory preset. Version, backup v1 first, ship as v0.2.0.
