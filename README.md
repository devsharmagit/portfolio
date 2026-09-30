# Dev Sharma Portfolio

Personal portfolio for **Dev Sharma**, a full-stack developer who designs and builds clean, fast web apps that turn ideas into polished digital products.

The site is a minimal, editorial single page: a monochrome palette with one signal-orange accent, an interactive dot-field hero, a ⌘K command palette, a Med Spa Maps demo, hover-to-play project demos, GitHub activity, and links to my GitHub, LinkedIn, X, resume, email and booking page.

## About Me

I am currently pursuing a **B.Tech in Computer Science at IILM University** in Greater Noida, India. I care about practical product engineering: building interfaces that feel smooth, backend flows that are reliable, and developer tools that remove friction from day-to-day work.

I work as a **Full Stack Developer at Growth99.com**. Since June 2026 I have been building **Med Spa Maps** (see below).

In my earlier stint there (Jul 2023 – Aug 2024) I:

- Built **250+ landing pages** for healthcare clients with HTML, CSS, JavaScript, and Bootstrap.
- Created reusable templates that reduced delivery effort by roughly **50%**.
- Integrated APIs in a Next.js dashboard for engagement tracking.
- Improved onboarding and media flows to reduce drop-off and improve retention.

## Featured Work

### Med Spa Maps (Growth99)

A US-wide directory of 600+ med spas where no listing is typed by hand. An AI ingestion pipeline crawls each practice's website (sitemaps, WordPress REST), extracts a structured profile with forced tool calls on gpt-4o-mini/gpt-4o, validates it with zod, and reconciles it against a closed catalog of 22 treatments and 14 conditions. A monthly re-scrape cron keeps listings fresh behind guard rails, and an AI concierge and treatment finder are grounded in the same search engine as the site.

- Stack: Next.js 16, React 19, TypeScript, PostgreSQL + PostGIS, OpenAI, Bun, Docker, AWS ECS
- Live: https://medspamaps.com

### SecretTunnel

Zero-knowledge `.env` secret sharing for developers. SecretTunnel encrypts secrets in the browser with AES-256-GCM before anything reaches the server, supports burn-after-read links, configurable TTLs, audit logs, webhook notifications, versioned secrets, authentication, and an npm CLI.

- Live: https://secrettunnel.vercel.app/
- GitHub: https://github.com/devsharmagit/secrettunnel
- npm: https://www.npmjs.com/package/secrettnl

### Growth99 Scorecard

Website analysis platform used internally by 50+ employees. It reduced report generation from minutes to seconds with real-time data visualization.

- Live: https://scorecard.growth99.com/

### LeetGrind

Team-based LeetCode progress tracker with daily snapshots, weighted leaderboard logic, and OAuth authentication.

- Live: https://leetgrind.vercel.app
- GitHub: https://github.com/devsharmagit/leetgrind

### Bolt

AI web app builder that generates full-stack projects from prompts and runs live previews in-browser using WebContainer API.

- Live: https://bolt-tau-six.vercel.app/chat
- GitHub: https://github.com/devsharmagit/bolt

### Other Projects

- **CollegeMate.in**: Mentor booking and commerce platform with role-based access and concurrency-safe payment workflows.
- **Invincio Services**: Responsive landing page for a military teaching school with smooth animations and clean visual design.

## Tech Stack

This portfolio is built with:

- **Framework**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS, next-themes, Geist / Geist Mono / Instrument Serif
- **UI**: lucide-react, react-icons, Radix Tooltip
- **Data/Integrations**: GitHub contribution calendar, Vercel Analytics
- **Tooling**: ESLint, Vitest, PostCSS, Turbopack

My broader stack includes React, Next.js, TypeScript, Node.js, Express, PostgreSQL, Prisma, MongoDB, Redis, Supabase, Firebase, Docker, AWS, Vercel, Git, GitHub, Bun, npm, and pnpm.

## Site Features

- Interactive canvas dot-field hero that reacts to the cursor, with a text-decode effect on the name
- ⌘K / Ctrl+K command palette to jump to sections, open projects, copy email or switch theme
- Dark/light themes with a circular View Transition reveal from the toggle
- Med Spa Maps experience entry with a live demo recording of the product
- Project cards with a cursor-following spotlight border and hover-to-play MP4 demos (in-view autoplay on touch)
- "Also shipped" list with a video preview that trails the cursor
- Scroll-spy navigation, scroll reveals, a live local clock and a visitor counter
- Respects `prefers-reduced-motion`; content stays visible without JavaScript

## Getting Started

Install dependencies:

```sh
npm install
```

Run the local development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Run tests:

```sh
npm test
```

## Contact

- GitHub: https://github.com/devsharmagit
- LinkedIn: https://www.linkedin.com/in/devsharmalkd/
- X: https://x.com/devsharmatwt
- Email: devsharmasoe@gmail.com
- Book a call: https://cal.com/dev-sharma-cal
