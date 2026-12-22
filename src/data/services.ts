import {
  CreditCard,
  Globe,
  Mail,
  Palette,
  Share2,
  type LucideIcon,
} from "lucide-react";
import type { L, LL } from "@/i18n/locale";
import type { ProjectCategory } from "@/data/projects";

export type ServiceSlug =
  | "web-development"
  | "graphic-design"
  | "social-media"
  | "digital-invitations"
  | "business-cards";

/** Maps each service to the portfolio category that holds its projects. */
export const serviceCategory: Record<ServiceSlug, ProjectCategory> = {
  "web-development": "web",
  "graphic-design": "graphic",
  "social-media": "social",
  "digital-invitations": "invitations",
  "business-cards": "cards",
};

export type Service = {
  slug: ServiceSlug;
  number: string;
  icon: LucideIcon;
  /** Brand accent used for the service identity (badge, glow, hover). */
  accent: string;
  title: L;
  short: L;
  description: L;
  offerings: LL;
};

export const services: Service[] = [
  {
    slug: "web-development",
    number: "01",
    icon: Globe,
    accent: "#38E1FF",
    title: {
      fr: "Développement Web",
      en: "Web Development",
      ar: "تطوير المواقع",
    },
    short: {
      fr: "Des sites modernes, responsives et professionnels pour les entreprises et les marques.",
      en: "Modern, responsive and professional websites for businesses and brands.",
      ar: "مواقع عصرية، متجاوبة واحترافية للشركات والماركات.",
    },
    description: {
      fr: "Nous concevons et développons des sites rapides et responsives qui représentent correctement une marque en ligne : structure claire, typographie soignée et mise en page adaptée à chaque écran.",
      en: "We design and build fast, responsive websites that represent a brand properly online: clear structure, careful typography and a layout that adapts to every screen.",
      ar: "كنصممو وكنطورو مواقع سريعة ومتجاوبة كتمثل الماركة بشكل صحيح أونلاين: بنية واضحة، خطوط مدروسة وتصميم كيتأقلم مع كل شاشة.",
    },
    offerings: {
      fr: [
        "Sites vitrines",
        "Landing pages",
        "Sites e-commerce",
        "Design responsive",
      ],
      en: [
        "Showcase websites",
        "Landing pages",
        "E-commerce websites",
        "Responsive design",
      ],
      ar: [
        "مواقع تعريفية",
        "صفحات هبوط",
        "متاجر إلكترونية",
        "تصميم متجاوب",
      ],
    },
  },
  {
    slug: "graphic-design",
    number: "02",
    icon: Palette,
    accent: "#5FE0FF",
    title: {
      fr: "Design Graphique",
      en: "Graphic Design",
      ar: "التصميم الغرافيكي",
    },
    short: {
      fr: "Supports visuels, identités et documents imprimés pensés pour votre marque.",
      en: "Visual assets, identities and printed documents designed for your brand.",
      ar: "دعائم بصرية، هويات ووثائق مطبوعة مصممة للماركة ديالك.",
    },
    description: {
      fr: "Nous produisons les supports qui font vivre une marque au quotidien : affiches, flyers, brochures, menus et visuels promotionnels, avec une direction graphique cohérente.",
      en: "We produce the assets that keep a brand alive day to day: posters, flyers, brochures, menus and promotional visuals, with one coherent graphic direction.",
      ar: "كننتجو الدعائم اللي كتخلي الماركة حية كل نهار: ملصقات، flyers، brochures، منيوهات وصور ترويجية، باتجاه غرافيكي متناسق.",
    },
    offerings: {
      fr: [
        "Affiches publicitaires",
        "Flyers et brochures",
        "Menus de restaurant",
        "Visuels promotionnels",
        "Développement d'identité existante",
      ],
      en: [
        "Advertising posters",
        "Flyers and brochures",
        "Restaurant menus",
        "Promotional visuals",
        "Developing an existing identity",
      ],
      ar: [
        "ملصقات إعلانية",
        "flyers و brochures",
        "منيوهات المطاعم",
        "صور ترويجية",
        "تطوير الهوية الموجودة",
      ],
    },
  },
  {
    slug: "social-media",
    number: "03",
    icon: Share2,
    accent: "#A8C7D5",
    title: {
      fr: "Réseaux Sociaux",
      en: "Social Media",
      ar: "الشبكات الاجتماعية",
    },
    short: {
      fr: "Du contenu cohérent et attractif pour faire grandir votre présence digitale.",
      en: "Consistent, attractive content that grows your digital presence.",
      ar: "محتوى متناسق وجذاب باش يكبّر الحضور الرقمي ديالك.",
    },
    description: {
      fr: "Nous planifions et produisons le contenu qui garde une marque active : une grille visuelle définie, un rythme de publication et un ton qui correspond à l'identité.",
      en: "We plan and produce the content that keeps a brand active: a defined visual grid, a publishing rhythm and a tone that matches the identity.",
      ar: "كنخططو وكننتجو المحتوى اللي كيخلي الماركة نشيطة: شبكة بصرية محددة، إيقاع نشر ونبرة كتمشي مع الهوية.",
    },
    offerings: {
      fr: [
        "Design de contenu",
        "Posts et stories Instagram",
        "Carrousels",
        "Planification et gestion de contenu",
      ],
      en: [
        "Social media content design",
        "Instagram posts and stories",
        "Carousels",
        "Content planning and management",
      ],
      ar: [
        "تصميم المحتوى",
        "منشورات وستوري إنستغرام",
        "Carousels",
        "التخطيط وإدارة المحتوى",
      ],
    },
  },
  {
    slug: "digital-invitations",
    number: "04",
    icon: Mail,
    accent: "#397D98",
    title: {
      fr: "Invitations Digitales",
      en: "Digital Invitations",
      ar: "الدعوات الرقمية",
    },
    short: {
      fr: "Des invitations élégantes et personnalisées pour vos occasions spéciales.",
      en: "Elegant, personalized invitations for your special occasions.",
      ar: "دعوات أنيقة ومخصصة للمناسبات الخاصة ديالك.",
    },
    description: {
      fr: "Nous créons des invitations avec du caractère : mariages, anniversaires et événements professionnels, en typographie, mise en page et finitions soignées.",
      en: "We create invitations with character: weddings, birthdays and professional events, with considered typography, layout and finishing.",
      ar: "كنصممو دعوات فيها شخصية: عراس، عيد الميلاد ومناسبات مهنية، بخطوط وتصميم ولمسات مدروسة.",
    },
    offerings: {
      fr: [
        "Invitations de mariage",
        "Invitations d'anniversaire",
        "Événements professionnels",
        "Invitations digitales personnalisées",
      ],
      en: [
        "Wedding invitations",
        "Birthday invitations",
        "Professional events",
        "Personalized digital invitations",
      ],
      ar: [
        "دعوات العراس",
        "دعوات عيد الميلاد",
        "مناسبات مهنية",
        "دعوات رقمية مخصصة",
      ],
    },
  },
  {
    slug: "business-cards",
    number: "05",
    icon: CreditCard,
    accent: "#174B68",
    title: {
      fr: "Cartes de Visite",
      en: "Business Cards",
      ar: "كارت visite",
    },
    short: {
      fr: "Des cartes de visite professionnelles qui reflètent l'identité de votre marque.",
      en: "Professional business cards that reflect your brand identity.",
      ar: "كارت visite احترافية كتعكس هوية الماركة ديالك.",
    },
    description: {
      fr: "La carte de visite est souvent le premier contact physique avec une marque. Nous concevons des cartes lisibles, hiérarchisées et prêtes à imprimer.",
      en: "A business card is often the first physical contact with a brand. We design cards that are readable, well hierarchized and print-ready.",
      ar: "كارت visite غالبا أول تواصل مادي مع الماركة. كنصممو كروت واضحة، منظمة وواجدة للطباعة.",
    },
    offerings: {
      fr: [
        "Design de carte professionnelle",
        "Cartes de visite digitales",
        "Cartes avec QR code",
      ],
      en: [
        "Professional card design",
        "Digital business cards",
        "QR code business cards",
      ],
      ar: [
        "تصميم كارت احترافي",
        "كارت visite رقمية",
        "كارت مع QR code",
      ],
    },
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
