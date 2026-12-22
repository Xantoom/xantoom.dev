import type { Locale } from "./config";

const fr = {
  "site.description":
    "Blog et applications de Xantoom, développeur web : des articles sur les sujets qui me passionnent et les apps que je développe.",
  skip: "Aller au contenu",
  "nav.home": "Accueil",
  "nav.blog": "Blog",
  "nav.projects": "Apps",
  "nav.about": "À propos",
  "nav.main": "Navigation principale",
  "nav.menu": "Menu",
  "nav.github": "GitHub",
  "nav.rss": "Flux RSS",
  "lang.label": "Langue",
  "theme.label": "Thème",
  "theme.system": "Système",
  "theme.light": "Clair",
  "theme.dark": "Sombre",

  // **…** marks the words shown in bold.
  "home.hello":
    "Je suis **Xantoom**, développeur web. Je crée des **applications** et j'écris sur des **sujets qui me passionnent**, comme l'**optimisation**.",
  "home.latest": "Derniers articles",
  "home.allPosts": "Tous les articles",
  "home.allApps": "Toutes les apps",

  "blog.title": "Blog",
  "blog.description": "Guides, réglages de jeux, optimisation et explications.",
  "blog.filterAll": "Tout",
  "blog.filters": "Filtrer par catégorie",
  "blog.search": "Rechercher…",
  "blog.searchLabel": "Rechercher dans les articles",
  "blog.clear": "Effacer la recherche",
  "blog.count.one": "article",
  "blog.count.other": "articles",
  "blog.empty": "Aucun article ne correspond.",
  "blog.reset": "Réinitialiser les filtres",
  "blog.none": "Aucun article publié pour l'instant.",
  "blog.follow": "Flux RSS",
  "post.back": "Blog",
  "post.toc": "Sommaire",
  "post.minRead": "min",
  "post.readingTime": "Temps de lecture",
  "post.updated": "Mis à jour le",
  "post.published": "Publié le",
  "post.prev": "Précédent",
  "post.next": "Suivant",
  "post.related": "App liée",
  "post.tags": "Mots-clés",
  "post.backToTop": "Haut de page",
  "post.headingLink": "Copier le lien vers cette section",
  "post.linkCopied": "Lien copié",
  "code.copy": "Copier le code",
  "code.copied": "Copié",
  "figure.zoom": "Agrandir l'image",
  "figure.close": "Fermer",

  "projects.title": "Apps",
  "projects.description": "Les applications que je développe.",
  "project.visit": "Ouvrir",
  "project.download": "Télécharger",
  "project.install": "Installer",
  "project.source": "Code source",
  "project.release": "Dernière version",
  "project.license": "Licence",
  "project.platforms": "Plateformes",
  "project.stack": "Fait avec",
  "project.statusLabel": "Statut",
  "project.status.stable": "Disponible",
  "project.status.rc": "Version candidate",
  "project.status.beta": "Bêta",
  "project.status.wip": "En développement",
  "project.features": "Fonctionnalités",
  "project.articles": "Articles liés",
  "project.all": "Apps",

  "video.play": "Lire la vidéo",
  "video.youtubeNotice": "Au clic, la vidéo est chargée depuis youtube-nocookie.com (Google).",
  "video.watchOnYouTube": "Voir sur YouTube",

  "callout.note": "Note",
  "callout.tip": "Astuce",
  "callout.warning": "Attention",

  "settings.setting": "Réglage",
  "settings.value": "Valeur",
  "settings.why": "Pourquoi",

  "cap.title": "Calculateur de plafond FPS (G-SYNC / VRR)",
  "cap.refresh": "Fréquence de l'écran",
  "cap.custom": "Autre (Hz)",
  "cap.driver": "Plafond NVIDIA App",
  "cap.reflex": "Plafond auto Reflex",
  "cap.frameTime": "Durée d'une image",
  "cap.zoneSafe": "Zone G-SYNC",
  "cap.zoneMargin": "Marge",
  "cap.zoneCeiling": "Plafond dépassé",
  "cap.unitFps": "FPS",
  "cap.unitHz": "Hz",
  "cap.unitMs": "ms",

  "sync.title": "Chaîne de rendu selon les réglages",
  "sync.tablist": "Comparer les modes de synchronisation",
  "sync.tab.optimal": "G-SYNC + V-Sync + Plafond",
  "sync.tab.vsync": "V-Sync seul (sans plafond)",
  "sync.tab.novsync": "G-SYNC sans V-Sync",
  "sync.stage.cpu": "CPU",
  "sync.stage.queue": "File d'images",
  "sync.stage.gpu": "GPU",
  "sync.stage.display": "Écran",
  "sync.latency": "Latence",
  "sync.tearing": "Déchirement",
  "sync.optimal.queue": "0–1 image",
  "sync.optimal.display": "VRR synchronisé",
  "sync.optimal.latency": "Minimale",
  "sync.optimal.tearing": "Aucun",
  "sync.optimal.note":
    "Le plafond maintient les images sous la fréquence maximale de l'écran. G-SYNC reste actif en permanence et V-Sync ne déclenche jamais sa file d'attente.",
  "sync.vsync.queue": "2–3 images bloquées",
  "sync.vsync.display": "Plafond Hz atteint",
  "sync.vsync.latency": "Élevée (+20 à 50 ms)",
  "sync.vsync.tearing": "Aucun",
  "sync.vsync.note":
    "Sans plafond, le GPU dépasse la fréquence de l'écran. G-SYNC se désactive et V-Sync empile les images en attente, ce qui alourdit la réponse souris.",
  "sync.novsync.queue": "0–1 image",
  "sync.novsync.display": "Désynchronisé",
  "sync.novsync.latency": "Minimale",
  "sync.novsync.tearing": "Bas de l'écran",
  "sync.novsync.note":
    "Même sous la limite de FPS, une variation soudaine de temps d'image peut tomber pendant le balayage de la dalle et créer une déchirure en bas de l'image.",

  "footer.nav": "Pied de page",
  "footer.legal": "Mentions légales",
  "footer.privacy": "Confidentialité",
  "footer.source": "Code source du site",

  "404.title": "Page introuvable",
  "404.text": "Cette page n'existe pas ou a été déplacée.",
  "404.home": "Accueil",
} as const;

