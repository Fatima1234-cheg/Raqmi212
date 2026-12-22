import type { L, LL } from "@/i18n/locale";

export type ProjectCategory = "web" | "graphic" | "social" | "invitations" | "cards";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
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
  /* ───────────────── GRAPHIC ───────────────── */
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

  /* ───────────────── SOCIAL ───────────────── */
  {
    slug: "simo-coffee-truck",
    title: "SIMO COFFEE TRUCK",
    category: "social",
    available: true,
    cover: "/portfolio/simo-coffee-truck/CREME_Choco.png",
    gallery: [
      {
        src: "/portfolio/simo-coffee-truck/cafe_cookie.png",
        alt: {
          fr: "Visuel produit SIMO COFFEE TRUCK",
          en: "SIMO COFFEE TRUCK product visual",
          ar: "صورة منتج SIMO COFFEE TRUCK",
        },
      },
      {
        src: "/portfolio/simo-coffee-truck/Cold One sip, endless happiness!.png",
        alt: {
          fr: "Composition publicitaire SIMO COFFEE TRUCK",
          en: "SIMO COFFEE TRUCK advertising composition",
          ar: "تركيبة إشهارية SIMO COFFEE TRUCK",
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
    cover: "/portfolio/social-media-management/cover.png",
    gallery: [
      
     
    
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

  /* ───────────────── BUSINESS CARDS ───────────────── */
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
  {
    slug: "azk-expertise-cards",
    title: "Cabinet d'expertise — AzkExpertise",
    category: "cards",
    available: true,
    cover: "/portfolio/business-cards/card_exprtise.jpeg",
    gallery: [
      {
        src: "/portfolio/business-cards/card_exprtise.jpeg",
        alt: {
          fr: "Cartes de visite Cabinet d'expertise — AzkExpertise",
          en: "AzkExpertise consulting firm business cards",
          ar: "كارت visite مكتب الخبرة — AzkExpertise",
        },
      },
    ],
    tagline: {
      fr: "Cartes de visite pour un cabinet d'expertise.",
      en: "Business cards for a consulting firm.",
      ar: "كارت visite لمكتب خبرة.",
    },
    description: {
      fr: "Un concept clair et professionnel pour un cabinet d'expertise : bleu nuit, typographie nette et zone contact lisible.",
      en: "A clear, professional concept for a consulting firm: navy blue, crisp typography and a readable contact area.",
      ar: "مفهوم واضح ومهني لمكتب خبرة: أزرق ليلي، خطوط نقية ومنطقة تواصل واضحة.",
    },
    direction: {
      fr: "Une direction professionnelle et sobre : contraste fort, hiérarchie immédiate des informations.",
      en: "A professional, sober direction: strong contrast and immediate information hierarchy.",
      ar: "اتجاه مهني وبسيط: تباين قوي وترتيب واضح للمعلومات.",
    },
    deliverables: {
      fr: ["Carte recto/verso", "Mise en page print"],
      en: ["Front/back card", "Print layout"],
      ar: ["كارت وجه/ظهر", "تصميم طباعة"],
    },
    tags: {
      fr: ["Business card", "Corporate", "Print"],
      en: ["Business card", "Corporate", "Print"],
      ar: ["كارت visite", "كوربوريت", "طباعة"],
    },
  },

  /* ───────────────── 4 PROJETS WEB ───────────────── */
  {
    slug: "web-expertise",
    title: "Site Vitrine pour un Cabinet d'expertise AzkExpertise",
    category: "web",
    available: true,
    cover: "/portfolio/web-concept/web_expertise.png",
    gallery: [
      {
        src: "/portfolio/web-concept/web_expertise.png",
        alt: {
          fr: "Interface web — page d'expertise",
          en: "Web interface — expertise page",
          ar: "واجهة الموقع — صفحة الخبرة",
        },
      },
    ],
    tagline: {
      fr: "Site vitrine pour mettre en avant une expertise.",
      en: "Showcase website to highlight expertise.",
      ar: "موقع تعريفي لإبراز الخبرة.",
    },
    description: {
      fr: "Un site vitrine clair et professionnel pour présenter une expertise et rassurer les visiteurs.",
      en: "A clear, professional showcase website to present expertise and reassure visitors.",
      ar: "موقع تعريفي واضح ومهني لعرض الخبرة وطمأنة الزوار.",
    },
    direction: {
      fr: "Direction sobre et crédible : sections claires, typographie affirmée, visuels nets.",
      en: "Sober, credible direction: clear sections, assertive typography, crisp visuals.",
      ar: "اتجاه بسيط وموثوق: أقسام واضحة، خطوط قوية وصور نقية.",
    },
    deliverables: {
      fr: ["Site vitrine", "Pages services", "Design responsive"],
      en: ["Showcase website", "Service pages", "Responsive design"],
      ar: ["موقع تعريفي", "صفحات الخدمات", "تصميم متجاوب"],
    },
    tags: {
      fr: ["Web", "Vitrine", "UX/UI"],
      en: ["Web", "Showcase", "UX/UI"],
      ar: ["ويب", "تعريفي", "UX/UI"],
    },
  },
  {
    slug: "web-cover",
    title: "Fellah | فَلاَّح",
    category: "web",
    available: true,
    cover: "/portfolio/web-concept/cover.png",
    gallery: [
      {
        src: "/portfolio/web-concept/cover.png",
        alt: {
          fr: "Interface web — page d'accueil",
          en: "Web interface — home page",
          ar: "واجهة الموقع — الصفحة الرئيسية",
        },
      },
    ],
    tagline: {
      fr: "Page d'accueil moderne et impactante.",
      en: "A modern, impactful home page.",
      ar: "صفحة رئيسية عصرية ومؤثرة.",
    },
    description: {
      fr: "Une page d'accueil pensée pour capter l'attention et orienter l'utilisateur dès les premières secondes.",
      en: "A home page designed to capture attention and guide the user from the very first seconds.",
      ar: "صفحة رئيسية مصممة لجذب الانتباه وتوجيه المستخدم من أول ثواني.",
    },
    direction: {
      fr: "Direction visuelle forte : grand titre, hiérarchie nette, animations discrètes.",
      en: "Strong visual direction: large title, clear hierarchy, subtle animations.",
      ar: "اتجاه بصري قوي: عنوان كبير، ترتيب واضح وحركات خفيفة.",
    },
    deliverables: {
      fr: ["Home page", "Hero section", "Design responsive"],
      en: ["Home page", "Hero section", "Responsive design"],
      ar: ["صفحة رئيسية", "قسم Hero", "تصميم متجاوب"],
    },
    tags: {
      fr: ["Web", "Home page", "Design"],
      en: ["Web", "Home page", "Design"],
      ar: ["ويب", "صفحة رئيسية", "تصميم"],
    },
  },
  {
    slug: "web-cancer-sein",
    title: "BreastCare — Détection précoce",
    category: "web",
    available: true,
    cover: "/portfolio/web-concept/web_cancer_sein.png",
    gallery: [
      {
        src: "/portfolio/web-concept/web_cancer_sein.png",
        alt: {
          fr: "Plateforme web BreastCare — détection précoce",
          en: "BreastCare web platform — early detection",
          ar: "منصة BreastCare — الكشف المبكر",
        },
      },
    ],
    tagline: {
      fr: "Plateforme de sensibilisation et de détection précoce.",
      en: "Awareness and early detection platform.",
      ar: "منصة للتوعية والكشف المبكر.",
    },
    description: {
      fr: "Une plateforme web dédiée à la sensibilisation et à la détection précoce du cancer du sein.",
      en: "A web platform dedicated to breast cancer awareness and early detection.",
      ar: "منصة ويب مخصصة للتوعية والكشف المبكر عن سرطان الثدي.",
    },
    direction: {
      fr: "Direction douce et rassurante : palette rose, typographie lisible, parcours clair.",
      en: "Gentle, reassuring direction: pink palette, readable typography, clear journey.",
      ar: "اتجاه ناعم ومطمئن: لوحة وردية، خطوط مقروءة ومسار واضح.",
    },
    deliverables: {
      fr: ["Plateforme web", "Pages d'information", "Design accessible"],
      en: ["Web platform", "Information pages", "Accessible design"],
      ar: ["منصة ويب", "صفحات معلومات", "تصميم سهل الوصول"],
    },
    tags: {
      fr: ["Web", "Santé", "UX/UI"],
      en: ["Web", "Health", "UX/UI"],
      ar: ["ويب", "صحة", "UX/UI"],
    },
  },
  {
    slug: "web-smart-safi",
    title: "Smart Safi",
    category: "web",
    available: true,
    cover: "/portfolio/web-concept/Smart_Safi.png",
    gallery: [
      {
        src: "/portfolio/web-concept/Smart_Safi.png",
        alt: {
          fr: "Interface web Smart Safi",
          en: "Smart Safi web interface",
          ar: "واجهة Smart Safi",
        },
      },
    ],
    tagline: {
      fr: "Interface web pour un projet de ville intelligente.",
      en: "Web interface for a smart city project.",
      ar: "واجهة ويب لمشروع مدينة ذكية.",
    },
    description: {
      fr: "Une interface web moderne pensée pour un projet de ville intelligente, claire et orientée données.",
      en: "A modern web interface designed for a smart city project, clear and data-oriented.",
      ar: "واجهة ويب عصرية مصممة لمشروع مدينة ذكية، واضحة وموجهة للبيانات.",
    },
    direction: {
      fr: "Direction technologique et lisible : tableaux clairs, accents électriques, hiérarchie forte.",
      en: "Technological, readable direction: clear tables, electric accents, strong hierarchy.",
      ar: "اتجاه تقني ومقروء: جداول واضحة، لمسات كهربائية وترتيب قوي.",
    },
    deliverables: {
      fr: ["Interface web", "Dashboard", "Design responsive"],
      en: ["Web interface", "Dashboard", "Responsive design"],
      ar: ["واجهة ويب", "لوحة تحكم", "تصميم متجاوب"],
    },
    tags: {
      fr: ["Web", "Smart city", "Dashboard"],
      en: ["Web", "Smart city", "Dashboard"],
      ar: ["ويب", "مدينة ذكية", "لوحة تحكم"],
    },
  },

  /* ───────────────── 4 PROJETS INVITATIONS ───────────────── */
  {
    slug: "invitation-mariage",
    title: "Invitation Mariage Élégante",
    category: "invitations",
    available: true,
    cover: "/portfolio/invitations/invitation_mariage.jpeg",
    gallery: [
      {
        src: "/portfolio/invitations/invitation_mariage.jpeg",
        alt: {
          fr: "Invitation digitale de mariage élégante",
          en: "Elegant digital wedding invitation",
          ar: "دعوة زفاف رقمية أنيقة",
        },
      },
    ],
    tagline: {
      fr: "Invitation digitale raffinée pour un mariage.",
      en: "Refined digital invitation for a wedding.",
      ar: "دعوة رقمية راقية لحفل زفاف.",
    },
    description: {
      fr: "Une invitation digitale élégante conçue pour un mariage : typographie délicate, ornements fins et mise en page harmonieuse.",
      en: "An elegant digital invitation designed for a wedding: delicate typography, fine ornaments and harmonious layout.",
      ar: "دعوة رقمية أنيقة مصممة لحفل زفاف: خطوط رقيقة، زخارف ناعمة وتنسيق متناسق.",
    },
    direction: {
      fr: "Direction romantique et raffinée : palette douce, dorures subtiles, composition centrée.",
      en: "Romantic, refined direction: soft palette, subtle gold accents, centred composition.",
      ar: "اتجاه رومانسي وراقي: لوحة ناعمة، لمسات ذهبية خفيفة وتركيبة مركزية.",
    },
    deliverables: {
      fr: ["Invitation digitale", "Version mobile", "Fichier prêt à partager"],
      en: ["Digital invitation", "Mobile version", "Ready-to-share file"],
      ar: ["دعوة رقمية", "نسخة للهاتف", "ملف جاهز للمشاركة"],
    },
    tags: {
      fr: ["Invitation", "Mariage", "Digital"],
      en: ["Invitation", "Wedding", "Digital"],
      ar: ["دعوة", "زفاف", "رقمي"],
    },
  },
  {
    slug: "invitation-anniversaire",
    title: "Invitation Anniversaire Moderne",
    category: "invitations",
    available: true,
    cover: "/portfolio/invitations/invitation_anniversaire.jpeg",
    gallery: [
      {
        src: "/portfolio/invitations/invitation_anniversaire.jpeg",
        alt: {
          fr: "Invitation digitale d'anniversaire moderne",
          en: "Modern digital birthday invitation",
          ar: "دعوة عيد ميلاد رقمية عصرية",
        },
      },
    ],
    tagline: {
      fr: "Invitation digitale moderne pour un anniversaire.",
      en: "Modern digital invitation for a birthday.",
      ar: "دعوة رقمية عصرية لعيد ميلاد.",
    },
    description: {
      fr: "Une invitation digitale colorée et moderne pour un anniversaire, pensée pour être partagée facilement sur mobile.",
      en: "A colourful, modern digital invitation for a birthday, designed to be shared easily on mobile.",
      ar: "دعوة رقمية ملونة وعصرية لعيد ميلاد، مصممة للمشاركة بسهولة على الهاتف.",
    },
    direction: {
      fr: "Direction joyeuse et contemporaine : couleurs vives, formes arrondies, typographie ludique.",
      en: "Joyful, contemporary direction: bright colours, rounded shapes, playful typography.",
      ar: "اتجاه مرح وعصري: ألوان زاهية، أشكال دائرية وخطوط مرحة.",
    },
    deliverables: {
      fr: ["Invitation digitale", "Format story", "Fichier prêt à partager"],
      en: ["Digital invitation", "Story format", "Ready-to-share file"],
      ar: ["دعوة رقمية", "صيغة ستوري", "ملف جاهز للمشاركة"],
    },
    tags: {
      fr: ["Invitation", "Anniversaire", "Digital"],
      en: ["Invitation", "Birthday", "Digital"],
      ar: ["دعوة", "عيد ميلاد", "رقمي"],
    },
  },
  {
    slug: "invitation-pro",
    title: "Invitation à la cérémonie de remise des diplômes",
    category: "invitations",
    available: true,
    cover: "/portfolio/invitations/Invitation à la cérémonie de remise des diplômes.png",
    gallery: [
      {
        src: "/portfolio/invitations/Invitation à la cérémonie de remise des diplômes.png",
        alt: {
          fr: "Invitation à la cérémonie de remise des diplômes",
          en: "Graduation ceremony invitation",
          ar: "دعوة لحفل توزيع الشهادات",
        },
      },
    ],
    tagline: {
      fr: "Invitation digitale sobre pour une cérémonie officielle.",
      en: "Sober digital invitation for an official ceremony.",
      ar: "دعوة رقمية بسيطة لحفل رسمي.",
    },
    description: {
      fr: "Une invitation digitale professionnelle pour la cérémonie de remise des diplômes.",
      en: "A professional digital invitation for a graduation ceremony.",
      ar: "دعوة رقمية مهنية لحفل توزيع الشهادات.",
    },
    direction: {
      fr: "Direction corporate et efficace : grille claire, typographie nette, accents discrets.",
      en: "Corporate, effective direction: clear grid, crisp typography, subtle accents.",
      ar: "اتجاه مهني وفعال: شبكة واضحة، خطوط نقية ولمسات خفيفة.",
    },
    deliverables: {
      fr: ["Invitation digitale", "Version print", "Design responsive"],
      en: ["Digital invitation", "Print version", "Responsive design"],
      ar: ["دعوة رقمية", "نسخة للطباعة", "تصميم متجاوب"],
    },
    tags: {
      fr: ["Invitation", "Corporate", "Événement"],
      en: ["Invitation", "Corporate", "Event"],
      ar: ["دعوة", "كوربوريت", "مناسبة"],
    },
  },
  {
    slug: "invitation-digital",
    title: "Invitation Digitale pour l’ouverture d’AYA Coffeeshop",
    category: "invitations",
    available: true,
    cover: "/portfolio/invitations/Invitation chic pour l’ouverture d’AYA Coffeeshop.png",
    gallery: [
      {
        src: "/portfolio/invitations/Invitation chic pour l’ouverture d’AYA Coffeeshop.png",
        alt: {
          fr: "Invitation chic pour l’ouverture d’AYA Coffeeshop",
          en: "Chic invitation for AYA Coffeeshop opening",
          ar: "دعوة أنيقة لافتتاح AYA Coffeeshop",
        },
      },
    ],
    tagline: {
      fr: "Invitation digitale animée pour l’ouverture d’AYA Coffeeshop.",
      en: "Animated digital invitation for AYA Coffeeshop opening.",
      ar: "دعوة رقمية متحركة لافتتاح AYA Coffeeshop.",
    },
    description: {
      fr: "Une invitation digitale animée avec transitions douces et interactions, pensée pour un partage web ou WhatsApp.",
      en: "An animated digital invitation with smooth transitions and interactions, built for web or WhatsApp sharing.",
      ar: "دعوة رقمية متحركة بانتقالات ناعمة وتفاعلات، مصممة للمشاركة عبر الويب أو واتساب.",
    },
    direction: {
      fr: "Direction moderne et fluide : animations légères, typographie élégante, palette cohérente.",
      en: "Modern, fluid direction: light animations, elegant typography, coherent palette.",
      ar: "اتجاه عصري وسلس: حركات خفيفة، خطوط أنيقة ولوحة متناسقة.",
    },
    deliverables: {
      fr: ["Invitation animée", "Version web", "Format WhatsApp"],
      en: ["Animated invitation", "Web version", "WhatsApp format"],
      ar: ["دعوة متحركة", "نسخة ويب", "صيغة واتساب"],
    },
    tags: {
      fr: ["Invitation", "Animation", "Digital"],
      en: ["Invitation", "Animation", "Digital"],
      ar: ["دعوة", "تحريك", "رقمي"],
    },
  },
];

export const publishedProjects = projects.filter((project) => project.available);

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