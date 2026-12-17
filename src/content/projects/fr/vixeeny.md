---
name: Vixeeny
tagline: Captures d'écran et enregistrement vidéo pour Windows.
description: Application native de capture d'écran et d'enregistrement vidéo pour Windows 10 et 11, écrite en Rust.
status: stable
order: 3
logo: vixeeny
colors: ["#7287fd", "#b7bdf8"]
repo: https://github.com/Xantoom/Vixeeny
license: GPL-3.0 ou ultérieure
platforms: [windows]
stack: [Rust, Direct2D, FFmpeg]
features:
  - title: "Capture"
    text: "Capture une zone, une fenêtre, un écran, tous les écrans ou une page entière en la faisant défiler."
  - title: "Formats d'image"
    text: "Enregistre en PNG, JPEG, WebP, AVIF ou JPEG XL, en gardant le HDR ou en le convertissant en SDR."
  - title: "Éditeur"
    text: "Ajoute flèches, formes, texte, surlignage et étapes numérotées, floute ou pixellise."
  - title: "Reconnaissance de texte"
    text: "Copie le texte d'une zone dans le presse-papiers, sans passer par l'éditeur."
  - title: "Vidéo"
    text: "Enregistre en H.264, HEVC, VP9 ou AV1, encodé par NVIDIA NVENC, AMD AMF, Intel QuickSync ou le processeur."
  - title: "Audio"
    text: "Met le son du jeu, le micro et les programmes choisis sur des pistes séparées."
  - title: "Replay"
    text: "Garde les dernières minutes en mémoire, les enregistre d'un raccourci et permet de les découper avant."
  - title: "Jeux"
    text: "Range les captures dans un dossier par jeu. Fonctionne aussi dans les jeux lancés en administrateur, avec l'installation pour tous les comptes."
  - title: "Mises à jour"
    text: "Se met à jour en arrière-plan, vérifie la signature et revient à la version précédente si la nouvelle échoue."
---

Vixeeny reste dans la zone de notification et attend un raccourci : rien ne s'affiche avant. Le programme résident est séparé du reste : au repos, il ne prend pas de processeur et environ 55 Mo de mémoire. L'application elle-même ne démarre que pour une action et se ferme ensuite.

L'interface est native, dessinée avec **Direct2D**. La vidéo est encodée avec **FFmpeg**, et la reconnaissance de texte est celle de Windows, sur l'ordinateur. Les seules connexions réseau sont les mises à jour, depuis GitHub, et l'envoi d'un rapport de problème quand il est demandé ([confidentialité](/confidentialite/#vixeeny)).

L'installeur et le `.zip` portable sont sur la page des versions GitHub, pour Windows 10 et 11 en 64 bits. L'installeur propose deux choix : pour tous les comptes du PC (par défaut, nécessaire pour les jeux lancés en administrateur) ou pour un seul compte.

Ils ne sont pas signés avec un certificat payant. SmartScreen peut afficher un avertissement au premier lancement : « Informations complémentaires », puis « Exécuter quand même ». Smart App Control, activé d'office sur certains Windows 11 neufs, peut bloquer l'installeur sans proposer de choix : les limites connues, celle-ci comprise, sont décrites dans le dépôt.

L'interface est en français et en anglais.
