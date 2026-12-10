import type { Lang } from "./site";

export type Project = {
  name: string;
  image: string;
  demo: string;
  code: string;
  stack: string[];
  summary: Record<Lang, string>;
};

const gh = "https://github.com/JorgeDaSilva72/";

export const projects: Project[] = [
  {
    name: "Afrique Avenir Immobilier",
    image: "/projects/afrique-avenir.webp",
    demo: "https://afriqueavenirimmobilier.com",
    code: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    summary: {
      fr: "Plateforme d'annonces immobilières en Côte d'Ivoire et au Bénin : recherche, achat, location et publication d'annonces.",
      en: "Property listing platform for Côte d'Ivoire and Benin: search, buy, rent and publish listings.",
    },
  },
  {
    name: "Afrique Avenir",
    image: "/projects/afrique-avenir-vitrine.webp",
    demo: "https://afrique-avenir.com/fr",
    code: "",
    stack: ["Next.js"],
    summary: {
      fr: "Site vitrine d'Afrique Avenir : présentation des services, de l'équipe et prise de contact.",
      en: "Afrique Avenir company website: services, team and contact.",
    },
  },
  {
    name: "OroSira",
    image: "/projects/orosira.webp",
    demo: "https://www.orosira.com",
    code: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    summary: {
      fr: "Plateformes numériques pour l'Afrique de l'Ouest : immobilier, emploi et bâtiment, en français et en anglais.",
      en: "Digital platforms for West Africa: real estate, jobs and construction, in French and English.",
    },
  },
  {
    name: "OroSira Immo",
    image: "/projects/orosira-immo.webp",
    demo: "https://immo.orosira.com",
    code: "",
    stack: ["Next.js"],
    summary: {
      fr: "Annonces immobilières au Sénégal, relues avant publication : achat, location et location saisonnière.",
      en: "Property listings in Senegal, reviewed before publication: buy, rent and short stays.",
    },
  },
  {
    name: "OroSira Emploi",
    image: "/projects/orosira-emploi.webp",
    demo: "https://emploi.orosira.com",
    code: "",
    stack: ["Next.js"],
    summary: {
      fr: "Recrutement dans le bâtiment en Afrique francophone : offres d'emploi et profils d'artisans.",
      en: "Construction recruitment in French-speaking Africa: job offers and tradespeople profiles.",
    },
  },
  {
    name: "OroSira Bati",
    image: "/projects/orosira-bati.webp",
    demo: "https://bati.orosira.com",
    code: "",
    stack: ["Next.js"],
    summary: {
      fr: "Mise en relation entre porteurs de travaux et artisans : dépôt de projet et devis.",
      en: "Marketplace connecting clients with building tradespeople: post a project and get quotes.",
    },
  },
  {
    name: "Starter SaaS",
    image: "/projects/starter-saas.webp",
    demo: "https://starter.orosira.com",
    code: "",
    stack: ["Next.js", "PostgreSQL", "PawaPay"],
    summary: {
      fr: "Socle prêt à l'emploi pour lancer un SaaS, avec comptes, administration et paiement par mobile money.",
      en: "Ready-made foundation for launching a SaaS, with accounts, admin and mobile money payments.",
    },
  },
  {
    name: "Resto Studio",
    image: "/projects/resto-studio.webp",
    demo: "https://resto-studio-vitrine.vercel.app",
    code: "",
    stack: ["Next.js", "Payload", "PostgreSQL"],
    summary: {
      fr: "Mon offre de sites pour restaurants : carte et ardoise du jour que le restaurateur met à jour lui-même.",
      en: "My website offer for restaurants: a menu and daily specials the owner updates themselves.",
    },
  },
  {
    name: "Chez Margot",
    image: "/projects/chez-margot.webp",
    demo: "https://chez-margot.vercel.app",
    code: "",
    stack: ["Next.js"],
    summary: {
      fr: "Démonstration : page vitrine d'un bistrot fictif, avec réservation.",
      en: "Demo: landing page for a fictional bistro, with booking.",
    },
  },
  {
    name: "TikTik",
    image: "/projects/tiktik.webp",
    demo: "https://tiktik-nextjs-sanity-tailwind.vercel.app/",
    code: gh + "tiktik-nextjs-sanity-tailwind",
    stack: ["Next.js", "TypeScript", "Sanity"],
    summary: {
      fr: "Réseau social de partage de vidéos : connexion Google, publication, commentaires et recherche.",
      en: "Video-sharing social app: Google sign-in, uploads, comments and search.",
    },
  },
  {
    name: "Hydaya",
    image: "/projects/food-delivery.webp",
    demo: "https://hydaya.netlify.app/",
    code: gh + "food-delivery-react",
    stack: ["React", "Redux", "Firebase"],
    summary: {
      fr: "Application de commande et livraison de repas.",
      en: "Food ordering and delivery application.",
    },
  },
  {
    name: "Spotify clone",
    image: "/projects/spotify.webp",
    demo: "https://jds-spotify.netlify.app",
    code: "",
    stack: ["React", "Redux Toolkit", "Tailwind CSS"],
    summary: {
      fr: "Lecteur de musique avec recherche, paroles et classements.",
      en: "Music player with search, lyrics and charts.",
    },
  },
  {
    name: "AI Image Generator",
    image: "/projects/dalle.webp",
    demo: "https://jds-dalle.netlify.app/",
    code: gh + "Dalle-clone",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    summary: {
      fr: "Application de génération d'images par intelligence artificielle.",
      en: "AI image generation application.",
    },
  },
];
