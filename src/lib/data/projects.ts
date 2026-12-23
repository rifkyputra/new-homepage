export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  status: "personal" | "community" | "proprietary";
  date: string;
}

export const projects: Project[] = [
  {
    title: "MCU CoPilot",
    description:
      "At Micromeet, I help build the LLM pipeline for occupational health reports. I built checks for missing test results and tools for doctors to review the evidence behind a draft.",
    technologies: ["NestJS", "Vue", "PostgreSQL", "LLM"],
    demo: "https://www.micromeet.ai/en/products/mcu-copilot",
    status: "proprietary",
    date: "2026",
  },
  {
    title: "Gnomix",
    description:
      "Digital Activation: gnomix lets brands and agencies run engagements people actually join. An Event (booth day, launch night) with QR check-in, a Lucky Wheel, games, and prizes; or a Campaign, a running program participants enroll in over time. Participants join by link or WhatsApp, no account or login, and stay one person across every activation an organization runs.",
    technologies: ["TanStack Router", "Hono", "oRPC", "Drizzle", "Postgres", "Better-Auth", "Turborepo"],
    status: "personal",
    date: "2026",
  },
  {
    title: "Devlyn",
    description:
      "An AI assistant for drafting and refining recipes. Producers can scale a batch, generate a shopping list and calculate costs per serving from ingredient prices and labour costs.",
    technologies: ["TypeScript", "React", "TanStack Start", "Hono", "Cloudflare"],
    demo: "https://withdevlyn.com",
    status: "personal",
    date: "2026",
  },
  {
    title: "Indokorpus",
    description:
      "An Indonesian-language corpus library of public-domain books and transcripts, with an editorial review queue and a RAG research agent over the corpus.",
    technologies: ["TypeScript", "Postgres", "RAG"],
    demo: "https://indokorpus.withdevlyn.com/",
    status: "personal",
    date: "2026",
  },
  {
    title: "postlab",
    description:
      "Interactive terminal UI for managing bare-metal and homelab servers — services, deploys, and machine state from one keyboard-driven dashboard.",
    technologies: ["Rust", "TUI"],
    github: "https://github.com/rifkyputra/postlab",
    status: "community",
    date: "2025",
  },
  {
    title: "kuadrat",
    description:
      "Single-host deploy daemon on Podman Quadlet with systemd as the only supervisor: a six-stage deploy loop with automatic rollback, TLS via Caddy, a web UI and an MCP surface for agents. 25 MB of supervisor RAM for 10 containers vs 334 MB on Docker.",
    technologies: ["Rust", "systemd", "Podman", "MCP"],
    github: "https://github.com/rifkyputra/kuadrat",
    demo: "/blog/kuadrat",
    status: "community",
    date: "2026",
  },
  {
    title: "Galeriee",
    description:
      "Full-stack collaborative gallery app with role-based authentication, ffmpeg compression, email invitations, and a serverless architecture.",
    technologies: ["TanStack Start", "Convex", "ffmpeg", "Cloudflare R2", "Turso"],
    status: "personal",
    date: "2025",
  },
  {
    title: "Rifky Landing Page",
    description:
      "This site: prerendered SvelteKit on GitHub Pages, with a Cloudflare Worker for the contact form.",
    technologies: ["SvelteKit", "TypeScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/rifkyputra/new-homepage",
    demo: "https://rifkyadni.com",
    status: "personal",
    date: "2025",
  },
  {
    title: "Chill6",
    description:
      "Indonesian web hub in four rooms: premium-app top-ups ordered over WhatsApp, interactive stories, mini games, and anonymous place reviews. Reviews run on a Cloudflare Worker with D1: device pseudonyms with salted hashes, Turnstile, rate limits, report-to-hide, emoji reactions and tags, and photo/video attachments compressed in the browser (WebCodecs) before upload to R2.",
    technologies: ["TypeScript", "TanStack Router", "Tailwind CSS", "Cloudflare Workers", "D1", "R2", "PWA"],
    github: "https://github.com/rifkyputra/chill6Homepage",
    demo: "https://chill6.space/",
    status: "personal",
    date: "2025-2026",
  },
  {
    title: "Soundboard",
    description:
      "Progressive Web App soundboard with hotkeys, offline support, Recoil state management, and automated tests (Playwright & Vitest).",
    technologies: ["React", "TypeScript", "Vite", "Recoil", "PWA"],
    github: "https://github.com/rifkyputra/soundboard-pwa",
    status: "community",
    date: "2023",
  },
  {
    title: "Dockyy",
    description:
      "A Docker dashboard with Git integration, Docker Compose management, Cloudflare Tunnel support, and real-time container status. Its lessons became kuadrat.",
    technologies: ["Docker", "React", "TypeScript", "Flask", "SQLAlchemy", "Turso", "Cloudflare Tunnel"],
    status: "personal",
    date: "2024",
  },
  {
    title: "Honotan",
    description:
      "Monorepo starter combining Hono (API) and TanStack Start (web), built with Bun for fast iterations—useful as a boilerplate for modern fullstack apps.",
    technologies: ["Bun", "Hono", "TanStack Start", "Drizzle ORM", "Redis", "BullMQ", "Postgres"],
    github: "https://github.com/rifkyputra/honotan",
    status: "personal",
    date: "2024",
  },
  {
    title: "iSAFE BIB",
    description:
      "I was part of the team that rewrote this mine safety app from React Native to Flutter. It supported offline work and data sync for 500+ daily users at remote sites.",
    technologies: ["Flutter", "Offline Sync", "SQLite"],
    status: "proprietary",
    date: "2020-2023",
  },
  {
    title: "Jakarta Eye Center Apps",
    description:
      "Led Discovery Phases for new feature sets, implementing robust API integrations and asynchronous payment processing. Increased user retention and customer satisfaction.",
    technologies: ["Flutter", "API Integration", "Payment Gateway"],
    status: "proprietary",
    date: "2021-2023",
  },
  {
    title: "SunTerra",
    description:
      "Solar Panel Installation app supporting both Client and Vendor Apps for managing solar panel installations.",
    technologies: ["Flutter"],
    status: "proprietary",
    date: "2020-2023",
  },
  {
    title: "Chat App",
    description: "Real-time chat app over gRPC.",
    technologies: ["gRPC", "Flutter", "Bloc"],
    status: "personal",
    date: "2022",
  },
  {
    title: "Hospital App",
    description: "Hospital management app, freelance project for a client.",
    technologies: ["Flutter", "Bloc"],
    status: "proprietary",
    date: "2022",
  },
  {
    title: "Survey Website",
    description:
      "Survey website for gathering employee feedback (full-time role).",
    technologies: ["React", "TypeScript"],
    status: "proprietary",
    date: "2022",
  },
  {
    title: "sshii",
    description:
      "A bash script to manage multiple SSH keys in the same host, simplifying SSH key configuration and switching.",
    technologies: ["Bash", "SSH"],
    github: "https://github.com/rifkyputra/sshii",
    status: "community",
    date: "2020",
  },
];