export type UIKey = keyof typeof fr;

const en: Record<UIKey, string> = {
  "site.description":
    "Blog and apps by Xantoom, web developer: posts on the subjects I care about and the apps I build.",
  skip: "Skip to content",
  "nav.home": "Home",
  "nav.blog": "Blog",
  "nav.projects": "Apps",
  "nav.about": "About",
  "nav.main": "Main navigation",
  "nav.menu": "Menu",
  "nav.github": "GitHub",
  "nav.rss": "RSS feed",
  "lang.label": "Language",
  "theme.label": "Theme",
  "theme.system": "System",
  "theme.light": "Light",
  "theme.dark": "Dark",

  "home.hello":
    "I'm **Xantoom**, a web developer. I build **apps** and write about **subjects I care about**, like **optimization**.",
  "home.latest": "Latest posts",
  "home.allPosts": "All posts",
  "home.allApps": "All apps",

  "blog.title": "Blog",
  "blog.description": "Guides, game settings, optimization and explainers.",
  "blog.filterAll": "All",
  "blog.filters": "Filter by category",
  "blog.search": "Search…",
  "blog.searchLabel": "Search posts",
  "blog.clear": "Clear the search",
  "blog.count.one": "post",
  "blog.count.other": "posts",
  "blog.empty": "No post matches.",
  "blog.reset": "Reset filters",
  "blog.none": "No posts published yet.",
  "blog.follow": "RSS feed",
  "post.back": "Blog",
  "post.toc": "Contents",
  "post.minRead": "min",
  "post.readingTime": "Reading time",
  "post.updated": "Updated",
  "post.published": "Published",
  "post.prev": "Previous",
  "post.next": "Next",
  "post.related": "Related app",
  "post.tags": "Tags",
  "post.backToTop": "Back to top",
  "post.headingLink": "Copy link to this section",
  "post.linkCopied": "Link copied",
  "code.copy": "Copy code",
  "code.copied": "Copied",
  "figure.zoom": "Zoom image",
  "figure.close": "Close",

  "projects.title": "Apps",
  "projects.description": "The apps I build.",
  "project.visit": "Open",
  "project.download": "Download",
  "project.install": "Install",
  "project.source": "Source code",
  "project.release": "Latest version",
  "project.license": "License",
  "project.platforms": "Platforms",
  "project.stack": "Built with",
  "project.statusLabel": "Status",
  "project.status.stable": "Available",
  "project.status.rc": "Release candidate",
  "project.status.beta": "Beta",
  "project.status.wip": "In development",
  "project.features": "Features",
  "project.articles": "Related posts",
  "project.all": "Apps",

  "video.play": "Play video",
  "video.youtubeNotice": "On click, the video loads from youtube-nocookie.com (Google).",
  "video.watchOnYouTube": "Watch on YouTube",

  "callout.note": "Note",
  "callout.tip": "Tip",
  "callout.warning": "Warning",

  "settings.setting": "Setting",
  "settings.value": "Value",
  "settings.why": "Why",

  "cap.title": "FPS cap calculator (G-SYNC / VRR)",
  "cap.refresh": "Monitor refresh rate",
  "cap.custom": "Custom (Hz)",
  "cap.driver": "NVIDIA App cap",
  "cap.reflex": "Reflex auto-cap",
  "cap.frameTime": "Frame time",
  "cap.zoneSafe": "G-SYNC range",
  "cap.zoneMargin": "Margin",
  "cap.zoneCeiling": "Past ceiling",
  "cap.unitFps": "FPS",
  "cap.unitHz": "Hz",
  "cap.unitMs": "ms",

  "sync.title": "Render pipeline by sync mode",
  "sync.tablist": "Compare sync modes",
  "sync.tab.optimal": "G-SYNC + V-Sync + Cap",
  "sync.tab.vsync": "V-Sync alone (uncapped)",
  "sync.tab.novsync": "G-SYNC without V-Sync",
  "sync.stage.cpu": "CPU",
  "sync.stage.queue": "Frame queue",
  "sync.stage.gpu": "GPU",
  "sync.stage.display": "Display",
  "sync.latency": "Latency",
  "sync.tearing": "Tearing",
  "sync.optimal.queue": "0–1 frame",
  "sync.optimal.display": "Synced VRR",
  "sync.optimal.latency": "Minimal",
  "sync.optimal.tearing": "None",
  "sync.optimal.note":
    "The cap keeps frame rate below the display's maximum refresh rate. G-SYNC stays active continuously and V-Sync never builds a back-pressure queue.",
  "sync.vsync.queue": "2–3 frames backed up",
  "sync.vsync.display": "Hz ceiling hit",
  "sync.vsync.latency": "High (+20 to 50 ms)",
  "sync.vsync.tearing": "None",
  "sync.vsync.note":
    "Without a cap, the GPU hits the refresh ceiling. G-SYNC disengages and traditional V-Sync queues completed frames, adding noticeable mouse lag.",
  "sync.novsync.queue": "0–1 frame",
  "sync.novsync.display": "Unsynced scanout",
  "sync.novsync.latency": "Minimal",
  "sync.novsync.tearing": "Bottom edge",
  "sync.novsync.note":
    "Even below the cap, sudden frame-time variance can outrun the panel's scanout cycle and produce a visible tear near the bottom of the screen.",

  "footer.nav": "Footer",
  "footer.legal": "Legal notice",
  "footer.privacy": "Privacy",
  "footer.source": "Site source code",

  "404.title": "Page not found",
  "404.text": "This page doesn't exist or has moved.",
  "404.home": "Home",
};

const dictionaries: Record<Locale, Record<UIKey, string>> = { fr, en };

export function useTranslations(locale: Locale) {
  return (key: UIKey): string => dictionaries[locale][key];
}

const CATEGORIES = {
  guide: { fr: "Guide", en: "Guide" },
  settings: { fr: "Réglages", en: "Settings" },
  optimization: { fr: "Optimisation", en: "Optimization" },
  explainer: { fr: "Comment ça marche", en: "How it works" },
  hardware: { fr: "Matériel", en: "Hardware" },
  dev: { fr: "Dev", en: "Dev" },
  news: { fr: "Annonce", en: "Announcement" },
} as const satisfies Record<string, Record<Locale, string>>;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as [Category, ...Category[]];

export function categoryLabel(category: Category, locale: Locale): string {
  return CATEGORIES[category][locale];
}

export function formatDate(date: Date, locale: Locale, style: "long" | "short" = "long"): string {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Join a label and value using locale-appropriate colon spacing. */
export function labelValue(label: string, value: string, locale: Locale): string {
  return locale === "fr" ? `${label} : ${value}` : `${label}: ${value}`;
}
