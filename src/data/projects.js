import { asset } from '@/lib/asset'

// Project content from the CV. `cover` drives the generated monochrome cover art
// (see components/common/ProjectCover.jsx) — swap in `image` once you have real screenshots.

export const categories = ['All', 'Real Project', 'Academic', 'Personal']

export const projects = [
  {
    slug: 'lowca',
    title: 'Lowca — HCM Digitalized Street Food',
    short: 'Discovery & social-proof platform for Ho Chi Minh City street food, on web and mobile.',
    category: 'Academic',
    tags: ['Web + Mobile', 'Capstone'],
    role: 'Frontend Team Lead (Web & Mobile)',
    period: 'Dec 2025 - May 2026',
    description:
      'A comprehensive digital discovery and review ecosystem tailored for Ho Chi Minh City’s street food vendors and customers — featuring a “Pay First, Eat Later” flow, integrated wallets, and gamification mechanics.',
    stack: ['ReactJS', 'Vite', 'React Native', 'Expo', 'Bun', 'Redux', 'React Query', 'SignalR', 'PayOS', 'OpenMapVn', 'AWS S3', 'Google OAuth', 'Meta OAuth'],
    responsibilities: [
      'Led a 3-developer frontend team to architect and build both Web and Mobile platforms from the ground up.',
      'Independently architected and developed the entire cross-platform Mobile application using React Native and Expo from scratch.',
      'Implemented secure authentication and RBAC with Google and Meta OAuth, cross-platform token management, and silent refresh-token handling for uninterrupted sessions.',
      'Designed a dynamic weighted ranking algorithm and multi-layered search logic that prioritizes store-name matches over dish names.',
      'Used React Query caching to eliminate UI blocking and rendering overhead across platforms.',
      'Engineered GitHub Actions workflows enforcing formatting and lint compliance, plus EAS Build for automated mobile distribution.',
    ],
    links: [
      { label: 'GitHub — Web', href: 'https://github.com/PTan2505/HCM-Digitalized-Street-Food-FE-Web' },
      { label: 'GitHub — Mobile', href: 'https://github.com/PTan2505/HCM-Digitalized-Street-Food-FE-Mobile' },
    ],
    cover: { tone: 'light', motif: 'devices', logo: asset('/images/lowca-logo.svg'), label: 'Lowca' },
  },
  {
    slug: 'pivot',
    title: 'PIVOT — UI Reference Library for Claude Code',
    short: 'A local library of UI references that Claude Code designs from, with mockups you approve before anything is built.',
    category: 'Personal',
    tags: ['Open Source', 'Next.js + MCP'],
    role: 'Creator & Sole Developer',
    period: 'Oct 2026 - Now',
    description:
      'PIVOT is a personal library of UI references and the place where Claude Code designs from it. You collect screenshots of real websites (full pages, sections, interaction states and recorded motion), and in any project Claude searches your references, writes a short brief and puts mockups in PIVOT. Nothing is built until you approve one. It runs locally on your machine and is open source under the MIT licence.',
    stack: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'TanStack Query', 'Drizzle ORM', 'PGlite', 'PostgreSQL', 'Playwright', 'MCP SDK', 'Chrome Extension (MV3)', 'Cloudflare R2', 'pnpm workspaces'],
    responsibilities: [
      'Designed and built the whole product solo: a pnpm monorepo with a Next.js 16 web app, a Chrome MV3 extension, a stdio MCP server and the pivot-studio CLI.',
      'Built full-page capture with Playwright’s Chromium that scrolls the whole page first and records interaction states and motion, with references tagged by page type, domain, style and pattern.',
      'Wrote the Claude Code plugin: an MCP server plus /pivot:design and /pivot:redesign skills that search the library, shortlist references, write a brief and save 2–3 mockups to PIVOT.',
      'Added an owner-only approval gate: designs are approved with a passphrase only the owner knows, the API answers only on 127.0.0.1, and writes need an API token.',
      'Made storage local-first with PGlite and local files, with optional Postgres (Neon) and Cloudflare R2 for users who bring their own.',
      'Open-sourced it under MIT and published it to npm as pivot-studio (Nov 2026), with tagged releases v0.6–v0.8.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/PTan2505/pivot' },
      { label: 'npm — pivot-studio', href: 'https://www.npmjs.com/package/pivot-studio' },
    ],
    image: asset('/images/pivot-library.webp'),
    cover: { tone: 'dark', motif: 'cards', label: 'PIVOT' },
  },
  {
    slug: 'pulse-platform',
    title: 'PULSE — Persona Intelligence for E-commerce',
    short: 'Marketing site and merchant portal for a platform that helps e-commerce merchants rank products for anonymous shoppers.',
    category: 'Real Project',
    tags: ['The Pulse API', 'Next.js + i18n'],
    role: 'Fresher Frontend Developer',
    period: 'Oct 2026 - Now',
    description:
      'PULSE is real-time persona intelligence for e-commerce merchants. It audits whether a catalogue lets shoppers tell similar products apart, and ranks products for anonymous shoppers without cookies or personal data. I work on the public marketing site and the merchant portal.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'next-intl', 'Radix UI', 'Playwright', 'Turborepo', 'pnpm'],
    responsibilities: [
      'Cut the marketing site’s LCP 3–4×: heroes no longer wait for the animation script, hero images load first and were re-encoded from 1.2–1.8 MB PNG to 86–107 KB WebP, taking desktop LCP from 2.1–2.7 s to 0.6–0.7 s (Lighthouse, measured locally).',
      'Reduced merchant-portal network load with a keyed cache that shows a page’s last data while it refreshes and merges identical in-flight GET requests: the dashboard went from 21 requests to 14.',
      'Designed and built the merchant sign-in flow: emailed code first, then Google/GitHub, passkey, password and two-factor, with sign-up by emailed code and old routes redirected, in English and Vietnamese.',
      'Fixed signed-in users being bounced to sign-in: any 401 from a backend service forced a full reload that also emptied page caches. Now only a real session expiry does, a slow auth service answers 503, and unit tests cover both.',
      'Fixed a theme flash on language switch: remounting the locale layout removed the theme set before first paint. Language links now do a full load and keep the URL query, so a running test survives the switch.',
      'Set up the marketing site’s design system (tokens, typography) and built its main pages, and made an SVG illustration lighter by merging still shapes (34 → 22 animations, 104 → 83 nodes, same frames).',
    ],
    links: [{ label: 'Live site', href: 'https://thepulseapi.com' }],
    image: asset('/images/pulse-home.webp'),
    cover: { tone: 'dark', motif: 'pulse', label: 'Pulse' },
  },
  {
    slug: 'odin',
    title: 'ODIN by Viliha — AI-Agent Governance',
    short: 'Console and marketing site for a platform that keeps a company’s decisions and rules as the source of truth for its AI agents.',
    category: 'Real Project',
    tags: ['The Pulse API', 'Next.js + Testing'],
    role: 'Fresher Frontend Developer',
    period: 'Nov 2026 - Now',
    description:
      'ODIN (by Viliha) is an AI-agent governance platform. It keeps a company’s requirements, decisions and rules as one source of truth, gives cited answers, and checks Claude Code actions before they run. I build the web console and the marketing site.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'GSAP', 'three.js', 'Vitest', 'Testing Library', 'Playwright'],
    responsibilities: [
      'Made console pages load up to 4× faster: a page’s requests now run in parallel and shared data (projects, roles, config) is cached for 30 s and cleared on any change. With 350 ms simulated latency, Members went from 1.87 s to 0.43 s and Home from 1.19 s to 0.45 s.',
      'Made about 20 pages keep their shape while loading: skeletons sized from the previous visit (row counts only, stored locally), last data shown at once then refreshed, and server-rendered defaults so hydration still matches.',
      'Designed the plugin install flow end to end: browse, installed and requests tabs, a side drawer and quick modal, a personal-or-company choice and a company approval step, with a development mock plus unit and end-to-end tests.',
      'Built the console’s loading, error and feedback system: confirm dialogs on every destructive action, Try again for server errors, timeouts and lost connections, and toasts, covered by unit and end-to-end tests.',
      'Fixed a lost toast and keyboard focus after deleting a row: the list reload removed the confirm dialog mid-action, so the follow-up now runs outside the component. Expired sessions now return to sign-in with a link back to the page.',
      'Redesigned viliha.com: dark theme with an animated switch and no theme flash, a docs layout with Cmd+K search and a dependency-free spring animation, and a hero video that loads nothing from YouTube until play.',
    ],
    links: [{ label: 'Live site', href: 'https://viliha.com' }],
    image: asset('/images/odin-home.webp'),
    cover: { tone: 'dark', motif: 'dashboard', label: 'ODIN' },
  },
  {
    slug: 'nghia-ad-cms',
    title: 'Nghia Ad — Dynamic CMS Platform',
    short: 'A CMS that lets corporate clients customize and edit their website content directly.',
    category: 'Real Project',
    tags: ['Web App', 'Amazing Tech'],
    role: 'Frontend Developer (OJT)',
    period: 'Jan 2025 - Aug 2025',
    description:
      'A dynamic Content Management System (CMS) platform enabling corporate clients to customize and modify website content directly.',
    stack: ['ReactJS', 'Vite', 'Redux', 'Quill Rich Text Editor', 'RESTful APIs'],
    responsibilities: [
      'Built the core frontend modules and structural layouts from scratch, ensuring predictable global state management using Redux.',
      'Robustly integrated complex RESTful API endpoints from the backend to ensure smooth data synchronization.',
    ],
    links: [],
    cover: { tone: 'dark', motif: 'editor', label: 'Nghia Ad' },
  },
  {
    slug: 'trading-card-game',
    title: 'Trading Card Game Platform',
    short: 'Backend for a TCG platform — collections, secure trading and a social feed.',
    category: 'Academic',
    tags: ['Backend', 'Hono + MongoDB'],
    role: 'Backend Developer',
    period: 'Sep 2025 - Dec 2025',
    description:
      'A backend system for a comprehensive TCG platform that allows hobbyists to catalog personal collections, securely trade items, and interact through a social feed to showcase rare cards or share gaming experiences from popular franchises (Pokémon, Yu-Gi-Oh!, One Piece).',
    stack: ['Node.js', 'Hono', 'MongoDB', 'Mongoose', 'RESTful APIs', 'JWT', 'Agenda.js', 'Google OCR'],
    responsibilities: [
      'Independently designed the entire MongoDB/Mongoose schema and solo-implemented all RESTful APIs using Hono for ultra-low latency.',
      'Engineered dynamic structures for custom deck-building, user collection tracking, and diverse card management (Pokémon & Yu-Gi-Oh!).',
      'Integrated Google OCR to automate card text recognition from images and built an advanced query engine for multi-criteria filtering.',
      'Implemented JWT authentication, enforced API rate-limiting protection, and provided interactive Swagger documentation.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/PTan2505/tcg_be' }],
    cover: { tone: 'light', motif: 'cards', label: 'TCG' },
  },
  {
    slug: 'clinic-management',
    title: 'Clinic Management System',
    short: 'Clinical workflows, patient records and appointment scheduling for healthcare providers.',
    category: 'Personal',
    tags: ['Fullstack', 'Django + React'],
    role: 'Fullstack Developer',
    period: 'Aug 2024 - Now',
    description:
      'A system designed to streamline clinical workflows, automate patient record management, and optimize appointment scheduling for healthcare providers. The repository is private.',
    stack: ['Python', 'Django', 'PostgreSQL', 'PyOTP', 'ReactJS', 'Vite', 'TailwindCSS', 'MUI', 'Axios', 'TanStack Query'],
    responsibilities: [
      'Architected a robust relational PostgreSQL schema with strict constraints and optimized indexing for complex healthcare data.',
      'Implemented core business logic for appointment booking, medical billing generation, and secure electronic health record (EHR) management.',
      'Developed a secure authorization system and MFA with PyOTP to differentiate permissions between doctors, nurses, receptionists, and patients.',
      'Initiated the companion frontend web app — responsive layouts wired to core REST APIs for authentication and patient workflows.',
      'Engineered GitHub Actions workflows enforcing formatting and lint compliance.',
    ],
    links: [],
    cover: { tone: 'dark', motif: 'dashboard', label: 'Clinic' },
  },
]

export const getProject = slug => projects.find(p => p.slug === slug)
