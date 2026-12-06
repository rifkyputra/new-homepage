export interface CaseStudy {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  problem: string;
  built: string[];
  result: string[];
  stack: string[];
  image?: { src: string; alt: string; light?: boolean };
  links: { label: string; href: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "kuadrat",
    title: "kuadrat",
    kind: "Open source · Infrastructure",
    summary: "A single-host deploy daemon that lets systemd do the supervising, so a small VPS doesn't spend its RAM on Docker.",
    problem:
      "Docker costs 140 MB of RAM before the first container runs, about 14% of a 1 GB VPS. The Podman Quadlet tools that avoid that cost each cover only one piece of the deploy loop.",
    built: [
      "A six-stage deploy loop (detect, build, secrets, apply, route, healthcheck) with automatic reverse rollback from the failing stage",
      "Crash recovery: an idempotent reconcile on boot rolls back anything left in flight",
      "A daemon with a web UI, SSE event stream, webhook and an MCP surface so an AI agent consumes the same events",
      "A core with no network or host access, so the whole loop is tested without root or Podman",
    ],
    result: [
      "10 containers: 25 MB of supervisor RAM vs 334 MB on Docker (RSS, method published)",
      "Throughput showed no difference, and the post says so",
    ],
    stack: ["Rust", "systemd", "Podman Quadlet", "Caddy", "MCP"],
    image: { src: "/blog/kuadrat/benchmark.svg", alt: "Bar chart: supervisor RAM for Docker vs kuadrat as containers increase", light: true },
    links: [
      { label: "Read the write-up", href: "/blog/kuadrat" },
      { label: "Code", href: "https://github.com/rifkyputra/kuadrat" },
    ],
  },
  {
    slug: "indokorpus",
    title: "Indokorpus",
    kind: "Product · Language data",
    summary: "An Indonesian-language library of public-domain books and transcripts, with a research agent that answers from the corpus.",
    problem: "Indonesian public-domain text is scattered and uneven in quality, which makes it hard to read, cite or use for retrieval.",
    built: [
      "A corpus library with an editorial review queue before texts are published",
      "A RAG research agent that answers questions from the reviewed corpus",
    ],
    result: ["Live and public"],
    stack: ["TypeScript", "PostgreSQL", "RAG"],
    links: [{ label: "Live site", href: "https://indokorpus.withdevlyn.com/" }],
  },
  {
    slug: "postlab",
    title: "postlab",
    kind: "Open source · Developer tools",
    summary: "A terminal UI that manages a bare-metal or homelab server from the machine itself, as one Rust binary.",
    problem:
      "Running your own server means juggling SSH sessions, package-manager commands, firewall rules and config files, each with its own syntax and its own way to break things.",
    built: [
      "Nine screens covering packages, security audits with one-click fixes, firewall, Caddy and Cloudflare tunnels, Docker or Podman, systemd services, users, swap and disks",
      "Non-blocking operations: installs run in a background queue while the UI stays responsive",
      "A timestamped .bak backup before every destructive config change",
      "An agent screen for chatting with a coding agent, with its tool log, scheduled tasks and skills",
    ],
    result: ["64 GitHub stars, CI on every build, Linux and macOS"],
    stack: ["Rust", "TUI", "systemd", "Docker", "Podman"],
    links: [
      { label: "Code", href: "https://github.com/rifkyputra/postlab" },
      { label: "Read the post", href: "/blog/postlab" },
    ],
  },
  {
    slug: "devlyn",
    title: "Devlyn",
    kind: "Product · SaaS",
    summary: "Formula management for anyone who makes things from recipes, from home kitchens to factories.",
    problem:
      "Small producers in F&B, cosmetics and pharmaceuticals keep recipes, ingredient costs and compliance documents in spreadsheets that drift apart.",
    built: [
      "Recipe and formula management with automatic cost calculation",
      "Inventory and compliance documentation tied to the same formulas",
    ],
    result: ["Live and public at withdevlyn.com"],
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Cloudflare"],
    links: [{ label: "Live site", href: "https://withdevlyn.com" }],
  },
];
