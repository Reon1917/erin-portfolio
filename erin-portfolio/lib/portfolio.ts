// Replace the concept projects and draft copy with Erin's own portfolio content.
// Add an email here to enable the email contact link; no address is fabricated.
export const portfolio = {
  name: "Erin",
  location: "Bangkok, Thailand",
  email: "",
};

export const projects = [
  {
    number: "01",
    slug: "form-and-function",
    title: "Form & Function",
    category: "Graphic design",
    year: "2026",
    image: "/images/form-and-function.png",
    alt: "Overlapping Swiss-style red and white Form & Function posters on a lavender background",
    disciplines: ["Art direction", "Typography", "Editorial design"],
    intro: "A study in saying more with less.",
    description:
      "An independent design concept exploring the relationship between expressive typography and simple geometric form. A restrained palette, a modular grid, and unexpected shifts in scale turn a few basic elements into a flexible visual language.",
    approach:
      "The system starts with a single idea: let structure create the space for expression. Bold letterforms meet quarter-circle compositions across a series of printed posters, balancing precision with a playful sense of rhythm.",
  },
  {
    number: "02",
    slug: "between-the-lines",
    title: "Between the Lines",
    category: "Visual art",
    year: "2026",
    image: "/images/between-the-lines.png",
    alt: "Abstract composition of black vertical forms and lavender semicircles on a vivid red field",
    disciplines: ["Visual exploration", "Composition", "Digital art"],
    intro: "Finding a little tension in the everyday.",
    description:
      "A self-initiated visual concept built around the spaces between things. Architectural forms, soft curves, and contrasting colors come together in an abstract composition that feels both ordered and open to interpretation.",
    approach:
      "Inspired by the rhythm of a city, the composition reduces familiar structures to their simplest shapes. Positive and negative space become equal partners, inviting the eye to move, pause, and find its own connections.",
  },
] as const;

export type Project = (typeof projects)[number];
