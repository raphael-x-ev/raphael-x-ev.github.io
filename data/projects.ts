export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Address-bar label shown above website previews. */
  label?: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  featured?: boolean;
  image?: ProjectImage;
};

export const projects: Project[] = [
  {
    slug: "react-baguiosbest",
    title: "Baguio's Best Choice Food Products",
    description:
      "Static landing page for showcasing Baguio's Best Choice Food Products, built with React — now paired with a print-ready promo poster for the brand.",
    tags: ["React", "JavaScript", "CSS", "Poster Design"],
    repo: "https://github.com/raphael-x-ev/react-baguiosbest",
    featured: true,
    image: {
      src: "/promo/baguios-best-choice-poster-1080x1440.png",
      width: 1080,
      height: 1440,
      alt: "Promotional poster for Baguio's Best Choice Food Products — Bring home the Best of Baguio.",
      caption: "Campaign poster · 18 × 24 in",
    },
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    description: "This site — Next.js App Router, Tailwind, static export.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    repo: "https://github.com/raphael-x-ev/portfolio-v2",
    image: {
      src: "/projects/portfolio-v2-preview.png",
      width: 1440,
      height: 900,
      alt: "Portfolio v2 homepage with a space-age dark theme, large Raphael E. Valdez headline, and a glowing horizon.",
      label: "raphael-x-ev.github.io",
    },
  },
  {
    slug: "triangle-pos",
    title: "Triangle POS",
    description:
      "Web-based point-of-sale system for small and large stores, with barcode scanner device integration and monthly sales summaries. A product I built and sell.",
    tags: ["React", "TypeScript", "Vite", "Expo", "Replit"],
    repo: "https://github.com/raphael-x-ev/triangle-pos",
    image: {
      src: "/projects/triangle-pos-preview.png",
      width: 1440,
      height: 900,
      alt: "Triangle Store POS register screen showing a product grid and an active customer order totaling ₱102.00.",
      label: "Triangle Store POS · Register",
    },
  },
  {
    slug: "portfolio-v1",
    title: "Portfolio v1",
    description: "Initial version of personal portfolio built with React, React Router, Semantic UI React, and Webpack.",
    tags: ["React", "JavaScript", "SASS", "Webpack", "Semantic UI"],
    repo: "https://github.com/raphael-x-ev/raphaelv",
    image: {
      src: "/projects/portfolio-v1-preview.png",
      width: 1440,
      height: 900,
      alt: "Portfolio v1 homepage with a misty city skyline hero, a circular R logo, and the name Raphael E. Valdez.",
      label: "raphael-x-ev.github.io/raphaelv",
    },
  },
];
