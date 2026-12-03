<p align="center">
  <a href="https://sbsmnt.github.io/bluebox-cobalt-mod/"><img src="assets/readme/hero.svg" alt="Cobalt: firmware mod for the 1010music bluebox desktop" width="900"></a>
</p>

<p align="center">
  <b>A synth on every track, insert effects, spectral FX, a DJ EQ, scenes and more for the 1010music bluebox desktop.</b>
</p>

<p align="center">
  <a href="https://sbsmnt.github.io/bluebox-cobalt-mod/"><img src="https://img.shields.io/badge/patch-in%20your%20browser-9455fa" alt="Patch in your browser"></a>
  <a href="https://github.com/sbsmnt/bluebox-cobalt-mod/tags"><img src="https://img.shields.io/github/v/tag/sbsmnt/bluebox-cobalt-mod?sort=semver&label=version&color=4b93bb" alt="Latest version"></a>
  <img src="https://img.shields.io/badge/bluebox%20desktop-1.5.2-2f6d93" alt="For bluebox desktop firmware 1.5.2">
  <a href="https://github.com/sbsmnt/bluebox-cobalt-mod/actions/workflows/pages.yml"><img src="https://github.com/sbsmnt/bluebox-cobalt-mod/actions/workflows/pages.yml/badge.svg?branch=main" alt="Checks"></a>
</p>

<p align="center">
  <a href="https://sbsmnt.github.io/bluebox-cobalt-mod/"><b>Open the patcher</b></a> ·
  <a href="MANUAL.md">User manual</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#support">Support</a>
</p>

