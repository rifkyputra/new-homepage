<script lang="ts">
  import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "@lucide/svelte";
  import ContactForm from "$lib/components/ContactForm.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import photo from "$lib/assets/photo.webp";
  import { caseStudies } from "$lib/data/caseStudies";
  import { experience } from "$lib/data/experience";
  import { formatDate } from "$lib/blog";
  import { site } from "$lib/site";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const facts = [
    { value: "6+ yrs", label: "shipping production software since 2020" },
    { value: "SG · ID", label: "remote for Singapore teams, onsite in Jakarta" },
    { value: "500+", label: "daily users on an offline-first field app" },
    { value: "64★", label: "on postlab, an open-source server TUI" },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: site.url + "/",
    },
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

  const isExternal = (href: string) => href.startsWith("http");
</script>

<Seo {jsonLd} />

<!-- Hero -->
<section class="border-b border-line">
  <div class="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-28">
    <div class="reveal order-2 lg:order-1">
      <p class="eyebrow">{site.title} · AI R&amp;D at Micromeet</p>
      <h1 class="mt-4 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
        I build production software, end to end.
      </h1>
      <p class="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        I'm Rifky, a full-stack engineer in Indonesia. At Micromeet I build AI tools that help doctors and
        hospital admin teams get through work faster. On my own time I build infrastructure in Rust and
        measure it before I make claims about it.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#work" class="btn btn-primary">See selected work <ArrowRight class="h-4 w-4" /></a>
        <a href={site.resume} class="btn btn-secondary"><Download class="h-4 w-4" /> Résumé</a>
      </div>
      <div class="mt-6 flex items-center gap-1 -ml-3">
        <a href={site.social.github} class="btn btn-ghost !px-3" aria-label="GitHub" target="_blank" rel="me noopener"><Github class="h-5 w-5" /></a>
        <a href={site.social.linkedin} class="btn btn-ghost !px-3" aria-label="LinkedIn" target="_blank" rel="me noopener"><Linkedin class="h-5 w-5" /></a>
        <a href="mailto:{site.email}" class="btn btn-ghost !px-3" aria-label="Email"><Mail class="h-5 w-5" /></a>
      </div>
    </div>
    <div class="reveal order-1 lg:order-2">
      <img
        src={photo}
        alt="Portrait of Rifky Adni Putra"
        width="480"
        height="433"
        class="h-24 w-24 rounded-full border border-line object-cover sm:h-32 sm:w-32 lg:h-72 lg:w-72"
        fetchpriority="high"
      />
    </div>
  </div>

  <div class="container-page pb-12 sm:pb-16">
    <dl class="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {#each facts as fact}
        <div class="bg-bg p-4 sm:p-5">
          <dt class="sr-only">{fact.label}</dt>
          <dd class="font-mono text-xl font-semibold text-fg sm:text-2xl">{fact.value}</dd>
          <dd class="mt-1 text-sm leading-snug text-muted">{fact.label}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<!-- Selected work -->
