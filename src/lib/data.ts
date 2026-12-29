import { Calendar, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export const site = {
  name: "Dev Sharma",
  email: "devsharmasoe@gmail.com",
  location: "Delhi NCR, IN",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  github: "devsharmagit",
  resume: "https://drive.google.com/file/d/1U_hoKFJETjBU6a8Qr-fyhhTBTvGy2itT/view?usp=sharing",
  booking: "https://cal.com/dev-sharma-cal",
};

export const socials = [
  { label: "GitHub", handle: "@devsharmagit", href: "https://github.com/devsharmagit", icon: FaGithub },
  { label: "LinkedIn", handle: "in/devsharmalkd", href: "https://www.linkedin.com/in/devsharmalkd/", icon: FaLinkedin },
  { label: "X", handle: "@devsharmatwt", href: "https://x.com/devsharmatwt", icon: FaXTwitter },
  { label: "Email", handle: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Resume", handle: "PDF", href: site.resume, icon: FileText },
  { label: "Book a call", handle: "cal.com", href: site.booking, icon: Calendar },
];

export const sections = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "activity", label: "Activity" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const company = {
  name: "Growth99",
  location: "Utah, USA · Remote",
  logo: "https://growth99.com/storage/2024/09/logo-icon.svg",
  websiteUrl: "https://growth99.com",
  period: "3 roles since 2023",
};

export const medSpaMaps = {
  name: "Med Spa Maps",
  url: "https://medspamaps.com",
  host: "medspamaps.com",
  video: "/videos/medspamaps.mp4",
  poster: "/videos/medspamaps-poster.jpg",
};

export const roles = [
  {
    title: "Full Stack Developer Intern",
    product: "Med Spa Maps",
    period: "Jun 2026 — Present",
    current: true,
    summary: "A US directory of med spas where every listing is built by AI from the practice's own website.",
    points: [
      "Built the ingestion pipeline — crawl, extract with GPT-4o, validate with zod.",
      "Designed a closed catalog of 22 treatments and 14 conditions for consistent search.",
      "Shipped a monthly re-scrape cron and an AI concierge grounded in site search.",
      "Migrated production from Neon to AWS RDS with zero data mismatches across 20 tables.",
      "Cut LLM usage per clinic by ~99% by replacing per-site agents with rule-based extraction and one batched check.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "OpenAI", "Docker", "AWS"],
  },
  {
    title: "Freelance Developer",
    product: "Growth99 Scorecard",
    period: "Jul 2025 — Sep 2025",
    current: false,
    points: [
      "Co-built an internal analysis platform used by 50+ employees, combining 10+ ad, SEO and analytics sources.",
      "Cut report generation from 5 minutes to ~15 seconds by parallelizing third-party API calls.",
    ],
  },
  {
    title: "Full Stack Developer",
    product: "Client web & internal tools",
    period: "Jul 2023 — Aug 2024",
    current: false,
    points: [
      "Built 250+ landing pages for healthcare clients.",
      "Created reusable templates that cut delivery effort by ~50%.",
      "Integrated APIs into a Next.js dashboard for engagement tracking.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  websiteUrl: string;
  githubUrl?: string;
  npmUrl?: string;
  video: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "SecretTunnel",
    description:
      "Zero-knowledge .env sharing. Secrets are encrypted in the browser with AES-256-GCM before they leave it, with burn-after-read links, TTLs, audit logs, webhooks and an npm CLI.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Redis"],
    websiteUrl: "https://secrettunnel.vercel.app/",
    githubUrl: "https://github.com/devsharmagit/secrettunnel",
    npmUrl: "https://www.npmjs.com/package/secrettnl",
    video: "/videos/secrettunnel.mp4",
    featured: true,
  },
  {
    title: "Growth99 Scorecard",
    description:
      "Website analysis platform used internally by 50+ employees. Turned report generation from minutes into seconds with real-time data visualization.",
    tech: ["React", "Express", "PostgreSQL", "TypeScript"],
    websiteUrl: "https://scorecard.growth99.com/",
    video: "/videos/scorecard.mp4",
    featured: true,
  },
  {
    title: "LeetGrind",
    description:
      "Team-based LeetCode progress tracker with daily snapshots, weighted leaderboard logic and OAuth sign-in.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    websiteUrl: "https://leetgrind.vercel.app",
    githubUrl: "https://github.com/devsharmagit/leetgrind",
    video: "/videos/leetrind.mp4",
    featured: true,
  },
  {
    title: "Bolt",
    description:
      "AI web-app builder that generates full-stack projects from a prompt and runs live previews in the browser with the WebContainer API.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    websiteUrl: "https://bolt-tau-six.vercel.app/chat",
    githubUrl: "https://github.com/devsharmagit/bolt",
    video: "/videos/bolt.mp4",
    featured: true,
  },
  {
    title: "CollegeMate.in",
    description: "Mentor booking and commerce platform with role-based access and concurrency-safe payments.",
    tech: ["React", "Node.js", "Express", "Prisma", "PostgreSQL"],
    websiteUrl: "https://collegemate.in",
    video: "/videos/collegemate.mp4",
    featured: false,
  },
  {
    title: "Invincio Services",
    description: "Landing page for a military teaching school — responsive, animated, clean.",
    tech: ["React", "TypeScript", "Vercel"],
    websiteUrl: "https://www.invincioservices.com/",
    video: "/videos/invincioservices.mp4",
    featured: false,
  },
];

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C++", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"] },
  { group: "Backend & data", items: ["Node.js", "Express", "PostgreSQL", "PostGIS", "Prisma", "Redis", "MongoDB", "Supabase", "Firebase"] },
  { group: "AI & automation", items: ["OpenAI API", "Zod", "Cheerio", "WebContainer API", "Leaflet"] },
  { group: "Infra & tooling", items: ["Docker", "AWS", "Vercel", "Bun", "Git", "GitHub", "pnpm", "npm"] },
];

export const education = [
  {
    degree: "B.Tech in Computer Science",
    school: "IILM University",
    location: "Greater Noida, India",
    period: "2024 — 2028",
  },
  {
    degree: "Senior Secondary Education",
    school: "School of Excellence",
    location: "Delhi, India",
    period: "2023",
  },
];
