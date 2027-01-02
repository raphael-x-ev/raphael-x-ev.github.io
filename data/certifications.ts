export type Certification = {
  title: string;
  issuer: string;
  duration?: string;
  url: string;
};

export const certifications: Certification[] = [
  {
    title: "React - The Complete Guide (incl. Next.js, Redux)",
    issuer: "Udemy",
    duration: "71.5 hours",
    url: "https://www.udemy.com/certificate/UC-d1808052-77c0-46bd-860f-76492bf347d8/",
  },
];
