<script lang="ts">
  import "@fontsource-variable/manrope";
  import { tick } from "svelte";
  import { ArrowDown, ArrowUpRight, Mail, MapPin, Menu, X } from "@lucide/svelte";
  import Portrait from "$lib/components/Portrait.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import photo from "$lib/assets/photo.webp";
  import mcu from "$lib/assets/mcu-copilot.svg";
  import devlyn from "$lib/assets/devlyn.svg";
  import { caseStudies } from "$lib/data/caseStudies";
  import { experience } from "$lib/data/experience";
  import { site } from "$lib/site";
  import type { PageData } from "./$types";
  let { data }: { data: PageData } = $props();
  let servings = $state(1);
  const ingredients = 6000;
  const labour = 1500;
  const batchCost = $derived(servings * (ingredients + labour));
  const rupiah = (cost: number) => "Rp " + cost.toLocaleString("en-US");
  const postDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url + "/" },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      url: site.url + "/",
      image: site.url + photo,
      jobTitle: site.title,
      description: site.description,
      worksFor: { "@type": "Organization", name: experience[0].company },
      sameAs: Object.values(site.social),
    },
  ];
  let menuOpen = $state(false);
  let menu: HTMLButtonElement;
  let nav: HTMLElement;
  async function toggleMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      await tick();
      nav.querySelector("a")?.focus();
    }
  }
  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && menuOpen) {
      menuOpen = false;
      menu.focus();
    }
  }
</script>

