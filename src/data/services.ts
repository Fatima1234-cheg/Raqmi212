import { img, type ImageSize } from "@/lib/images";

export type Service = {
  number: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  image: string;
  imageSize: ImageSize;
  /** Accent colour used for the service identity (badge, glow, hover state). */
  accent: string;
};

export const services: Service[] = [
  {
    number: "01",
    slug: "web-development",
    title: "Web Development",
    short: "Modern, responsive and professional websites for businesses and brands.",
    description:
      "We design and build fast, responsive websites that represent brands properly online: clear structure, careful typography and a layout that adapts to every screen. Every build is engineered for performance, accessibility and easy content updates.",
    deliverables: [
      "Website design & UI",
      "Responsive front-end build",
      "Performance & SEO setup",
      "Analytics-ready structure",
    ],
    image: img(
      "Cinematic product shot of a modern responsive website displayed on a laptop, desktop monitor and smartphone on a dark navy desk, deep blue and cyan rim lighting, minimal premium tech studio, editorial photography, high detail",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    accent: "#397D98",
  },
  {
    number: "02",
    slug: "graphic-design-branding",
    title: "Graphic Design & Branding",
    short: "Creative visual identities, logos, branded content and graphic design.",
    description:
      "We create visual identities that hold together everywhere: a logo system, a colour palette, typography rules and brand assets. The result is a coherent language that makes a brand recognizable at first glance.",
    deliverables: [
      "Logo & mark design",
      "Colour palette & typography",
      "Brand guidelines",
      "Stationery & print assets",
    ],
    image: img(
      "Flat lay brand identity presentation board on a dark surface, logo sheets, colour palette swatches in blue and cyan tones, typography specimen, business stationery mockups, premium design studio photography, top down view",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    accent: "#5FE0FF",
  },
  {
    number: "03",
    slug: "social-media-management",
    title: "Social Media Management",
    short: "Helping brands develop a consistent and attractive digital presence.",
    description:
      "We plan and produce the content that keeps a brand alive on social platforms: a defined visual grid, a content rhythm and a tone of voice that matches the brand. Consistency over noise.",
    deliverables: [
      "Content strategy & planning",
      "Post & story design",
      "Feed art direction",
      "Monthly content calendar",
    ],
    image: img(
      "Vibrant lavender and purple creative scene, hand pouring social media platform icons from a purple bucket, floating content strategy cards, 3d glossy icons, laptop with growth chart, playful premium digital marketing visual, soft studio lighting",
      "portrait_4_3"
    ),
    imageSize: "portrait_4_3",
    accent: "#A8C7D5",
  },
  {
    number: "04",
    slug: "invitations-design",
    title: "Invitations Design",
    short: "Elegant and personalized digital invitations for special occasions and events.",
    description:
      "We design invitations with personality — for openings, weddings, birthdays and private events. Typography, layout and finishing details are treated with the same care as a full brand project.",
    deliverables: [
      "Event invitation design",
      "Wedding & ceremony suites",
      "Opening & launch invitations",
      "Print & digital formats",
    ],
    image: img(
      "Elegant arched event invitation card standing on a marble surface next to a green coffee cup and white flowers, gold accents, script typography, warm natural light, premium stationery mockup photography",
      "portrait_4_3"
    ),
    imageSize: "portrait_4_3",
    accent: "#F0F3F5",
  },
  {
    number: "05",
    slug: "business-cards",
    title: "Business Cards",
    short: "Professional and creative business card designs that reflect each brand's identity.",
    description:
      "A business card is often the first physical contact with a brand. We design cards that carry the identity properly — considered layout, readable hierarchy and a finish that feels premium in hand.",
    deliverables: [
      "Card design (front & back)",
      "Print-ready files",
      "Finish & paper guidance",
      "Stationery coordination",
    ],
    image: img(
      "Premium business card mockup set on a warm neutral desk, deep green and cream cards with gold foil details, QR code panel, coffee beans and soft shadow, luxury stationery product photography, shallow depth of field",
      "landscape_4_3"
    ),
    imageSize: "landscape_4_3",
    accent: "#174B68",
  },
];

export const serviceOptions = services.map((service) => service.title);

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
