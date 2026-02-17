export type Project = {
  title: string;
  description: string;
  roles: string[];
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "Short description of the problem, what you built, and the outcome.",
    roles: ["SWE", "PM"],
    tags: ["Next.js", "TypeScript", "UI"],
    href: "#",
  },
  {
    title: "Project Two",
    description:
      "Another 1–2 lines. Mention impact, users, or metrics if you have them.",
    roles: ["Data"],
    tags: ["Python", "ETL", "Dashboards"],
    href: "#",
  },
];
