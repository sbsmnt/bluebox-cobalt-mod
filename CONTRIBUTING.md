# Contributing to Cobalt

Thanks for helping. Cobalt patches real hardware, so changes reach `main`
only after they have been tested on a bluebox desktop.

## Branches

- **`dev`**: open pull requests here. New features are collected and tested
  on hardware on this branch.
- **`main`**: releases only. Every push to `main` republishes the patcher
  page on GitHub Pages, so `main` changes only when `dev` is merged for a
  tagged release.

If a pull request was opened against `main`, its base will be changed to
`dev`.

## Before opening a pull request

- Build with Arm GNU Toolchain **13.2.Rel1** (see
  [Building from source](#building-from-source)). Other compiler
  versions produce different payloads and a different output SHA256.
- Commit the regenerated `patch_bluebox.html`, `patch_bluebox.py`,
  `patch_manifest.json` and `docs/index.html` from `build.sh`.
- Run `python3 tests/run_checks.py /path/to/BLUEBOX.BIN` and say in the pull
  request which suites you ran.
- Put new code in its own flash gap and backup SRAM line, and say which
  addresses it uses.
- Say what you tested on hardware, and with which firmware.
- Never commit firmware images (`BLUEBOX.BIN`, patched or original).

## Licence of contributions

Cobalt is licensed under the [GNU GPL v3.0](LICENSE). By opening a pull
request you agree that your contribution is released under the same licence,
and confirm that you have the right to release it. If it includes or adapts
someone else's code, name the source and its licence in the pull request.

## Building from source

Requirements: Arm GNU Toolchain **13.2.Rel1** (other GCC versions produce
different payloads), Python 3 and the original firmware.

```sh
ARM_CC=/path/to/arm-none-eabi-gcc ARM_OBJCOPY=/path/to/arm-none-eabi-objcopy \
ARM_NM=/path/to/arm-none-eabi-nm sh build.sh /path/to/BLUEBOX.BIN
```

`build.sh` compiles the payloads into `build/` and regenerates
`patch_bluebox.html`, `patch_bluebox.py`, `patch_manifest.json`, `themes/`
and `docs/index.html`.

### Tests

The tests run the real patched firmware routines in the Unicorn emulator,
compile host-side DSP checks with sanitizers, and drive both patchers.

```sh
python3 -m pip install -r tests/requirements.txt
python3 tests/run_checks.py /path/to/BLUEBOX.BIN
```

They need Node.js and a host C compiler; add `--browser` to also run the
Playwright end-to-end test. Regression tests compare against earlier
development builds kept in `tests/references/` (patch data only, no
firmware). The tests cover correctness, not sound or CPU load on the device.

### Continuous integration and GitHub Pages

`.github/workflows/pages.yml` runs on every push and pull request. It checks
that no firmware image is committed, that the Python sources compile, that
the theme presets load, and that `docs/index.html` matches
`patch_bluebox.html`. It also runs the patcher page tests and the sanitized
DSP host tests. The emulator suite needs the original firmware, so run
`tests/run_checks.py` locally before pushing.

Pull requests go to the `dev` branch; `main` only receives tested releases
(see [Branches](#branches)). On `main`, the workflow then publishes `docs/` (the self-contained patcher
page) to GitHub Pages at [https://sbsmnt.github.io/bluebox-cobalt-mod/](https://sbsmnt.github.io/bluebox-cobalt-mod/).
Enable it once under **Settings → Pages → Build and
deployment → Source: GitHub Actions**.

## Layout

| Path | Contents |
|---|---|
| `src/` | Payload sources (M7 audio core, M4 UI core) and linker scripts |
| `tools/` | Release builder and patcher templates |
| `tests/` | Emulator, host and patcher tests |
| `themes/` | Theme presets as JSON |
| `vendor/mutable/` | Mutable Instruments Plaits and stmlib sources (MIT) for the VA engine |
| `docs/` | GitHub Pages copy of the patcher |
| `assets/readme/` | README and manual images, made by `node tools/readme_images.cjs` from the patcher page |
| `MANUAL.md` | The user manual: every feature, control by control |
| `.github/workflows/` | Checks and Pages deployment |
| `patch_bluebox.html`, `patch_bluebox.py` | Ready-to-use patchers |