<section id="work" class="border-b border-line py-16 sm:py-24">
  <div class="container-page">
    <div class="max-w-2xl">
      <p class="eyebrow">Selected work</p>
      <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Case studies</h2>
      <p class="mt-4 text-muted">
        The problem, what I built, and what came out of it. Numbers are measured, and the caveats stay in.
      </p>
    </div>

    <div class="mt-12 space-y-8 sm:space-y-10">
      {#each caseStudies as cs, i}
        <article class="card overflow-hidden" aria-labelledby="cs-{cs.slug}">
          <div class="grid {cs.image ? 'lg:grid-cols-[1.1fr_1fr]' : ''}">
            <div class="p-6 sm:p-8 {cs.image && i % 2 === 1 ? 'lg:order-2' : ''}">
              <p class="font-mono text-xs text-subtle">{cs.kind}</p>
              <h3 id="cs-{cs.slug}" class="mt-2 text-2xl font-bold sm:text-3xl">{cs.title}</h3>
              <p class="mt-3 text-base leading-relaxed text-fg/90 sm:text-lg">{cs.summary}</p>

              <div class="mt-6 grid gap-6 {cs.image ? '' : 'md:grid-cols-3'}">
                <div>
                  <h4 class="text-sm font-semibold text-fg">Problem</h4>
                  <p class="mt-2 text-sm leading-relaxed text-muted">{cs.problem}</p>
                </div>
                <div>
                  <h4 class="text-sm font-semibold text-fg">What I built</h4>
                  <ul class="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                    {#each cs.built as item}
                      <li class="flex gap-2"><span aria-hidden="true" class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>{item}</li>
                    {/each}
                  </ul>
                </div>
                <div>
                  <h4 class="text-sm font-semibold text-fg">Outcome</h4>
                  <ul class="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                    {#each cs.result as item}
                      <li class="flex gap-2"><span aria-hidden="true" class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>{item}</li>
                    {/each}
                  </ul>
                </div>
              </div>

              <div class="mt-6 flex flex-wrap gap-2">
                {#each cs.stack as tech}<span class="tag">{tech}</span>{/each}
              </div>

              {#if cs.links.length}
                <div class="mt-6 flex flex-wrap gap-3">
                  {#each cs.links as link, j}
                    <a
                      href={link.href}
                      class="btn {j === 0 ? 'btn-primary' : 'btn-secondary'}"
                      target={isExternal(link.href) ? "_blank" : undefined}
                      rel={isExternal(link.href) ? "noopener" : undefined}
                    >
                      {link.label}
                      {#if isExternal(link.href)}<ArrowUpRight class="h-4 w-4" />{:else}<ArrowRight class="h-4 w-4" />{/if}
                    </a>
                  {/each}
                </div>
              {:else}
                <p class="mt-6 font-mono text-xs text-subtle">Private codebase, walkthrough on request.</p>
              {/if}
            </div>

            {#if cs.image}
              <div class="flex items-center border-t border-line bg-surface-2 p-4 sm:p-6 lg:border-t-0 {i % 2 === 1 ? 'lg:order-1 lg:border-r' : 'lg:border-l'}">
                <img src={cs.image.src} alt={cs.image.alt} loading="lazy" class="h-auto w-full rounded-lg {cs.image.light ? 'bg-white p-2 sm:p-3' : ''}" />
              </div>
            {/if}
          </div>
        </article>
      {/each}
    </div>

    <div class="mt-10">
      <a href="/my-projects" class="btn btn-secondary">All projects <ArrowRight class="h-4 w-4" /></a>
    </div>
  </div>
</section>

<!-- Experience -->
<section id="experience" class="border-b border-line py-16 sm:py-24">
  <div class="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
    <div>
      <p class="eyebrow">Experience</p>
      <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Where I've worked</h2>
      <p class="mt-4 text-muted">Healthcare, government, HR tech, field services and mining, in Indonesia and Singapore.</p>
      <a href={site.resume} class="btn btn-secondary mt-6"><Download class="h-4 w-4" /> Full résumé (PDF)</a>
    </div>
    <ol class="relative space-y-8 border-l border-line pl-6 sm:pl-8">
      {#each experience as job}
        <li class="relative">
          <span aria-hidden="true" class="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-line-strong sm:-left-[37px]"></span>
          <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <div>
              <h3 class="font-semibold text-fg">{job.role}</h3>
              <p class="text-sm text-muted">{job.company} · {job.place}</p>
            </div>
            <p class="shrink-0 font-mono text-xs text-subtle">{job.period}</p>
          </div>
          <ul class="mt-2 space-y-1 text-sm leading-relaxed text-muted">
            {#each job.highlights as h}<li>{h}</li>{/each}
          </ul>
        </li>
      {/each}
    </ol>
  </div>
</section>

<!-- Writing -->
<section class="border-b border-line py-16 sm:py-24">
  <div class="container-page">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="eyebrow">Writing</p>
        <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Recent posts</h2>
      </div>
      <a href="/blog" class="btn btn-ghost">All posts <ArrowRight class="h-4 w-4" /></a>
    </div>
    <ul class="mt-8 divide-y divide-line border-y border-line">
      {#each data.posts as post}
        <li>
          <a href="/blog/{post.slug}" class="group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-8">
            <time datetime={post.metadata.date} class="shrink-0 font-mono text-xs text-subtle sm:w-36">{formatDate(post.metadata.date)}</time>
            <span>
              <span class="font-semibold text-fg group-hover:text-accent">{post.metadata.title}</span>
              <span class="mt-1 line-clamp-2 block text-sm text-muted">{post.metadata.excerpt}</span>
            </span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>

<!-- Contact -->
<section id="contact" class="py-16 sm:py-24">
  <div class="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
    <div>
      <p class="eyebrow">Contact</p>
      <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Get in touch</h2>
      <p class="mt-4 text-muted">
        Roles, collaborations, or questions about something I wrote. The form goes straight to my inbox, or email me at
        <a class="text-link" href="mailto:{site.email}">{site.email}</a>.
      </p>
    </div>
    <ContactForm />
  </div>
</section>
