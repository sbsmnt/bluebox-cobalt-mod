# Notice

Cobalt is an unofficial modification of the 1010music bluebox desktop
firmware 1.5.2. It is not made, endorsed or supported by 1010music.

The official firmware is proprietary to 1010music and is not distributed
here. The patchers only work on a copy of the original firmware that you
supply, and they verify it before writing anything. No licence over 1010music
firmware is granted or implied.

## Licence

Copyright (C) 2026 sbsmnt and the Cobalt contributors.

Cobalt is free software: you can redistribute it and/or modify it under the
terms of the GNU General Public License, version 3, as published by the Free
Software Foundation. It is distributed without any warranty; without even the
implied warranty of merchantability or fitness for a particular purpose. The
full text is in [LICENSE](LICENSE).

The licence covers Cobalt's own code and the code adapted from BlueLex. It
does not cover:

- 1010music's firmware, including the short original byte sequences the
  patchers hold so that they can check and restore your file;
- the Mutable Instruments sources in `vendor/mutable/`, which stay under
  their own MIT licence.

A patched `BLUEBOX.BIN` contains 1010music's firmware, so don't share it.
Share the patcher instead.

## Attribution

Parts of Cobalt were adapted from **BlueLex**, the modded firmware for the
1010music Bluebox Euro by lexnels:
https://github.com/lexnels/bluelex-bluebox-euro (reviewed at commit
`c30be5586ec5e81bdeeebfcf7027697e6cb56619`).

Adapted from BlueLex, with every desktop address, hook and call site traced
independently:

- the CPU load indicator (M7 profiler hook and header meter);
- the MAIN → B compressor level and the compressor meter UI approach;
- master saturation (curve and block ramp);
- delay pitch and the delay send to reverb, including the FX-panel placement
  and native list construction.

That code was the starting point for Cobalt, which has modified it for the
desktop since October 2026; the [changelog](CHANGELOG.md) lists the changes by
version. BlueLex is licensed under the GNU General Public License v3.0.

Cobalt's own work includes the compressor gain-reduction meters, the FX1
delay modes (Delay, Granular, Tape, Ducked, Reverse), the FX2 Gazer reverb,
the per-track noise gate, tape-style master saturation, the overdub recording
fix, the theme editor and the browser and Python patchers.

Cobalt's own work also includes the synth tracks' Cluster engine, the track
inserts (drive, filter, frequency shifter and resonator bank), the Out 2
clock, scenes, the MIDI features and the User Settings page.

## Mutable Instruments Plaits

The synth tracks' **VA** engine is the virtual analog engine of Mutable
Instruments **Plaits** by Émilie Gillet
(https://github.com/pichenettes/eurorack), used under the MIT licence. The
original copyright and permission notices are kept in the source files under
`vendor/mutable/`; `vendor/mutable/PROVENANCE.md` lists the pinned commits
and the few marked edits (sample rate and memory layout, no change to the
sound equations).

## Contributions

- Phones Src AUTO, cue icons and greyed unconfigured tracks (v1.2): Milan
  Wulf, [pull request #1](https://github.com/sbsmnt/bluebox-cobalt-mod/pull/1).
- DJ EQ and filter, DJ view, kill buttons and their MIDI learn (v1.3): Milan
  Wulf, [pull request #2](https://github.com/sbsmnt/bluebox-cobalt-mod/pull/2),
  integrated with a faster filter implementation and Cobalt's memory layout.
- SAT insert type: the per-track saturation (Soft curve morphing into an
  overdriven hard clip, with its drive and level compensation) by Alex
  Bonhomme, [pull request #7](https://github.com/sbsmnt/bluebox-cobalt-mod/pull/7),
  integrated as a DRV insert type (Tone is its Curve).
