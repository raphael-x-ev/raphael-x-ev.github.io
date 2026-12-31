import type { IconType } from "react-icons";
import {
  LuBot,
  LuFileCheck2,
  LuGitPullRequest,
  LuPlug,
  LuWorkflow,
} from "react-icons/lu";
import { FaSlack } from "react-icons/fa6";
import {
  SiBabel,
  SiBootstrap,
  SiClaudecode,
  SiConfluence,
  SiCss,
  SiDocker,
  SiEslint,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGitlab,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJquery,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiOpencode,
  SiPhp,
  SiReact,
  SiRedux,
  SiSass,
  SiSonarqubeserver,
  SiSqlite,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiWebpack,
  SiWebstorm,
  SiWordpress,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const skillCategories = ["frontend", "backend", "ai", "tools"] as const;

export type SkillCategory = (typeof skillCategories)[number];

export const skillCategoryLabels: Record<SkillCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI & Automation",
  tools: "Tools & Platforms",
};

export type Skill = {
  name: string;
  category: SkillCategory;
  icon: IconType;
  color: string;
};

const ACCENT = "#8ceaef";

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", category: "frontend", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", category: "frontend", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", category: "frontend", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Redux", category: "frontend", icon: SiRedux, color: "#764ABC" },
  { name: "TanStack Query", category: "frontend", icon: SiTanstack, color: "#FF4154" },
  { name: "Tailwind CSS", category: "frontend", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "SASS / SCSS", category: "frontend", icon: SiSass, color: "#CC6699" },
  { name: "Material UI", category: "frontend", icon: SiMui, color: "#007FFF" },
  { name: "Bootstrap", category: "frontend", icon: SiBootstrap, color: "#7952B3" },
  { name: "jQuery", category: "frontend", icon: SiJquery, color: "#0769AD" },
  { name: "HTML5", category: "frontend", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "frontend", icon: SiCss, color: "#1572B6" },

  // Backend
  { name: "Node.js", category: "backend", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MySQL", category: "backend", icon: SiMysql, color: "#4479A1" },
  { name: "SQLite", category: "backend", icon: SiSqlite, color: "#0F80CC" },
  { name: "PHP", category: "backend", icon: SiPhp, color: "#777BB4" },
  { name: "WordPress", category: "backend", icon: SiWordpress, color: "#21759B" },

  // AI & Automation
  { name: "Claude Code", category: "ai", icon: SiClaudecode, color: "#D97757" },
  { name: "OpenCode", category: "ai", icon: SiOpencode, color: "#ECE8DE" },
  { name: "Model Context Protocol", category: "ai", icon: LuPlug, color: ACCENT },
  { name: "Spec-Driven Development", category: "ai", icon: LuFileCheck2, color: ACCENT },
  { name: "AI Code Review", category: "ai", icon: LuGitPullRequest, color: ACCENT },
  { name: "LLM Workflows", category: "ai", icon: LuBot, color: ACCENT },
  { name: "Workflow Automation", category: "ai", icon: LuWorkflow, color: ACCENT },

  // Tools & Platforms
  { name: "Git", category: "tools", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "tools", icon: SiGithub, color: "#FFFFFF" },
  { name: "GitLab", category: "tools", icon: SiGitlab, color: "#FC6D26" },
  { name: "GitHub Actions", category: "tools", icon: SiGithubactions, color: "#2088FF" },
  { name: "Docker", category: "tools", icon: SiDocker, color: "#2496ED" },
  { name: "Webpack", category: "tools", icon: SiWebpack, color: "#8DD6F9" },
  { name: "Babel", category: "tools", icon: SiBabel, color: "#F9DC3E" },
  { name: "npm", category: "tools", icon: SiNpm, color: "#CB3837" },
  { name: "Jira", category: "tools", icon: SiJira, color: "#2684FF" },
  { name: "Confluence", category: "tools", icon: SiConfluence, color: "#2684FF" },
  { name: "Figma", category: "tools", icon: SiFigma, color: "#F24E1E" },
  { name: "Slack", category: "tools", icon: FaSlack, color: "#E01E5A" },
  { name: "SonarQube", category: "tools", icon: SiSonarqubeserver, color: "#4E9BCD" },
  { name: "Grafana", category: "tools", icon: SiGrafana, color: "#F46800" },
  { name: "ESLint", category: "tools", icon: SiEslint, color: "#4B32C3" },
  { name: "VS Code", category: "tools", icon: VscVscode, color: "#007ACC" },
  { name: "WebStorm", category: "tools", icon: SiWebstorm, color: "#00CDD7" },
];
