import type { L, LL } from "@/i18n/locale";

export type ProjectCategory = "web" | "graphic" | "social" | "invitations" | "cards";

export type Project = {
  slug: string;
  /** Brand / project name — a proper noun, identical in every language. */
  title: string;
  category: ProjectCategory;
  /**
   * Only projects with real visuals are published. Set `available: true`
   * once the images exist in `public/portfolio/<slug>/`.
   */
  available: boolean;
  cover: string;
  gallery: { src: string; alt: L }[];
  tagline: L;
  description: L;
  direction: L;
  deliverables: LL;
  tags: LL;
};

/**
 * ─────────────────────────────────────────────────────────────
 * CENTRALIZED PROJECT DATA
 * ─────────────────────────────────────────────────────────────
 * Add a new project by appending an object below — no component change
 * is required. Drop its images in `public/portfolio/<slug>/` and switch
 * `available` to `true`.
 *
 * Every published entry is a *concept project*: nothing here claims a paid
 * client, a testimonial or a business result.
 */
export const projects: Project[] = [
  {
    slug: "nun-coffee",
    title: "NŪN Coffee",
    category: "graphic",
    available: true,
    cover: "/portfolio/nun-coffee/cover.jpg",
    gallery: [
      {
        src: "/portfolio/nun-coffee/01.jpg",
        alt: {
          fr: "Affiche publicitaire NŪN Coffee",
          en: "NŪN Coffee advertising poster",
          ar: "ملصق إعلاني NŪN Coffee",
        },
      },
      {
        src: "/portfolio/nun-coffee/02.jpg",
        alt: {
          fr: "Menu du coffee shop NŪN Coffee",
          en: "NŪN Coffee shop menu",
          ar: "منيو قهوة NŪN Coffee",
        },
      },
      {
        src: "/portfolio/nun-coffee/03.jpg",
        alt: {
          fr: "Support de communication NŪN Coffee",
          en: "NŪN Coffee communication material",
          ar: "دعامة تواصل NŪN Coffee",
        },
      },
    ],
    tagline: {
      fr: "Concept d'identité pour un coffee shop premium marocain.",
      en: "Identity concept for a premium Moroccan coffee shop.",
      ar: "مفهوم هوية لقهوة مغربية premium.",
    },
    description: {
      fr: "Un projet conceptuel pour un coffee shop marocain haut de gamme : affiches publicitaires, menus et supports de communication, réunis autour d'une même direction graphique.",
      en: "A concept project for an upscale Moroccan coffee shop: advertising posters, menus and communication materials, tied together by one graphic direction.",
      ar: "مشروع تصوري لقهوة مغربية راقية: ملصقات إعلانية، منيوهات ودعائم تواصل، مجموعين فاتجاه غرافيكي واحد.",
    },
    direction: {
      fr: "Une direction chaleureuse et contemporaine : typographie affirmée, matières naturelles et une palette terreuse rehaussée d'un accent clair pour garder de la fraîcheur.",
      en: "A warm, contemporary direction: assertive typography, natural textures and an earthy palette lifted by a light accent to stay fresh.",
      ar: "اتجاه دافي وعصري: خطوط قوية، مواد طبيعية ولوحة ترابية مع لمسة فاتحة باش تبقى منعشة.",
    },
    deliverables: {
      fr: ["Affiches publicitaires", "Menus", "Supports de communication"],
      en: ["Advertising posters", "Menus", "Communication materials"],
      ar: ["ملصقات إعلانية", "منيوهات", "دعائم تواصل"],
    },
    tags: {
      fr: ["Design graphique", "Print", "Direction artistique"],
      en: ["Graphic Design", "Print", "Art direction"],
      ar: ["تصميم غرافيك", "طباعة", "اتجاه فني"],
    },
  },
  {
    slug: "simo-coffee-truck",
    title: "SIMO COFFEE TRUCK",
    category: "social",
    available: true,
    cover: "/portfolio/simo-coffee-truck/cover.jpg",
    gallery: [
      {
        src: "/portfolio/simo-coffee-truck/01.jpg",
        alt: {
          fr: "Visuel produit SIMO COFFEE TRUCK",
          en: "SIMO COFFEE TRUCK product visual",
          ar: "صورة منتج SIMO COFFEE TRUCK",
        },
      },
      {
        src: "/portfolio/simo-coffee-truck/02.jpg",
        alt: {
          fr: "Composition publicitaire SIMO COFFEE TRUCK",
          en: "SIMO COFFEE TRUCK advertising composition",
          ar: "تركيبة إشهارية SIMO COFFEE TRUCK",
        },
      },
      {
        src: "/portfolio/simo-coffee-truck/03.jpg",
        alt: {
          fr: "Format promotionnel SIMO COFFEE TRUCK",
          en: "SIMO COFFEE TRUCK promotional format",
          ar: "صيغة ترويجية SIMO COFFEE TRUCK",
        },
      },
    ],
    tagline: {
      fr: "Concepts publicitaires pour un produit café.",
      en: "Advertising concepts for a coffee product.",
      ar: "مفاهيم إشهارية لمنتج قهوة.",
    },
    description: {
      fr: "Des concepts publicitaires créatifs avec des compositions produit dynamiques et des visuels promotionnels pensés pour les réseaux sociaux.",
      en: "Creative advertising concepts with dynamic product compositions and promotional visuals built for social media.",
      ar: "مفاهيم إشهارية إبداعية بتركيبات منتج ديناميكية وصور ترويجية مصممة للشبكات الاجتماعية.",
    },
    direction: {
      fr: "Une direction cinématographique : composition en apesanteur, textures gourmandes et lumière sculptée pour rendre le produit irrésistible et arrêter le scroll.",
      en: "A cinematic direction: floating composition, appetising textures and sculpted lighting to make the product irresistible and stop the scroll.",
      ar: "اتجاه سينمائي: تركيبة طايرة، textures شهية وإضاءة منحوتة باش المنتج يجذب ويوقف السكرول.",
    },
    deliverables: {
      fr: ["Visuels produit", "Posts réseaux sociaux", "Formats promotionnels"],
      en: ["Product visuals", "Social media posts", "Promotional formats"],
      ar: ["صور المنتج", "منشورات الشبكات", "صيغ ترويجية"],
    },
    tags: {
      fr: ["Réseaux sociaux", "Direction artistique", "Retouche"],
      en: ["Social Media", "Art direction", "Retouching"],
      ar: ["شبكات اجتماعية", "اتجاه فني", "تعديل الصور"],
    },
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "social",
    available: true,
    cover: "/portfolio/social-media-management/cover.jpg",
    gallery: [
      {
        src: "/portfolio/social-media-management/01.jpg",
        alt: {
          fr: "Visuel de campagne réseaux sociaux",
          en: "Social media campaign visual",
          ar: "صورة حملة للشبكات الاجتماعية",
        },
      },
      {
        src: "/portfolio/social-media-management/02.jpg",
        alt: {
          fr: "Grille de contenu Instagram",
          en: "Instagram content grid",
          ar: "شبكة محتوى إنستغرام",
        },
      },
      {
        src: "/portfolio/social-media-management/03.jpg",
        alt: {
          fr: "Format post et story",
          en: "Post and story format",
          ar: "صيغة منشور وستوري",
        },
      },
    ],
    tagline: {
      fr: "Visuels de campagne pour une offre de contenu digital.",
      en: "Campaign visuals for a digital content offer.",
      ar: "صور حملة لعرض محتوى رقمي.",
    },
    description: {
      fr: "Des visuels de campagne qui mettent en scène les services de contenu et de gestion de réseaux sociaux : grid, piliers de contenu et formats récurrents.",
      en: "Campaign visuals staging content and social media management services: grid, content pillars and recurring formats.",
      ar: "صور حملة كتعرض خدمات المحتوى وإدارة الشبكات: grid، محاور المحتوى وصيغ متكررة.",
    },
    direction: {
      fr: "Une direction colorée et ludique qui rend tangibles les notions d'audience, de contenu et de croissance, sans tomber dans l'illustration générique.",
      en: "A colourful, playful direction that makes audience, content and growth tangible, without falling into generic illustration.",
      ar: "اتجاه ملون ومرح كيخلي مفاهيم الجمهور، المحتوى والنمو ملموسة، بلا ما نطيحو فرسم عام.",
    },
    deliverables: {
      fr: ["Visuels de campagne", "Grille de contenu", "Formats posts et stories"],
      en: ["Campaign visuals", "Content grid", "Post and story formats"],
      ar: ["صور الحملة", "شبكة المحتوى", "صيغ منشورات وستوري"],
    },
    tags: {
      fr: ["Réseaux sociaux", "Contenu", "Campagne"],
      en: ["Social Media", "Content", "Campaign"],
      ar: ["شبكات اجتماعية", "محتوى", "حملة"],
    },
  },
  {
    slug: "invitations-concept",
    title: "Digital Invitations",
    category: "invitations",
    available: false,
    cover: "/portfolio/invitations-concept/cover.jpg",
    gallery: [],
    tagline: {
      fr: "Invitations digitales élégantes (bientôt).",
      en: "Elegant digital invitations (coming soon).",
      ar: "دعوات رقمية أنيقة (قريبا).",
    },
    description: {
      fr: "Catégorie en préparation : mariages, anniversaires et événements professionnels.",
      en: "Category in preparation: weddings, birthdays and professional events.",
      ar: "فئة فالتحضير: عراس، عيد الميلاد ومناسبات مهنية.",
    },
    direction: {
      fr: "Une direction à définir avec les visuels réels.",
      en: "Direction to be defined with the real visuals.",
      ar: "الاتجاه غادي يتحدد مع الصور الحقيقية.",
    },
    deliverables: { fr: [], en: [], ar: [] },
    tags: { fr: [], en: [], ar: [] },
  },
  {
    slug: "business-cards-concept",
    title: "Business Cards",
    category: "cards",
    available: false,
    cover: "/portfolio/business-cards-concept/cover.jpg",
    gallery: [],
    tagline: {
      fr: "Cartes de visite professionnelles (bientôt).",
      en: "Professional business cards (coming soon).",
      ar: "كارت visite احترافية (قريبا).",
    },
    description: {
      fr: "Catégorie en préparation : cartes imprimées, digitales et avec QR code.",
      en: "Category in preparation: printed, digital and QR code cards.",
      ar: "فئة فالتحضير: كارت مطبوعة، رقمية ومع QR code.",
    },
    direction: {
      fr: "Une direction à définir avec les visuels réels.",
      en: "Direction to be defined with the real visuals.",
      ar: "الاتجاه غادي يتحدد مع الصور الحقيقية.",
    },
    deliverables: { fr: [], en: [], ar: [] },
    tags: { fr: [], en: [], ar: [] },
  },
  {
    slug: "web-concept",
    title: "Web Development",
    category: "web",
    available: false,
    cover: "/portfolio/web-concept/cover.jpg",
    gallery: [],
    tagline: {
      fr: "Sites web et landing pages (bientôt).",
      en: "Websites and landing pages (coming soon).",
      ar: "مواقع وصفحات هبوط (قريبا).",
    },
    description: {
      fr: "Catégorie en préparation : sites vitrines, landing pages et e-commerce.",
      en: "Category in preparation: showcase websites, landing pages and e-commerce.",
      ar: "فئة فالتحضير: مواقع تعريفية، صفحات هبوط ومتاجر.",
    },
    direction: {
      fr: "Une direction à définir avec les visuels réels.",
      en: "Direction to be defined with the real visuals.",
      ar: "الاتجاه غادي يتحدد مع الصور الحقيقية.",
    },
    deliverables: { fr: [], en: [], ar: [] },
    tags: { fr: [], en: [], ar: [] },
  },
];

/** Projects that can be shown publicly (real visuals available). */
export const publishedProjects = projects.filter((project) => project.available);

export type ProjectFilter = "all" | ProjectCategory;

export const projectFilters: ProjectFilter[] = [
  "all",
  "web",
  "graphic",
  "social",
  "invitations",
  "cards",
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
