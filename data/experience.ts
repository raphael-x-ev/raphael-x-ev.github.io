export type Experience = {
  company: string;
  role: string;
  start: string;
  end?: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    company: "GreyTech Services Inc.",
    role: "Frontend Developer (React)",
    start: "November 2024",
    end: "December 2026",
    summary: "Develop and maintain React front-end applications focusing on React, Redux, and SCSS/SASS in collaboration with developers and QA. Upgraded applications to current React versions applying modern patterns. Utilize AI tools (Claude Code via MCP servers connected to Jira, Confluence, GitLab, Figma, Slack, Grafana, and SonarQube) to accelerate development. Practice spec-driven development (SDD), build task automation, run SonarQube analysis for code quality, and profile frontend UI performance to optimize responsiveness.",
  },
  {
    company: "iAccess Vision",
    role: "ReactJS JavaScript Developer",
    start: "September 2021",
    end: "November 2024",
    summary: "Developed and maintained Progressive Web App (PWA) functionality using React, Redux, and SCSS/SASS. Collaborated with a small team of developers and QA to deliver and maintain company features.",
  },
  {
    company: "Vericle Pacific Inc.",
    role: "Frontend / JavaScript Developer",
    start: "July 2019",
    end: "September 2021",
    summary: "Built front-end features in JavaScript and jQuery for client systems with medical functionalities. Worked with developers across teams and acted as Quality Analyst, testing existing and new functionality.",
  },
  {
    company: "Virtual Web Assist Inc.",
    role: "React JavaScript Developer",
    start: "October 2018",
    end: "April 2019",
    summary: "Developed client systems as a React front-end developer using React, JavaScript, Redux, HTML, CSS/SASS, and MySQL. Used UI frameworks (Material UI, Semantic UI, React Bootstrap) with Webpack, ESLint, JSX, Docker, npm, and Git.",
  },
  {
    company: "Linkage Web Development",
    role: "Web Development Intern",
    start: "2017",
    end: "2017",
    summary: "Worked on client websites using WordPress, PHP, HTML, Bootstrap, JavaScript, SASS/CSS, and SQL. Created website wireframes and designs with Adobe Photoshop, Fireworks, and Illustrator.",
  },
];
