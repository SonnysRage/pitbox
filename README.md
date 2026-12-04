<div align="center">

<img src="icons/icon-192.png" width="96" alt="">

# PitBox

**Your FPV hangar in your pocket.** Track every LiPo, keep every quad's tune, back up the whole flight controller, and tag your packs with QR codes or NFC stickers.

### [▶ Open PitBox](https://sonnysrage.github.io/pitbox/) · [⬇ Android app (APK)](https://sonnysrage.github.io/pitbox/downloads/PitBox.apk)

Free · runs in your browser · works offline · your data never leaves your phone

<img src="docs/images/packs.png" width="270" alt="Packs with the LiPo hologram"> <img src="docs/images/quads.png" width="270" alt="Quads with the quad hologram"> <img src="docs/images/qr-tag.png" width="270" alt="QR tag for a pack">

</div>

---

## What it does

### 🔋 LiPo tracking
- Cycle count, charge state and health for every pack
- **Storage-charge alarm**: flags packs left fully charged for too long
- Internal resistance log, puffed and retired packs
- One-tap **Log flight / Storage / Charged**

### 🛸 Quads and tunes
- PIDs, rates (Actual, Betaflight, Quick, KISS, Raceflight), filters, notes and a change log per quad
- **Read it straight off the flight controller**: plug the quad in by USB and PitBox fills in the name, firmware, board, motors, PIDs, rates, Feedforward and D Max

### 💾 Drone CLI Backup
- Full Betaflight `diff all` backup over USB: PIDs, rates, filters, modes, OSD, VTX, ports, everything
- **Restore** it back to the flight controller in one tap
- Exports are **byte-for-byte the same as Betaflight Configurator's** (`BTFL_cli_<NAME>_<DATE>_<TIME>_<BOARD>.txt`), so you can restore them in Betaflight too. It also loads Betaflight's own `diff all` and `dump` files.

<img src="docs/images/quad-detail.png" width="270" alt="Quad detail with CLI backup">

### ▦ QR codes and NFC tags
Give every pack and quad its own tag.

- **QR labels**: print a sheet of stickers (A4, 24 labels) or save them as SVG
- **NFC stickers**: write a blank NTAG213/215 sticker from the pack's page (Chrome on Android)
- **Scan** with the button in the top bar: point the camera at a label or tap a sticker and that pack opens, ready to log a flight or mark it charged
- Tags are just links, so **any phone camera** or NFC tap opens PitBox on that pack, even without the app installed

<img src="docs/images/labels.png" width="560" alt="Printed QR labels"><br>
<img src="docs/images/scanner.png" width="270" alt="Scanning a label">

### 🎛 Tune helper
Pick a symptom (propwash, bounce-back, hot motors, wobble, drift…) and get the likely fixes in plain English.

<img src="docs/images/tune.png" width="270" alt="Tune helper">

---

## Android app (APK)
**[Download PitBox 2.0 for Android](https://sonnysrage.github.io/pitbox/downloads/PitBox.apk)** (3.9 MB)

Open it on your phone and tap **Install**. The first time, Android asks you to allow installs from your browser or Files app. It installs as an update over older PitBox versions and keeps your packs and quads. The APK talks to the flight controller over USB through its own native driver, and scans QR labels with the camera. Writing NFC stickers works in the web app in Chrome.

## Install it as an app
- **Android (Chrome):** open PitBox, tap **⋯ → Install app** (or Chrome's menu → *Install app*).
- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.
- **Windows / Mac:** Chrome or Edge, the install icon in the address bar.

It runs full-screen with its own icon and works offline at the field.

## Connecting a quad
Take the props off. Plug the quad into your phone with a USB-C OTG cable (no battery needed, USB powers the flight controller). Close Betaflight Configurator or any app using the port.

| | USB | Bluetooth | QR scan | NFC write / read |
|---|---|---|---|---|
| Android, Chrome | ✅ WebUSB | ✅ BLE serial | ✅ | ✅ |
| Windows / Mac / Linux, Chrome or Edge | ✅ Web Serial | ✅ | ✅ webcam | — |
| iPhone / iPad | — | — | ✅ | — (tapping a tag still opens PitBox) |

Windows needs the flight controller's VCP driver, the same one Betaflight Configurator uses.

## Your data
Everything is stored on your device only. Use **⋯ → Export backup** to save a copy, and **Import backup** to move to a new phone.

## Credits
Made by [@SonnysRage](https://github.com/SonnysRage). Sister app: **[PitBox Tune Lab](https://sonnysrage.github.io/pitbox-tune-lab/)**, the blackbox log analyser.
Open-source parts are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
