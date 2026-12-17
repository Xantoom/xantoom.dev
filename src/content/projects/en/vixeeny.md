---
name: Vixeeny
tagline: Screenshots and screen recording for Windows.
description: A native screenshot and screen recording app for Windows 10 and 11, written in Rust.
status: stable
order: 3
logo: vixeeny
colors: ["#7287fd", "#b7bdf8"]
repo: https://github.com/Xantoom/Vixeeny
license: GPL-3.0 or later
platforms: [windows]
stack: [Rust, Direct2D, FFmpeg]
features:
  - title: "Capture"
    text: "Captures a region, a window, a screen, all monitors or a full page by scrolling it."
  - title: "Image formats"
    text: "Saves as PNG, JPEG, WebP, AVIF or JPEG XL, keeping HDR or converting it to SDR."
  - title: "Editor"
    text: "Adds arrows, shapes, text, highlights and numbered steps, blurs or pixelates."
  - title: "Text recognition"
    text: "Copies the text of a region to the clipboard, without opening the editor."
  - title: "Video"
    text: "Records in H.264, HEVC, VP9 or AV1, encoded by NVIDIA NVENC, AMD AMF, Intel QuickSync or the processor."
  - title: "Audio"
    text: "Puts game sound, microphone and chosen programs on separate tracks."
  - title: "Replay"
    text: "Keeps the last minutes in memory, saves them with one shortcut and lets you trim them first."
  - title: "Games"
    text: "Sorts captures into one folder per game. Also works in games started as administrator, with the install for all accounts."
  - title: "Updates"
    text: "Updates in the background, checks the signature and rolls back if the new version fails."
---

Vixeeny sits in the notification area and waits for a shortcut: nothing shows until then. The resident program is separate from the rest: at rest it takes no processor time and about 55 MB of memory. The app itself only starts for an action and closes afterwards.

The interface is native, drawn with **Direct2D**. Video is encoded with **FFmpeg**, and text recognition is the one built into Windows, on the computer. The only network connections are the updates, from GitHub, and sending a problem report when asked to ([privacy](/en/privacy/#vixeeny)).

The installer and the portable `.zip` are on the GitHub releases page, for 64-bit Windows 10 and 11. The installer offers two choices: for all accounts on the PC (the default, needed for games started as administrator) or for your account only.

They are not signed with a paid certificate. SmartScreen may show a warning on first launch: "More info", then "Run anyway". Smart App Control, on by default on some fresh Windows 11 installs, can block the installer without a choice: the known limitations, this one included, are described in the repository.

The interface is in French and English.