<Seo {jsonLd} />
<svelte:window onkeydown={onKeydown} />
<div class="site" id="top">
  <div class="wrap">
    <a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>
    <header class="bar">
      <a class="brand" href="#top">
        <svg class="mark" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
          <path d="M2 4h21a10 10 0 0 1 3 19.5L34 33H23L12 19h10a3.5 3.5 0 0 0 0-7H2zM2 16h7v17H2z" />
        </svg>
        {site.name}
      </a>
      <nav id="nav" aria-label="Main" class:show={menuOpen} bind:this={nav}>
        {#each ["Work", "Experience", "Writing", "Contact"] as label}
          <a href={"#" + label.toLowerCase()} onclick={() => (menuOpen = false)}>
            {label}
          </a>
        {/each}
      </nav>
      <a class="cta resume" href={site.resume}>Résumé <ArrowUpRight size={16} /></a>
      <button
        class="menu"
        bind:this={menu}
        aria-controls="nav"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onclick={toggleMenu}
      >
        {#if menuOpen}<X />{:else}<Menu />{/if}
      </button>
    </header>
    <main id="main">
      <section class="hero">
        <div>
          <div class="kicker">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
            </svg>
            {site.title}
          </div>
          <h1>
            I build AI into the <span>way people work.</span>
          </h1>
          <p class="intro">
            I’m Rifky, a full-stack engineer in Indonesia. At Micromeet, I help build MCU CoPilot, which
            drafts medical check-up reports for doctors to review. I also built Devlyn to help food businesses
            develop recipes with AI and calculate costs per serving.
          </p>
          <div class="actions">
            <a class="cta primary" href="#work">Explore my work <ArrowDown size={19} /></a>
            <a class="cta" href="#contact">Work with me <Mail size={18} /></a>
          </div>
        </div>
        <figure class="portrait">
          <Portrait />
          <figcaption class="location"><MapPin size={16} /> Jakarta, Indonesia</figcaption>
        </figure>
      </section>
      <dl class="facts">
        <div>
          <dt>6+ yrs</dt>
          <dd>With teams in Indonesia and Singapore</dd>
        </div>
        <div>
          <dt>100k+</dt>
          <dd>Rows per recoverable Excel import</dd>
        </div>
        <div>
          <dt>500+</dt>
          <dd>Daily users on an offline safety app</dd>
        </div>
      </dl>
      <section id="work" class="section">
        <div class="row">
          <h2>Selected work</h2>
          <a class="more" href="/my-projects">All projects <ArrowUpRight size={17} /></a>
        </div>
        <div class="featured">
          <article class="feature">
            <img
              class="poster"
              src={mcu}
              alt="Illustration of exam results linked to a report for review"
              width="520"
              height="282"
            />
            <div class="label">Micromeet · Occupational health</div>
            <h3>MCU CoPilot</h3>
            <p>
              A driver and an office worker can have identical vision test results. I build tools that help
              doctors review those results in the context of each person’s job.
            </p>
            <details>
              <summary>What if a required test result is missing?</summary>
              <div class="example">
                <b>A gap in the driver’s record</b>
                <p>
                  Suppose a clinic requires a vision test for drivers, but the result is missing. I built
                  checks that stop the system from suggesting whether the driver is fit for work until that
                  result is available.
                </p>
                <p>
                  I also worked on the review queue. It shows staff which results are missing and lets doctors
                  trace flagged cases back to the underlying measurements.
                </p>
                <p>
                  Once the results are in, the doctor checks the AI draft against the evidence and the demands
                  of the job. The doctor makes the final decision.
                </p>
                <a
                  class="more"
                  href="https://www.micromeet.ai/en/answers/what-ai-helps-with-occupational-health-mcu-in-indonesia"
                >
                  How occupational review works <ArrowUpRight size={17} />
                </a>
              </div>
            </details>
          </article>
          <article class="feature">
            <img
              class="poster"
              src={devlyn}
              alt="Illustration of a matcha latte and its recipe quantities"
              width="520"
              height="282"
            />
            <div class="label">Personal product · Food &amp; beverage</div>
            <h3>Devlyn</h3>
            <p>
              I built an AI assistant that helps producers draft and refine recipes. Devlyn uses their
              ingredient prices and labour costs to calculate the cost per serving.
            </p>
            <details>
              <summary>Try a batch calculation</summary>
              <div class="example">
                <b>Matcha latte · Example costs</b>
                <p>
                  {rupiah(ingredients)} in ingredients and {rupiah(labour)} in labour per serving. Choose a batch
                  size.
                </p>
                <div class="costs" role="group" aria-label="Servings">
                  {#each [1, 10, 25] as size}<button
                      aria-pressed={size === servings}
                      onclick={() => (servings = size)}
                    >
                      {size}
                    </button>{/each}
                </div>
                <output>{rupiah(batchCost)} for {servings} {servings === 1 ? "serving" : "servings"}</output>
                <a class="more" href="https://withdevlyn.com/">Visit Devlyn <ArrowUpRight size={17} /></a>
              </div>
            </details>
          </article>
        </div>
        <div class="other">
          {#each caseStudies as project}<a class="project" href={project.href}>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ArrowUpRight size={17} />
            </a>{/each}
        </div>
      </section>
      <section id="experience" class="section">
        <div class="row">
          <h2>Experience</h2>
          <a class="more" href={site.resume}>Full résumé <ArrowUpRight size={17} /></a>
        </div>
        <ol class="history">
          {#each experience as job}
            <li>
              <span class="period">{job.period}</span>
              <div>
                <h3>{job.company} · {job.role}</h3>
                <p>{job.summary}</p>
              </div>
            </li>
          {/each}
        </ol>
      </section>
      <section id="writing" class="section">
        <div class="row">
          <h2>Writing</h2>
          <a class="more" href="/blog">All posts <ArrowUpRight size={17} /></a>
        </div>
        {#each data.posts as post}<a class="post" href="/blog/{post.slug}">
            <time datetime={post.metadata.date}>{postDate.format(new Date(post.metadata.date))}</time>
            <b>{post.metadata.title}</b>
            <ArrowUpRight size={17} />
          </a>{/each}
      </section>
      <section class="contact" id="contact">
        <div>
          <h2>Work with me</h2>
          <p>
            Hiring an engineer or exploring an AI feature? Tell me what your team does today and where it gets
            stuck.
          </p>
        </div>
        <div class="actions">
          <a class="cta primary" href="mailto:{site.email}?subject=Engineering%20role">
            Discuss a role <Mail size={18} />
          </a>
          <a class="cta" href="/consulting">Consulting <ArrowUpRight size={17} /></a>
        </div>
      </section>
    </main>
    <footer>
      <span>© {new Date().getFullYear()} {site.name}</span>
      <div class="links">
        <a href={site.social.github} rel="me">GitHub</a>
        <a href={site.social.linkedin} rel="me">LinkedIn</a>
        <a href="mailto:{site.email}">Email</a>
        <a href="#top">Top ↑</a>
      </div>
    </footer>
  </div>
</div>

<style>
  button,
  summary {
    cursor: pointer;
  }
  a,
  button,
  summary {
    touch-action: manipulation;
  }
  .site {
    --ink: #0e100f;
    --paper: #f1f3ee;
    --soft: #b2b8b2;
    --dim: #9fa69f;
    --line: #303430;
    --lime: #b5f477;
    --panel: #171a18;
    --gutter: clamp(20px, 6vw, 88px);
    --small: 14px;
    --title: clamp(30px, 3.6vw, 44px);
    --curve: 16px;
    background: var(--ink);
    color: var(--paper);
    font:
      16px/1.6 "Manrope Variable",
      Arial,
      sans-serif;
    min-height: 100dvh;
  }
  .wrap {
    max-width: 1168px;
    width: calc(100% - 2 * var(--gutter));
    margin: auto;
  }
  .bar,
  .brand,
  nav,
  .row,
  .actions,
  .cta,
  .kicker,
  .label,
  .more,
  footer,
  .links {
    display: flex;
    align-items: center;
  }
  .bar,
  .row,
  footer {
    justify-content: space-between;
  }
  .bar {
    min-height: 88px;
    border-bottom: 1px solid var(--line);
    gap: 16px;
  }
  .brand {
    gap: 12px;
    font-weight: 800;
    letter-spacing: -0.04em;
    font-size: 19px;
    white-space: nowrap;
  }
  .mark {
    width: 32px;
    height: 32px;
    color: var(--lime);
  }
  nav {
    gap: 32px;
  }
  .bar nav {
    margin-left: auto;
    margin-right: 24px;
  }
  nav a,
  footer a,
  .more {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--soft);
    font-size: var(--small);
    font-weight: 600;
    min-height: 44px;
  }
  .menu {
    display: none;
  }
  a:hover,
  button:hover,
  summary:hover {
    color: var(--lime);
  }
  .cta {
    justify-content: center;
    gap: 12px;
    border: 1px solid #515851;
    font-size: var(--small);
    font-weight: 750;
    border-radius: 8px;
    min-height: 48px;
    padding: 0 20px;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }
  .cta:hover {
    border-color: var(--lime);
  }
  .cta:active,
  button:active {
    transform: scale(0.98);
  }
  .resume {
    padding: 0 16px;
    min-height: 44px;
  }
  .primary {
    background: var(--lime);
    border-color: var(--lime);
    color: var(--ink);
  }
  .primary:hover {
    background: #ccffa0;
    color: var(--ink);
  }
  .hero {
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    gap: 4%;
    padding-block: clamp(56px, 6.8vw, 88px);
    align-items: center;
  }
  .kicker,
  .label {
    gap: 10px;
    font-size: var(--small);
    font-weight: 650;
    color: var(--lime);
  }
  .kicker svg {
    width: 20px;
    height: 20px;
  }
  .kicker {
    font-size: 16px;
  }
  h1,
  h2,
  h3 {
    text-wrap: initial;
    line-height: 1.1;
    font-weight: 750;
    letter-spacing: -0.055em;
  }
  h1 {
    font-size: clamp(38px, 5.85vw, 78px);
    line-height: 1.055;
    letter-spacing: -0.061em;
    margin: 20px 0 24px;
  }
  h1 span {
    display: block;
  }
  .intro {
    font-size: clamp(16px, 1.45vw, 19px);
    max-width: 53ch;
    line-height: 1.65;
    color: var(--soft);
    text-wrap: pretty;
  }
  .actions {
    margin-top: 32px;
    gap: 12px;
    flex-wrap: wrap;
  }
  .portrait {
    position: relative;
    max-width: 424px;
    width: 100%;
    justify-self: end;
  }
  .location {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: var(--soft);
    font-size: var(--small);
    margin-top: 12px;
  }
  .facts {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-block: 1px solid var(--line);
    padding: 28px 0;
  }
  .facts > div {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-left: clamp(16px, 3.5vw, 48px);
    border-left: 1px solid var(--line);
  }
  .facts > div:first-child {
    padding-left: 0;
    border: 0;
  }
  .facts dt {
    font-size: clamp(30px, 3.1vw, 42px);
    font-weight: 700;
    letter-spacing: -0.055em;
    line-height: 1.25;
  }
  .facts dd {
    color: var(--soft);
    font-size: var(--small);
    max-width: 17ch;
    line-height: 1.45;
  }
  .section {
    scroll-margin-top: 0;
    padding-top: clamp(56px, 7vw, 96px);
  }
  .row {
    gap: 16px;
    margin-bottom: 32px;
  }
  h2 {
    font-size: var(--title);
  }
  h3 {
    font-size: clamp(24px, 2.2vw, 32px);
  }
  .more {
    color: var(--paper);
    flex-shrink: 0;
  }
  .featured {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  .poster {
    display: block;
    width: 100%;
    border-radius: var(--curve);
    height: auto;
  }
  .label {
    margin-top: 24px;
    font-size: var(--small);
  }
  .feature h3 {
    margin: 8px 0 12px;
  }
  .feature p,
  .project p,
  .history p,
  .contact p {
    color: var(--soft);
    text-wrap: pretty;
  }
  .feature p {
    max-width: 48ch;
  }
  .feature summary {
    display: flex;
    align-items: center;
    gap: 8px;
    list-style: none;
    font-size: var(--small);
    font-weight: 700;
    min-height: 48px;
    margin-top: 8px;
  }
  .feature summary::-webkit-details-marker {
    display: none;
  }
  summary:after {
    content: "+";
    font-size: 20px;
    color: var(--lime);
  }
  details[open] summary:after {
    content: "−";
  }
  .example {
    background: var(--panel);
    padding: 20px;
    border-radius: 12px;
    font-size: var(--small);
  }
  .example p {
    margin-top: 8px;
  }
  .example .more {
    color: var(--lime);
    margin-top: 8px;
  }
  .costs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: 12px 0;
  }
  .costs button {
    min-width: 64px;
    border: 1px solid #687068;
    min-height: 44px;
    border-radius: 8px;
  }
  .costs [aria-pressed="true"] {
    background: var(--lime);
    color: var(--ink);
  }
  output {
    display: block;
    font-size: 18px;
    font-weight: 700;
  }
  .other {
    margin-top: 40px;
  }
  .project,
  .history li,
  .post {
    display: grid;
    grid-template-columns: 1fr 2.2fr auto;
    align-items: center;
    gap: 24px;
    padding: 24px 0;
    border-top: 1px solid var(--line);
  }
  .project h3,
  .history h3,
  .post b {
    font-size: 20px;
    letter-spacing: -0.035em;
  }
  .project :global(svg),
  .post :global(svg) {
    color: var(--dim);
  }
  .project:hover :global(svg),
  .post:hover :global(svg) {
    color: var(--lime);
  }
  .history li {
    align-items: baseline;
    grid-template-columns: 1fr 2.2fr;
  }
  .period,
  .post time {
    font-size: var(--small);
    color: var(--dim);
    font-variant-numeric: tabular-nums;
  }
  .history p {
    margin-top: 8px;
  }
  .post b {
    font-weight: 650;
  }
  .contact {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    margin-top: 80px;
    padding: 56px 0;
    border-top: 1px solid var(--line);
  }
  .contact p {
    margin-top: 16px;
    max-width: 42ch;
  }
  .contact h2 {
    font-size: clamp(40px, 5vw, 64px);
  }
  .contact .actions {
    justify-content: flex-end;
    margin-top: 0;
    align-content: center;
  }
  footer {
    border-top: 1px solid var(--line);
    padding: 24px 0;
    color: var(--dim);
    font-size: var(--small);
    gap: 12px;
    flex-wrap: wrap;
  }
  .links {
    gap: 24px;
  }
  @media (max-width: 1023px) {
    .site {
      --gutter: 5vw;
    }
    .bar nav {
      margin-right: 0;
      gap: 20px;
    }
    .facts > div {
      flex-direction: column;
      align-items: start;
      gap: 4px;
    }
    .facts dd {
      max-width: 22ch;
    }
    .contact {
      grid-template-columns: 1fr;
    }
    .contact .actions {
      justify-content: flex-start;
    }
    .hero {
      gap: 2%;
    }
    .featured {
      gap: 20px;
    }
    .history li,
    .post,
    .project {
      gap: 16px;
    }
    .hero .cta {
      padding: 0 16px;
    }
  }
  @media (max-width: 799px) {
    .site {
      --gutter: 24px;
    }
    .bar {
      flex-wrap: wrap;
      gap: 12px;
      min-height: 76px;
      padding-block: 12px;
    }
    .menu {
      display: grid;
      place-items: center;
      min-width: 44px;
      height: 44px;
    }
    .resume {
      margin-left: auto;
    }
    .bar nav {
      order: 4;
      width: 100%;
      display: none;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .bar nav.show {
      display: flex;
    }
    .hero {
      padding: 48px 0;
    }
    .intro {
      font-size: 16px;
    }
    .actions {
      gap: 8px;
    }
    .hero .cta {
      padding: 0 12px;
      gap: 8px;
    }
    .facts dd {
      max-width: 18ch;
    }
    .post {
      grid-template-columns: 120px 1fr auto;
    }
    .project {
      grid-template-columns: 128px 1fr auto;
    }
    .row {
      margin-bottom: 24px;
    }
  }
  @media (max-width: 679px) {
    .site {
      --gutter: clamp(16px, 5.3vw, 28px);
    }
    .brand {
      font-size: 16px;
      gap: 8px;
    }
    .mark {
      width: 26px;
      height: 26px;
    }
    .bar {
      min-height: 68px;
      gap: 4px;
    }
    .resume {
      padding: 0 10px;
      gap: 4px;
      min-height: 44px;
      border: 0;
    }
    .hero {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      position: relative;
      padding: 40px 0;
      gap: 0;
    }
    .portrait {
      position: absolute;
      width: 96px;
      right: 0;
      top: 24px;
    }
    .portrait .location {
      display: none;
    }
    .kicker {
      min-height: 64px;
      font-size: 14px;
      gap: 6px;
    }
    .kicker svg {
      width: 16px;
    }
    .hero h1 {
      font-size: clamp(32px, 9.8vw, 62px);
      margin: 28px 0 16px;
    }
    .intro {
      line-height: 1.55;
    }
    .actions {
      margin-top: 24px;
    }
    .hero .cta,
    .contact .cta {
      padding: 0 12px;
      gap: 8px;
      flex: 1;
    }
    .facts {
      padding: 20px 0;
      gap: 8px;
      grid-template-columns: 1fr 1fr 1fr;
    }
    .facts > div {
      border: 0;
      padding-left: 0;
      gap: 8px;
    }
    .facts dt {
      font-size: clamp(24px, 7vw, 32px);
    }
    .facts dd {
      font-size: 12px;
      line-height: 1.4;
      max-width: 14ch;
    }
    .row {
      gap: 8px;
    }
    .row h2 {
      font-size: clamp(24px, 6.9vw, 34px);
    }
    .featured {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .label {
      margin-top: 16px;
    }
    .feature h3 {
      font-size: 26px;
    }
    .more {
      gap: 4px;
    }
    .project,
    .post {
      grid-template-columns: 1fr auto;
      gap: 8px;
    }
    .project p {
      grid-row: 2;
      grid-column: 1 / -1;
    }
    .history li {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .post time {
      grid-column: 1 / -1;
    }
    .contact {
      margin-top: 48px;
      padding-block: 40px;
      gap: 24px;
    }
    .contact .actions {
      justify-content: start;
    }
    .other {
      margin-top: 24px;
    }
    .links {
      gap: 16px;
    }
    footer {
      flex-direction: column-reverse;
      align-items: start;
      gap: 8px;
    }
    .post b,
    .history h3 {
      font-size: 18px;
    }
  }
  @media (max-width: 359px) {
    .brand {
      font-size: 14px;
    }
    .bar {
      gap: 0;
    }
    .hero .cta,
    .contact .cta {
      font-size: 13px;
      padding: 0 8px;
    }
    .hero .cta :global(svg) {
      display: none;
    }
    .portrait {
      width: 80px;
      top: 32px;
    }
    .row {
      flex-wrap: wrap;
    }
    .row .more {
      font-size: 13px;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .cta,
    .more :global(svg),
    .project :global(svg),
    .post :global(svg) {
      transition: transform 0.18s ease-out;
    }
    .more:hover :global(svg),
    .project:hover :global(svg),
    .post:hover :global(svg) {
      transform: translate(2px, -2px);
    }
  }
</style>
