---
name: Vixely
tagline: Edit video, images, GIFs, audio and subtitles in your browser. Nothing is uploaded.
description: A video, image, GIF, audio and subtitle editor that runs fully locally in the browser. No uploads, no account, works offline.
status: stable
order: 1
logo: vixely
colors: ["#2f6bff", "#9b4dff"]
url: https://vixely.app/
repo: https://github.com/Xantoom/Vixely
license: AGPL-3.0
platforms: [web]
stack:
  [
    React 19,
    TypeScript,
    Tailwind CSS,
    Vite,
    TanStack Router,
    Zustand,
    Mediabunny,
    WebCodecs,
    WebGL2,
    Rust,
    WebAssembly,
  ]
features:
  - title: "Video"
    text: "Trim, crop, resize, change speed and colour, add layers, audio tracks and subtitles."
  - title: "Image"
    text: "Crop, resize, adjust colour, add layers and convert formats."
  - title: "GIF"
    text: "Trim, crop, edit frame by frame, shrink the file, export as APNG or animated WebP."
  - title: "Audio"
    text: "Trim, set the volume, even out loudness and reduce noise."
  - title: "Subtitles"
    text: "Edit lines, timing and styles, translate side by side, mux the subtitles into the video with their fonts."
  - title: "Export presets"
    text: "Export for Discord, WhatsApp, TikTok, Instagram, YouTube, X, Bluesky, Twitch and more, under their size limits."
  - title: "On your device"
    text: "Files never leave the device. The site works offline once loaded and installs as an app."
---

Vixely is free, with no account and no ads: open the site, drop a file, edit it. Everything happens in the browser, which needs to be a recent one.

Files are read and written with **Mediabunny**, decoded and encoded by hardware-accelerated **WebCodecs**, and shown with **WebGL2**. GIFs, images, audio and subtitles are processed by Rust modules compiled to WebAssembly. No FFmpeg and no server: the app is a static site.

## Formats

| Type      | Opens                                                |
| --------- | ---------------------------------------------------- |
| Video     | MP4, M4V, MKV, WebM, MOV, ProRes                     |
| Image     | JPEG, PNG, WebP, AVIF, JPEG XL, HEIC, BMP, TIFF, ICO |
| GIF       | GIF, APNG, animated WebP                             |
| Audio     | MP3, WAV, FLAC, Ogg, Opus, M4A, AAC, MKA             |
| Subtitles | SRT, VTT, ASS, SSA, SUP                              |

AVI, FLV, WMV, MPEG and OGV do not open: neither Mediabunny nor WebCodecs can read them.