> [!NOTE]
> This is the `dev` branch: v1.3 while it is tested on hardware. The current
> release is [on `main`](https://github.com/sbsmnt/bluebox-cobalt-mod/tree/main).

Cobalt is a free, unofficial firmware mod for the bluebox desktop. The
patcher runs entirely in your browser: it takes your own copy of the
official 1.5.2 firmware and writes a new `BLUEBOX.BIN`. Nothing is uploaded,
no firmware is distributed here, and the same page turns a Cobalt file back
into the exact official one.

> [!WARNING]
> Cobalt is not made, endorsed or supported by 1010music. Keep a copy of your
> original firmware and back up your projects before installing.

## What's new in 1.3

| | |
|---|---|
| **Synth tracks** | Any track can play a built-in mono synth from MIDI, with no input needed. Two engines: **VA** (from Mutable Instruments Plaits) and **Cluster**, Cobalt's own four-oscillator engine. Resonant filter, two envelopes, two LFOs and Drone. [More](MANUAL.md#synth-tracks) |
| **Track inserts** | One insert per track in three groups: **DRV** (CLIP, SAT, FOLD, WRAP), **FLTR** (LP, BP, HP, DJ, with resonance and an envelope follower) and **SPEC** (frequency shifter and a tuned resonator bank that rings chords). [More](MANUAL.md#track-inserts) |
| **Spectral FX1** | A second page of FX1 sends: **Stasis** (spectral freeze, synced or held by hand), **Flux** (spectral blur that smears notes into a wash) and **Spiral** (a frequency-shift delay whose repeats climb or fall forever). The XY pad plays them. [More](MANUAL.md#stasis) |
| **DJ EQ and filter** | A 4- or 3-band DJ EQ with kills and a low-/high-pass filter on every track, with crossovers modelled on known mixers. Free when centred. [More](MANUAL.md#dj-eq-and-filter) |
| **Out 2 clock** | Out 2 left and right send analog clock pulses, 1–24 PPQ each, for modular gear. [More](MANUAL.md#out-2-clock) |
| **And also** | Scenes now hold inserts and DJ EQ · MIDI Learn on every Cobalt control · a `DEFAULT` project becomes your new-project template · User Settings · the start-up screen shows the Cobalt version |

<p align="center">
  <img src="assets/readme/spiral.svg" alt="Spiral: each repeat is shifted by the same number of Hz again" width="49%">
  <img src="assets/readme/synth.svg" alt="Synth voice and modulation routing" width="49%">
</p>

Thanks to [Milan Wulf](https://github.com/milanwulf) for the DJ EQ and
[Alex Bonhomme](https://github.com/alexbonhomme) for the SAT saturation.

## Everything Cobalt adds

| Area | Features |
|---|---|
| **Sound sources** | [Synth tracks](MANUAL.md#synth-tracks): VA and Cluster engines, MIDI or Drone |
| **On every track** | [Track inserts](MANUAL.md#track-inserts) · [DJ EQ and filter](MANUAL.md#dj-eq-and-filter) · [Noise gate](MANUAL.md#noise-gate) |
| **FX1 sends** | [Delay modes](MANUAL.md#fx1-delay-modes): Warp, Granular, Tape, Ducked, Reverse · Spectral: [Stasis](MANUAL.md#stasis), [Flux](MANUAL.md#flux), [Spiral](MANUAL.md#spiral) |
| **FX2 send** | [Gazer](MANUAL.md#fx2-gazer-reverb): a huge modulated shoegaze reverb with fuzz |
| **Master** | [Saturation](MANUAL.md#master-saturation) (Soft and Tape) · [compressor and CPU meters](MANUAL.md#meters) |
| **Performance** | [Scenes](MANUAL.md#scenes): 16 per project, instant recall, by Program Change · [Phones AUTO cue](MANUAL.md#phones-auto-cue) |
| **MIDI** | [MIDI Learn](MANUAL.md#midi) on everything · Map CC Sync for LED-ring and motor-fader controllers · MIDI Out thru · Clock Src · project load by Bank Select |
| **Studio** | [Out 2 clock](MANUAL.md#out-2-clock) · [overdub recording fix](MANUAL.md#overdub-recording-fix) · [DEFAULT template and User Settings](MANUAL.md#user-settings-and-the-default-template) |
| **Look** | [Themes](MANUAL.md#themes): 20 presets or your own, with a live preview of the device screens |

<p align="center">
  <img src="assets/readme/screens-synthwave.svg" alt="MIXER, EQ and MAIN screens in the Synthwave theme (patcher preview)" width="100%">
  <br><sub>The Synthwave theme, as previewed in the patcher</sub>
</p>

## Install

1. Open the patcher at
   [sbsmnt.github.io/bluebox-cobalt-mod](https://sbsmnt.github.io/bluebox-cobalt-mod/),
   or open `patch_bluebox.html` from this repository in any modern browser.
2. Drop the **original official desktop 1.5.2 `BLUEBOX.BIN`** on the drop
   zone (or click to browse). Other versions and already-patched files are
   refused.
3. Pick a theme preset or build your own, then **Verify and prepare
   download**.
4. Install the new `BLUEBOX.BIN` with the usual SD-card procedure.
5. Check the version: the start-up screen reads **1.5.2 Cobalt 1.3** in the
   bottom-right corner, and the middle TOOLS field shows **Cblt 1.3**
   (**Cblt 1.3d** on development builds).

**Going back:** tick **Restore the original** on the same page and choose
your Cobalt `BLUEBOX.BIN`. The page rebuilds the exact official 1.5.2 file.

<details>
<summary>Command-line patcher</summary>

```sh
python3 patch_bluebox.py /path/to/BLUEBOX.BIN --check
python3 patch_bluebox.py /path/to/BLUEBOX.BIN --output /path/to/new/BLUEBOX.BIN
python3 patch_bluebox.py /path/to/BLUEBOX.BIN --theme themes/synthwave.json --output /path/to/new/BLUEBOX.BIN
python3 patch_bluebox.py /path/to/cobalt/BLUEBOX.BIN --restore --output /path/to/original/BLUEBOX.BIN
```

</details>

## FAQ

**Which bluebox and firmware does it work with?**
The bluebox desktop with the official firmware 1.5.2 only. The patcher
checks the file and refuses anything else. For the bluebox Euro, see
[BlueLex](https://github.com/lexnels/bluelex-bluebox-euro).

**Where do I get the 1.5.2 firmware?**
From 1010music's own firmware download. Cobalt never distributes it.

**How do I update from an older Cobalt?**
Patch your original 1.5.2 `BLUEBOX.BIN` with the new page. If you no longer
have it, **Restore the original** rebuilds it from your Cobalt file first.

**How much CPU do the new features use?**
Roughly 6 % per synth track, 1–3 % per insert and about 3 % per track using
the DJ EQ (nothing when it's centred). The CPU bar next to the clock shows
the load at all times.

**Something doesn't work. Where do I report it?**
Open an [issue](https://github.com/sbsmnt/bluebox-cobalt-mod/issues) with
what you did, what you expected and your Cobalt version from the start-up
screen.

## Contributing

Pull requests go to the `dev` branch and are tested on hardware before a
release. [CONTRIBUTING.md](CONTRIBUTING.md) explains the branches, how to
build from source with the Arm GNU Toolchain 13.2.Rel1, and how to run the
emulator tests.

## Support

Cobalt is free and made in my spare time. If it's become part of your
setup and you'd like to support its development, you can buy me a coffee
on Ko-fi. Thank you!

[![Support Cobalt on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/D5Y72BR72P)

## Credits

Cobalt builds on **[BlueLex](https://github.com/lexnels/bluelex-bluebox-euro)**,
the modded firmware for the bluebox Euro by lexnels: the CPU load indicator,
the compressor level and meter approach, the Soft master saturation and the
delay pitch and send to reverb were adapted from it, with every desktop
address and hook traced independently. The synth's VA engine is
Mutable Instruments **Plaits** by Émilie Gillet (MIT licence, notices kept in
`vendor/mutable/`). The DJ EQ is by [Milan Wulf](https://github.com/milanwulf),
who also contributed Phones AUTO cue, and the SAT saturation by
[Alex Bonhomme](https://github.com/alexbonhomme).
[NOTICE.md](NOTICE.md) has the full attribution and disclaimer.
