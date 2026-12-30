export type Experience = {
  company: string;
  role: string;
  start: string;
  end?: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "GreyTech Services Inc. (formerly iAccess Vision)",
    role: "Frontend Developer (React)",
    start: "September 2021",
    end: "December 2026",
    highlights: [
      "Develop and maintain React front-end applications, focusing on React, Redux and SCSS/SASS, including Progressive Web App (PWA) functionality, in collaboration with developers and QA.",
      "Upgraded and maintain applications on current React versions, applying modern React patterns and keeping dependencies up to date.",
      "Use AI tools such as Claude Code, connected through MCP servers to Jira and Confluence (Atlassian), GitLab, Figma, Slack, Grafana and SonarQube, to speed up development, code review and project tracking.",
      "Follow a spec-driven development (SDD) workflow, defining requirements and specifications before implementation to keep AI-assisted changes accurate and consistent.",
      "Build automation for repetitive development tasks, including ticket lookups, merge request workflows and routine reporting.",
      "Run SonarQube analysis to find code smells, bugs and maintainability issues, and fix them before release.",
      "Profile frontend UI performance to find rendering bottlenecks and improve responsiveness.",
    ],
  },
  {
    company: "Vericle Pacific Inc.",
    role: "Frontend / JavaScript Developer",
    start: "July 2019",
    end: "September 2021",
    highlights: [
      "Built front-end features in JavaScript and jQuery for client systems with medical functionalities.",
      "Worked with developers across teams on client system development.",
      "Acted as Quality Analyst, testing existing and new functionality.",
    ],
  },
  {
    company: "Virtual Web Assist Inc.",
    role: "React JavaScript Developer",
    start: "October 2018",
    end: "April 2019",
    highlights: [
      "Developed client systems as a React front-end developer using React, JavaScript, Redux, HTML, CSS/SASS and MySQL.",
      "Used UI frameworks (Material UI, Semantic UI, React Bootstrap) with Webpack, ESLint, JSX, Docker, npm and Git.",
      "Collaborated with different developers on client projects.",
    ],
  },
  {
    company: "Linkage Web Development",
    role: "Web Development Intern",
    start: "2017",
    end: "2017",
    highlights: [
      "Worked on client websites using WordPress, PHP, HTML, Bootstrap, JavaScript, SASS/CSS and SQL.",
      "Created website wireframes and designs with Adobe Photoshop, Fireworks and Illustrator.",
    ],
  },
];
