// Central site config so canonical URLs, the sitemap, metadata and copy stay in sync.
// Override the production URL via NEXT_PUBLIC_SITE_URL if the domain ever changes.
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zackyuan.dev",
  name: "Zack Yuan",
  title: "Zack Yuan — Full Stack Web Developer in Tulsa, OK",
  description:
    "Zack Yuan is a full-stack web developer in Tulsa, Oklahoma, building custom client sites, WordPress builds and front-end experiences with React, Next.js and TypeScript.",
  email: "zack6yuan@gmail.com",
  github: "https://www.github.com/zack6yuan",
  linkedin: "https://www.linkedin.com/in/zack6yuan",
} as const;

export const mailto = `mailto:${siteConfig.email}`;

// Contact form endpoint (Formspree). Public by design: it's the form's POST URL.
export const formEndpoint = "https://formspree.io/f/xlgykndl";

export type Project = {
  category: string;
  name: string;
  blurb: string;
  url: string;
  host: string;
};

// The marquee shows the category on purpose: the client wanted business
// names kept out of the giant text.
export const projects: Project[] = [
  {
    category: "Indoor Golf",
    name: "JK Mulligan",
    blurb: "Launch site for a new indoor golf spot in Broken Arrow",
    url: "https://jkmulligan.com",
    host: "jkmulligan.com",
  },
  {
    category: "Auto Repair",
    name: "Interparts of Tulsa",
    blurb: "A local Tulsa automotive repair shop",
    url: "https://interpartsoftulsa.com",
    host: "interpartsoftulsa.com",
  },
];

export const toolkit = [
  {
    name: "Front-end",
    note: "Interfaces & apps",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "WordPress",
    note: "Custom CMS builds",
    tools: ["WordPress", "ACF", "Gravity Forms", "Kinsta"],
  },
  {
    name: "AI",
    note: "Faster, smarter shipping",
    tools: ["Claude Code", "MCP", "AI workflows"],
  },
] as const;
