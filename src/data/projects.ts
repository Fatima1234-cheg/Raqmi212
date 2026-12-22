import { img, type ImageSize } from "@/lib/images";

/**
 * DEMO PORTFOLIO ENTRIES
 * ----------------------
 * These entries are clearly identifiable placeholders built around the visual
 * directions provided by the agency. No real client, result or testimonial is
 * invented here: the copy only describes the design scope.
 *
 * To publish real work: duplicate an entry, replace `title`, `description`,
 * `caseStudy` and point `image` to a local file, e.g. "/work/my-project/cover.jpg".
 */

export const workCategories = [
  { slug: "all", label: "All Projects" },
  { slug: "web", label: "Web Development" },
  { slug: "branding", label: "Branding & Graphic Design" },
  { slug: "social", label: "Social Media" },
  { slug: "invitations", label: "Invitations" },
  { slug: "cards", label: "Business Cards" },
] as const;

export type WorkCategory =
  | "web"
  | "branding"
  | "social"
  | "invitations"
  | "cards";

export type Project = {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  tags: string[];
  image: string;
  imageSize: ImageSize;
  gallery: { src: string; alt: string; size: ImageSize }[];
  caseStudy: {
    context: string;
    direction: string;
    scope: string[];
  };
  /** Marks entries that still use placeholder visuals. */
  isPlaceholder: boolean;
};

