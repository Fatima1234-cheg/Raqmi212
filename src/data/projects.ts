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

export const projects: Project[] = [
  {
    slug: "nun-coffee",
    title: "NŪN Coffee",
    category: "graphic",
    available: true,
    cover: "/portfolio/nun-coffee/nuncoffeacceuil.jpeg",
    gallery: [
      {
        src: "/portfolio/nun-coffee/nun_coffee.jpeg",
        alt: {
          fr: "Affiche publicitaire NŪN Coffee",
          en: "NŪN Coffee advertising poster",
          ar: "ملصق إعلاني NŪN Coffee",
        },
      },
      {
        src: "/portfolio/nun-coffee/nun_coffe_social.jpeg",
        alt: {
          fr: "Menu du coffee shop NŪN Coffee",
          en: "NŪN Coffee shop menu",
          ar: "منيو قهوة NŪN Coffee",
        },
      },
      {
        src: "/portfolio/nun-coffee/nun_coffe_menu.jpeg",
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

  /* ───────────────── BUSINESS CARDS — 3 EXEMPLES ───────────────── */
  {
    slug: "lumea-beauty-salon",
    title: "Luméa Beauty Salon",
    category: "cards",
    available: true,
    cover: "/portfolio/business-cards/card_beauty.jpeg",
    gallery: [
      {
        src: "/portfolio/business-cards/card_beauty.jpeg",
        alt: {
          fr: "Cartes de visite Luméa Beauty Salon — recto et verso",
          en: "Luméa Beauty Salon business cards — front and back",
          ar: "كارت visite لوميا بيوتي سالون — الوجه والظهر",
        },
      },
    ],
    tagline: {
      fr: "Cartes de visite élégantes pour un salon de beauté.",
      en: "Elegant business cards for a beauty salon.",
      ar: "كارت visite أنيقة لصالون تجميل.",
    },
    description: {
      fr: "Un concept de cartes de visite pour un salon de beauté à Casablanca : identité féminine, palette prune et or, QR code et liste des services.",
      en: "A business card concept for a Casablanca beauty salon: feminine identity, plum and gold palette, QR code and service list.",
      ar: "مفهوم كارت visite لصالون تجميل فكازا: هوية أنثوية، لوحة برقوق وذهبي، QR code ولائحة الخدمات.",
    },
    direction: {
      fr: "Une direction raffinée et chaleureuse : courbes dorées, typographie script et visuel du salon intégré au verso.",
      en: "A refined, warm direction: golden curves, script typography and the salon visual integrated on the back.",
      ar: "اتجاه راقي ودافي: منحنيات ذهبية، خط script وصورة الصالون فالظهر.",
    },
    deliverables: {
      fr: ["Carte recto/verso", "QR code", "Déclinaison print"],
      en: ["Front/back card", "QR code", "Print declination"],
      ar: ["كارت وجه/ظهر", "QR code", "تطبيق طباعة"],
    },
    tags: {
      fr: ["Business card", "Beauté", "Print"],
      en: ["Business card", "Beauty", "Print"],
      ar: ["كارت visite", "تجميل", "طباعة"],
    },
  },
  {
    slug: "dar-al-bacha-traiteur",
    title: "Dâr Al Bâcha Traiteur",
    category: "cards",
    available: true,
    cover: "/portfolio/business-cards/card_food.jpeg",
    gallery: [
      {
        src: "/portfolio/business-cards/card_food.jpeg",
        alt: {
          fr: "Cartes de visite Dâr Al Bâcha Traiteur Marocain",
          en: "Dâr Al Bâcha Moroccan caterer business cards",
          ar: "كارت visite دار الباشا للتموين المغربي",
        },
      },
    ],
    tagline: {
      fr: "Cartes de visite pour un traiteur marocain traditionnel.",
      en: "Business cards for a traditional Moroccan caterer.",
      ar: "كارت visite لتموين مغربي تقليدي.",
    },
    description: {
      fr: "Un concept inspiré de l'artisanat marocain : arche traditionnelle, motifs zellige et photos de plats pour un traiteur événementiel à Rabat.",
      en: "A concept inspired by Moroccan craftsmanship: traditional arch, zellige patterns and dish photos for an event caterer in Rabat.",
      ar: "مفهوم مستوحى من الصناعة التقليدية: قوس تقليدي، نقوش زليج وصور أطباق لتموين المناسبات بالرباط.",
    },
    direction: {
      fr: "Une direction patrimoniale et appétissante : bordeaux profond, dorures et mise en avant des saveurs.",
      en: "A heritage-inspired, appetising direction: deep burgundy, gold accents and a focus on flavours.",
      ar: "اتجاه تراثي وشهي: عنابي غامق، ذهبي وإبراز النكهات.",
    },
    deliverables: {
      fr: ["Carte recto/verso", "Motifs zellige", "Mise en page print"],
      en: ["Front/back card", "Zellige patterns", "Print layout"],
      ar: ["كارت وجه/ظهر", "نقوش زليج", "تصميم طباعة"],
    },
    tags: {
      fr: ["Business card", "Traiteur", "Traditionnel"],
      en: ["Business card", "Catering", "Traditional"],
      ar: ["كارت visite", "تموين", "تقليدي"],
    },
  },
  {
    slug: "electricite-generale-yassine",
    title: "Électricité Générale — Yassine El Amrani",
    category: "cards",
    available: true,
    cover: "/portfolio/business-cards/card_electrique.jpeg",
    gallery: [
      {
        src: "/portfolio/business-cards/card_electrique.jpeg",
        alt: {
          fr: "Cartes de visite Électricité Générale — Yassine El Amrani",
          en: "Électricité Générale — Yassine El Amrani business cards",
          ar: "كارت visite الكهرباء العامة — ياسين العمراني",
        },
      },
    ],
    tagline: {
      fr: "Cartes de visite pour un électricien professionnel.",
      en: "Business cards for a professional electrician.",
      ar: "كارت visite لكهربائي محترف.",
    },
    description: {
      fr: "Un concept clair et technique pour un électricien à Casablanca : bleu nuit, jaune sécurité, pictos de services et zone contact lisible.",
      en: "A clear, technical concept for an electrician in Casablanca: navy blue, safety yellow, service icons and a readable contact area.",
      ar: "مفهوم واضح وتقني لكهربائي فكازا: أزرق ليلي، أصفر أمان، أيقونات الخدمات ومنطقة تواصل واضحة.",
    },
    direction: {
      fr: "Une direction professionnelle et énergique : éclair graphique, contraste fort et hiérarchie immédiate des services.",
      en: "A professional, energetic direction: graphic lightning bolt, strong contrast and immediate service hierarchy.",
      ar: "اتجاه مهني وحيوي: صاعقة غرافيكية، تباين قوي وترتيب واضح للخدمات.",
    },
    deliverables: {
      fr: ["Carte recto/verso", "Pictos services", "Mise en page print"],
      en: ["Front/back card", "Service icons", "Print layout"],
      ar: ["كارت وجه/ظهر", "أيقونات الخدمات", "تصميم طباعة"],
    },
    tags: {
      fr: ["Business card", "Électricité", "Corporate"],
      en: ["Business card", "Electricity", "Corporate"],
      ar: ["كارت visite", "كهرباء", "كوربوريت"],
    },
  },

  /* ───────────────── AUTRES CATÉGORIES (À VENIR) ───────────────── */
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

/** Published projects belonging to one portfolio category (used by services). */
export function getPublishedByCategory(category: ProjectCategory) {
  return publishedProjects.filter((project) => project.category === category);
}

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