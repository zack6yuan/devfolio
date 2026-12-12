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

// Résumé PDF in /public, linked from About.
export const resumeUrl = "/assets/documents/ZackYuanResume.pdf";

// Contact form endpoint (Formspree). Public by design: it's the form's POST URL.
export const formEndpoint = "https://formspree.io/f/xlgykndl";

export type Project = {
  category: string;
  name: string;
  blurb: string;
  url: string;
  host: string;
  // Short case study shown when the Work row is expanded.
  challenge: string;
  built: string;
  stack: string[];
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
    challenge:
      "A husband-and-wife team opening a brand-new indoor golf spot in Broken Arrow, starting with no website and only a small social media presence.",
    built:
      "A launch site built from the ground up that introduces the space and sends golfers straight to booking through their GolfO'Clock portal. A green palette gives it the feel of a course, even indoors.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Auto Repair",
    name: "Interparts of Tulsa",
    blurb: "A local Tulsa automotive repair shop",
    url: "https://interpartsoftulsa.com",
    host: "interpartsoftulsa.com",
    challenge:
      "An established Tulsa auto repair shop held back by an outdated website and a thin presence online.",
    built:
      "A modern rebuild that puts what customers look for up front: the shop's services, hours and location. The palette borrows Tulsa's blue and gold, the colors of the University of Tulsa and the Golden Driller, to give it a warm, hometown feel.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Aerial Combat",
    name: "Aeroduel",
    blurb: "Capstone project: an aerial combat simulation for RC planes",
    url: "https://github.com/Aeroduel",
    host: "github.com/Aeroduel",
    challenge:
      "Aeroduel turns RC flying into aerial combat, so its mobile app had to keep up with fast-moving, real-time game data without overwhelming the pilot.",
    built:
      "As the mobile designer and developer, I designed an interaction model built for situational awareness and fast feedback, then built a React Native dashboard that turns real-time WebSocket data into a clean, actionable UI.",
    stack: ["React Native", "WebSockets"],
  },
];

export const toolkit = [
  {
    name: "Front-end",
    note: "Interfaces & apps",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    name: "Backend & Cloud",
    note: "APIs, data & infrastructure",
    tools: ["Node.js", "Express", "PostgreSQL", "Prisma", "AWS", "Docker"],
  },
  {
    name: "WordPress",
    note: "Custom CMS builds",
    tools: ["WordPress", "ACF", "Gravity Forms", "Kinsta"],
  },
  {
    name: "AI Search",
    note: "Getting cited in AI answers",
    tools: ["AEO / GEO", "JSON-LD", "llms.txt"],
  },
  {
    name: "AI",
    note: "Faster, smarter shipping",
    tools: ["Claude Code", "MCP", "AI workflows"],
  },
] as const;