export const projects: Project[] = [
  {
    id: "aya-coffeeshop-identity",
    title: "AYA Coffeeshop",
    category: "branding",
    categoryLabel: "Branding & Graphic Design",
    tagline: "Identity system for a coffee house",
    description:
      "A warm, botanical identity direction built around a cup mark, a deep green palette and a gold accent line.",
    tags: ["Logo", "Identity", "Print"],
    image: img(
      "Elegant coffee shop brand identity presentation, deep green and cream business cards with gold foil cup logo, kraft paper texture, coffee beans, soft daylight, premium branding mockup photography",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    gallery: [
      {
        src: img(
          "Coffee shop brand guidelines sheet, cup logo variants on deep green background, gold typography specimen, minimal layout",
          "landscape_4_3"
        ),
        alt: "AYA Coffeeshop — logo study placeholder",
        size: "landscape_4_3",
      },
    ],
    caseStudy: {
      context:
        "A coffee house needed a visual language that could live on signage, packaging, print and social media without losing its character.",
      direction:
        "We worked a botanical, warm direction: a cup mark with a leaf, a deep green primary, cream surfaces and a thin gold line as the signature detail.",
      scope: ["Logo & symbol", "Colour system", "Typography", "Print collateral"],
    },
    isPlaceholder: true,
  },
  {
    id: "simo-coffee-campaign",
    title: "SIMO COFFEE",
    category: "social",
    categoryLabel: "Social Media",
    tagline: "Product campaign visuals",
    description:
      "High-energy beverage visuals composed for social feeds: splash dynamics, warm tones and a clear product hero.",
    tags: ["Art direction", "Social", "Visual"],
    image: img(
      "Cinematic iced coffee splash advertising visual, chocolate cream drink with flying coffee beans and chocolate pieces, warm bronze studio background, dramatic rim light, luxury beverage product photography",
      "portrait_16_9"
    ),
    imageSize: "portrait_16_9",
    gallery: [
      {
        src: img(
          "Beverage social media post layout, iced coffee hero image with minimal typography overlay on dark warm background, editorial advertising design",
          "square"
        ),
        alt: "SIMO COFFEE — campaign layout placeholder",
        size: "square",
      },
    ],
    caseStudy: {
      context:
        "The product needed scroll-stopping visuals for a social-first audience that reacts to texture, motion and colour.",
      direction:
        "A cinematic direction: frozen splash moments, saturated caramel tones and one clear product hero per composition.",
      scope: ["Art direction", "Key visuals", "Feed layouts", "Post formats"],
    },
    isPlaceholder: true,
  },
  {
    id: "social-content-system",
    title: "Social Content System",
    category: "social",
    categoryLabel: "Social Media",
    tagline: "Grid, rhythm and content pillars",
    description:
      "A structured content system: defined pillars, a repeatable grid and templates that keep a feed consistent month after month.",
    tags: ["Strategy", "Templates", "Content"],
    image: img(
      "Bright lavender studio scene, 3d glossy social media icons flowing from a purple bucket, floating strategy cards and content pillars, laptop, playful premium digital marketing visual",
      "landscape_16_9"
    ),
    imageSize: "landscape_16_9",
    gallery: [
      {
        src: img(
          "Social media feed grid mockup on smartphone screens, cohesive purple and white content layout, clean minimal presentation on light background",
          "square"
        ),
        alt: "Social content system — feed grid placeholder",
        size: "square",
      },
    ],
    caseStudy: {
      context:
        "Publishing regularly only works when the visual rules are simple enough to repeat every week.",
      direction:
        "We defined content pillars, a grid rhythm and a template kit so every post stays on-brand without redesigning from scratch.",
      scope: ["Content pillars", "Grid system", "Template kit", "Calendar"],
    },
    isPlaceholder: true,
  },
  {
    id: "grand-opening-invitation",
    title: "Grand Opening Invitation",
    category: "invitations",
    categoryLabel: "Invitations",
    tagline: "Arched event invitation",
    description:
      "An engraved-look invitation with script typography, an arched frame and structured event details.",
    tags: ["Invitation", "Typography", "Event"],
    image: img(
      "Arched grand opening invitation card on marble table with green coffee cup, white flowers, gold frame details, script headline, warm cinematic light, premium stationery photography",
      "portrait_4_3"
    ),
    imageSize: "portrait_4_3",
    gallery: [
      {
        src: img(
          "Set of elegant event invitation cards, wedding and opening designs, cream paper with green and gold typography, flat lay on linen, natural light",
          "landscape_4_3"
        ),
        alt: "Invitation suite — placeholder",
        size: "landscape_4_3",
      },
    ],
    caseStudy: {
      context:
        "An opening event needed an invitation that felt considered and matched the brand's warm identity.",
      direction:
        "An arched composition, script display type for the headline and a strict, readable block for the practical details.",
      scope: ["Invitation layout", "Typography", "Detail icons", "Print & digital"],
    },
    isPlaceholder: true,
  },
  {
    id: "business-card-suite",
    title: "Business Card Suite",
    category: "cards",
    categoryLabel: "Business Cards",
    tagline: "Two-sided card & QR panel",
    description:
      "A two-sided card design: brand mark and mood on one side, contact details and a QR panel on the other.",
    tags: ["Business card", "Print", "Stationery"],
    image: img(
      "Luxury business card mockup, deep green and cream two sided cards with gold foil coffee logo, QR code panel, held over warm neutral surface, macro print photography",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    gallery: [
      {
        src: img(
          "Stack of premium printed business cards with edge detail, gold foil accents on dark green stock, studio macro photography, soft shadows",
          "landscape_4_3"
        ),
        alt: "Business card suite — placeholder",
        size: "landscape_4_3",
      },
    ],
    caseStudy: {
      context:
        "The card has to carry the whole identity in a pocket-sized format and stay readable at arm's length.",
      direction:
        "Clear hierarchy, generous margins, a tactile colour contrast between the two sides and a scannable QR panel.",
      scope: ["Card design", "Print files", "Finish guidance", "QR panel"],
    },
    isPlaceholder: true,
  },
  {
    id: "corporate-website-concept",
    title: "Corporate Website Concept",
    category: "web",
    categoryLabel: "Web Development",
    tagline: "Responsive marketing website",
    description:
      "A responsive website concept: structured sections, strong typography and a clean conversion path.",
    tags: ["Website", "Responsive", "UI"],
    image: img(
      "Modern dark navy website interface displayed on laptop and smartphone, blue and cyan accent lighting, minimal corporate web design mockup on a dark desk",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    gallery: [
      {
        src: img(
          "Website design system presentation, dark UI components, buttons and typography scale arranged on a navy grid, clean web design board",
          "landscape_4_3"
        ),
        alt: "Corporate website concept — placeholder",
        size: "landscape_4_3",
      },
    ],
    caseStudy: {
      context:
        "A service company needed a website that explains its offer quickly on mobile and still feels premium on desktop.",
      direction:
        "A section-based structure with generous spacing, one clear action per screen and a typography scale built for scanning.",
      scope: ["UX structure", "UI design", "Responsive build", "SEO basics"],
    },
    isPlaceholder: true,
  },
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}
