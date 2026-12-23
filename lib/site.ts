export const site = {
  name: "Raphael E. Valdez",
  title:
    "Raphael E. Valdez — AI Driven Development / Full Stack Development | Software Engineer | Portfolio",
  description:
    "Full-stack software engineer focused on AI Driven Development — turning specs into shipped products with robust web applications, scalable architectures, and delightful user experiences.",
  url: "https://example.com",
  links: {
    github: "https://github.com/raphael-x-ev",
    linkedin: "https://www.linkedin.com/in/raphael-e-valdez/",
    email: "mailto:raphael.valdez.e@gmail.com",
    whatsapp: "https://wa.me/639605805215",
    viber: "viber://chat?number=%2B639605805215",
  },
} as const;

export const nav = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Career", href: "/career", icon: "career" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Build Log", href: "/build-log", icon: "build-log" },
] as const;
