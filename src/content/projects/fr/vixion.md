---
name: Vixion
tagline: Enregistreur de lives Twitch auto-hébergé, chat compris.
description: Application auto-hébergée qui enregistre chaque live des chaînes Twitch choisies, avec le chat, et les rejoue dans le navigateur.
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
  - title: "Enregistrement automatique"
    text: "Enregistre chaque live des chaînes suivies dès qu'il commence, en qualité source. Le HEVC et l'AV1 sont gardés tels que Twitch les envoie, ou seulement le H.264 au choix."
  - title: "Chat"
    text: "Enregistre le chat et le rejoue en même temps que la vidéo, avec les badges et les emotes Twitch, 7TV, BetterTTV et FrankerFaceZ. Un clic sur l'heure d'un message ramène la vidéo à ce moment."
  - title: "Publicités"
    text: "Avec un compte Turbo ou abonné, Twitch n'envoie aucune pub. Sinon, Vixion change de lecteur au début de la pub : une courte coupure remplace la publicité."
  - title: "Lecteur"
    text: "Montre la vidéo et le chat côte à côte, reprend là où la lecture s'était arrêtée, égalise le son avec un compresseur et enregistre l'image affichée en PNG."
  - title: "Téléchargements"
    text: "Télécharge la vidéo, le chat en JSON ou le chat en sous-titres ASS."
  - title: "Espace disque"
    text: "Supprime les enregistrements après 14 jours par défaut, sauf ceux qu'on garde, et les plus anciens d'abord quand la place manque. Les statistiques montrent ce que prend chaque streamer."
  - title: "Plusieurs personnes"
    text: "Administrateurs, utilisateurs et rôles personnalisés, avec des permissions par rôle et par personne."
  - title: "Léger"
    text: "Un seul binaire de quelques Mo, presque rien en mémoire au repos. Journaux, alertes et webhooks (Discord, ntfy ou JSON) quand quelque chose demande de l'attention."
---

Vixion tourne dans un seul conteneur Docker, sur un PC Linux, un NAS ou un serveur, en x86‑64 comme en arm64. Il lui faut le jeton d'un compte Twitch. On cherche une chaîne, on l'ajoute, et elle est enregistrée à chacun de ses lives, tout de suite si elle est déjà en direct. Le guide d'installation est dans le dépôt.

Le serveur est écrit en Rust. Le lecteur lit les enregistrements avec **Mediabunny** : la vidéo est décodée par **WebCodecs** et dessinée dans un canvas, avec la balise `<video>` du navigateur en secours quand WebCodecs manque.

L'interface est en français et en anglais, sur téléphone, tablette, ordinateur et TV.

Vixion n'est pas affilié à Twitch. À chacun de n'enregistrer que ce qu'il a le droit de garder.
