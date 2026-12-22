export const values = [
  {
    title: "Creativity",
    description:
      "We look for the angle that no one else used yet, then make it clear and usable.",
  },
  {
    title: "Innovation",
    description:
      "Modern tools and current design standards — never novelty for its own sake.",
  },
  {
    title: "Quality",
    description:
      "Details are not decoration. Spacing, rhythm and typography are the work.",
  },
  {
    title: "Collaboration",
    description:
      "The best results come from a real exchange with the people behind the brand.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding the client's needs: the business, the audience, the competitors and what success actually looks like.",
    points: ["Brief & objectives", "Audience research", "Competitive review"],
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Defining the right creative direction before any pixel is pushed — structure, tone and visual territory.",
    points: ["Creative direction", "Content structure", "Scope & timeline"],
  },
  {
    number: "03",
    title: "Create",
    description:
      "Designing and developing the solution, with review points along the way so nothing is a surprise at the end.",
    points: ["Design in rounds", "Development", "Iteration & feedback"],
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Presenting the final result, handing over every asset and staying available for what comes next.",
    points: ["Final review", "Asset handover", "Launch support"],
  },
] as const;

export const capabilities = [
  "Web Development",
  "Graphic Design",
  "Brand Identity",
  "Social Media",
  "Invitations",
  "Business Cards",
  "Art Direction",
  "Motion & Interaction",
] as const;
