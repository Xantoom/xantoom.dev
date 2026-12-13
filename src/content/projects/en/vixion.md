---
name: Vixion
tagline: Self-hosted Twitch stream recorder, chat included.
description: A self-hosted app that records every broadcast of selected Twitch channels, chat included, and plays them back in the browser.
status: stable
order: 2
logo: vixion
colors: ["#ffd36e", "#ff94bf"]
install: https://github.com/Xantoom/Vixion#quick-start
repo: https://github.com/Xantoom/Vixion
license: AGPL-3.0
platforms: [docker]
stack:
  [
    Rust,
    axum,
    Tokio,
    SQLite,
    React,
    TypeScript,
    Tailwind CSS,
    Vite,
    TanStack Router,
    TanStack Query,
    Zustand,
    Mediabunny,
    Docker,
  ]
features:
  - title: "Automatic recording"
    text: "Records every broadcast of the channels you follow as soon as it starts, at source quality. HEVC and AV1 are kept as Twitch sends them, or H.264 only if you prefer."
  - title: "Chat"
    text: "Records the chat and replays it in sync with the video, with Twitch, 7TV, BetterTTV and FrankerFaceZ badges and emotes. A click on a message's time takes the video to that moment."
  - title: "Ads"
    text: "With a Turbo or subscriber account, Twitch sends no ads. Without one, Vixion switches players when an ad starts: a short gap replaces the ad."
  - title: "Player"
    text: "Shows video and chat side by side, resumes where you left off, evens out the sound with a compressor and saves the frame on screen as a PNG."
  - title: "Downloads"
    text: "Downloads the video, the chat as JSON, or the chat as ASS subtitles."
  - title: "Disk space"
    text: "Deletes recordings after 14 days by default, except the ones you keep, and the oldest first when space runs low. Statistics show what each streamer takes."
  - title: "Several people"
    text: "Administrators, users and custom roles, with permissions per role and per person."
  - title: "Lightweight"
    text: "One binary of a few megabytes, almost no memory at rest. Logs, alerts and webhooks (Discord, ntfy or JSON) when something needs your attention."
---

Vixion runs as a single Docker container, on a Linux PC, a NAS or a server, on x86‑64 or arm64. It needs a Twitch account's token. Search for a channel, add it, and it is recorded every time it goes live, right away if it already is. The install guide is in the repository.

The server is written in Rust. The player reads recordings with **Mediabunny**: video is decoded by **WebCodecs** and drawn on a canvas, with the browser's `<video>` element as a fallback when WebCodecs is missing.

The interface is in English and French, on phones, tablets, desktops and TVs.

Vixion is not affiliated with Twitch. Record only what you're allowed to keep.
