export const langs = ["fr", "en"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (value: string): value is Lang => (langs as readonly string[]).includes(value);

export const email = "jorge.dasilva1@outlook.fr";
export const github = "https://github.com/JorgeDaSilva72";

export const skills = [
  "Next.js", "React", "TypeScript", "JavaScript", "Node.js", "Redux",
  "Tailwind CSS", "Sass", "Material UI", "HTML", "CSS", "Sanity", "Figma",
];

// Textes provisoires : à relire et adapter avant la mise en ligne.
const fr = {
  meta: {
    title: "Jorge, développeur web freelance",
    description: "Sites vitrines, applications web et boutiques en ligne avec React et Next.js.",
  },
  nav: { services: "Services", work: "Réalisations", about: "À propos", contact: "Contact" },
  hero: {
    kicker: "Développeur full-stack freelance",
    title: "Votre site ou application web, de l'idée à la mise en ligne.",
    text: "Je conçois des sites rapides et des applications sur mesure avec React et Next.js, pour les entreprises et les indépendants.",
    cta: "Parlons de votre projet",
    secondary: "Voir mes réalisations",
  },
  services: {
    title: "Ce que je peux faire pour vous",
    items: [
      { title: "Site vitrine", text: "Un site clair, adapté au mobile et bien référencé, pour présenter votre activité et recevoir des demandes." },
      { title: "Application web", text: "Un outil sur mesure : comptes utilisateurs, espace d'administration, base de données." },
      { title: "Boutique en ligne", text: "Catalogue, panier et paiement en ligne, avec des produits que vous mettez à jour." },
    ],
  },
  work: { title: "Réalisations", note: "Une sélection de projets en ligne.", demo: "Voir le site", code: "Code" },
  about: {
    title: "À propos",
    text: "Je m'appelle Jorge. Ingénieur diplômé de l'ENSEA (Cergy-Pontoise), après deux ans de classes préparatoires scientifiques, je développe l'interface comme le serveur, ce qui vous donne un seul interlocuteur du premier échange à la mise en ligne.",
    skills: "Compétences",
  },
  contact: {
    title: "Parlons de votre projet",
    text: "Décrivez votre besoin en quelques lignes, je vous répondrai par e-mail.",
    name: "Nom",
    email: "E-mail",
    message: "Votre message",
    send: "Envoyer",
    sending: "Envoi…",
    success: "Merci, votre message a bien été envoyé.",
    error: "L'envoi a échoué. Écrivez-moi directement à",
  },
  footer: "Tous droits réservés",
};

const en: typeof fr = {
  meta: {
    title: "Jorge, freelance web developer",
    description: "Business websites, web applications and online shops built with React and Next.js.",
  },
  nav: { services: "Services", work: "Work", about: "About", contact: "Contact" },
  hero: {
    kicker: "Freelance full-stack developer",
    title: "Your website or web app, from idea to launch.",
    text: "I build fast websites and custom applications with React and Next.js, for companies and independent professionals.",
    cta: "Tell me about your project",
    secondary: "See my work",
  },
  services: {
    title: "How I can help",
    items: [
      { title: "Business website", text: "A clear, mobile-friendly and search-ready site that presents your activity and brings in enquiries." },
      { title: "Web application", text: "A custom tool: user accounts, admin area, database." },
      { title: "Online shop", text: "Catalogue, cart and online payment, with products you can update yourself." },
    ],
  },
  work: { title: "Work", note: "A selection of live projects.", demo: "Visit site", code: "Code" },
  about: {
    title: "About",
    text: "I'm Jorge. I hold an engineering degree from ENSEA (Cergy-Pontoise), earned after two years of intensive science preparatory classes. I build both the interface and the server side, so you deal with one person from the first call to launch.",
    skills: "Skills",
  },
  contact: {
    title: "Tell me about your project",
    text: "Describe what you need in a few lines and I will reply by email.",
    name: "Name",
    email: "Email",
    message: "Your message",
    send: "Send",
    sending: "Sending…",
    success: "Thank you, your message has been sent.",
    error: "Sending failed. Email me directly at",
  },
  footer: "All rights reserved",
};

export const dictionary: Record<Lang, typeof fr> = { fr, en };
