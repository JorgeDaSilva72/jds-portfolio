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
    name: "Krist Store",
    image: "/projects/amazona.webp",
    demo: "https://krist-store.vercel.app/",
    code: gh + "amazona-sanity-nextjs",
    stack: ["Next.js", "Sanity", "Material UI"],
    summary: {
      fr: "Boutique en ligne complète : catalogue, parcours d'achat et gestion des produits.",
      en: "Complete online shop: catalogue, purchase flow and product management.",
    },
  },
  {
    name: "JDS E-commerce",
    image: "/projects/ecommerce-stripe.webp",
    demo: "https://jds-ecommerce.vercel.app/",
    code: gh + "ecommerce_sanity_stripe_nextjs",
    stack: ["Next.js", "Sanity", "Stripe"],
    summary: {
      fr: "Site marchand avec paiement Stripe et produits modifiables en ligne.",
      en: "Store with Stripe checkout and products that can be edited online.",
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
