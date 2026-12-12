---
name: Vixely
tagline: Vidéos, images, GIF, audio et sous-titres, édités dans le navigateur. Rien n'est envoyé.
description: Éditeur de vidéos, d'images, de GIF, d'audio et de sous-titres entièrement local, dans le navigateur. Aucun envoi de fichier, aucun compte, utilisable hors ligne.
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
  - title: "Vidéo"
    text: "Découpe, recadre, redimensionne, change la vitesse et les couleurs, ajoute des calques, des pistes audio et des sous-titres."
  - title: "Image"
    text: "Recadre, redimensionne, retouche les couleurs, ajoute des calques et change de format."
  - title: "GIF"
    text: "Découpe, recadre, retouche image par image, allège le fichier, exporte en APNG ou en WebP animé."
  - title: "Audio"
    text: "Découpe, règle le volume, égalise le niveau sonore et réduit le bruit."
  - title: "Sous-titres"
    text: "Édite les lignes, le minutage et les styles, traduit côte à côte, intègre les sous-titres à la vidéo avec leurs polices."
  - title: "Préréglages d'export"
    text: "Exporte pour Discord, WhatsApp, TikTok, Instagram, YouTube, X, Bluesky, Twitch et d'autres, sous leur limite de poids."
  - title: "Sur l'appareil"
    text: "Les fichiers ne quittent jamais l'appareil. Le site marche hors ligne une fois chargé et s'installe comme une application."
---

Vixely est gratuit, sans compte et sans publicité : on ouvre le site, on dépose un fichier, on l'édite. Tout se passe dans le navigateur, qui doit être récent.

Les fichiers sont lus et écrits avec **Mediabunny**, décodés et encodés par **WebCodecs**, accéléré par le matériel, et affichés avec **WebGL2**. Les GIF, les images, l'audio et les sous-titres sont traités par des modules Rust compilés en WebAssembly. Ni FFmpeg ni serveur : l'application est un site statique.

## Formats

| Type        | Ouverture                                            |
| ----------- | ---------------------------------------------------- |
| Vidéo       | MP4, M4V, MKV, WebM, MOV, ProRes                     |
| Image       | JPEG, PNG, WebP, AVIF, JPEG XL, HEIC, BMP, TIFF, ICO |
| GIF         | GIF, APNG, WebP animé                                |
| Audio       | MP3, WAV, FLAC, Ogg, Opus, M4A, AAC, MKA             |
| Sous-titres | SRT, VTT, ASS, SSA, SUP                              |

AVI, FLV, WMV, MPEG et OGV ne s'ouvrent pas : ni Mediabunny ni WebCodecs ne savent les lire.
