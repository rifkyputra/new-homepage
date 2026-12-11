<script lang="ts">
  import { ArrowRight, ArrowUpRight, Calendar, Mail } from "@lucide/svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { site } from "$lib/site";

  const isExternal = (href: string) => href.startsWith("http");

  const offers = [
    {
      id: "llm",
      eyebrow: "AI",
      title: "LLM feature in your app",
      pitch:
        "You have a product and a use case: summarise records, pull fields out of documents, answer questions over your own data. I help you ship it so it works on real inputs and you know what it costs.",
      forWho: "Product teams and founders adding their first AI feature, or fixing one that is unreliable.",
      deliverables: [
        "Use-case scoping: what the model should and should not do",
        "Model and provider choice with a cost-per-request estimate",
        "Prompt and retrieval design, or a working prototype in your stack",
        "A small evaluation set, so quality is measured instead of guessed",
        "Guardrails for personal data and wrong answers",
      ],
      proof: [
        { label: "AI tools for doctors at Micromeet", href: "/#experience" },
        { label: "Indokorpus research agent", href: "https://indokorpus.withdevlyn.com/" },
      ],
    },
    {
      id: "infra",
      eyebrow: "Infrastructure",
      title: "Low-cost infra setup or audit",
      pitch:
        "Many apps run fine on one well-set-up server. I review what you run and what you pay, then set up a lean stack you can operate yourself.",
      forWho: "Startups, agencies and solo developers whose cloud bill grows faster than their traffic.",
      deliverables: [
        "Audit of your current setup and bill, with a ranked list of savings",
        "A single-VPS or Cloudflare setup sized to your real load",
        "Push-to-deploy with rollback and automatic TLS",
        "Backups you have restored at least once, plus basic monitoring",
        "A written runbook so your team can run it without me",
      ],
      proof: [
        { label: "kuadrat: deploy daemon on systemd", href: "/blog/kuadrat" },
        { label: "My Docker deployment strategy", href: "/blog/deployment" },
        { label: "postlab: server manager TUI", href: "/blog/postlab" },
      ],
    },
  ];

  const steps = [
    { title: "Book a 30-minute call", detail: "Tell me what you want to build or fix. I'll say honestly if I'm the right fit." },
    { title: "Get a fixed quote", detail: "A short written scope with deliverables, timeline and one price. No hourly surprises." },
    { title: "Work and handover", detail: "I build or audit with you, then hand over code, docs and a recorded walkthrough." },
  ];

  const jsonLd = offers.map((o) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: o.title,
    description: o.pitch,
    serviceType: o.eyebrow,
    url: `${site.url}/consulting#${o.id}`,
    areaServed: "Worldwide",
    provider: { "@type": "Person", name: site.name, url: site.url + "/" },
  }));
</script>

<Seo
  title="Consulting: LLM features and low-cost infrastructure"
  description="Hire Rifky Adni Putra to ship an LLM feature in your app, or to set up and audit lean, low-cost infrastructure. Book a 30-minute call."
  {jsonLd}
/>

<div class="container-page py-12 sm:py-16">
  <header class="max-w-3xl">
    <p class="eyebrow">Consulting</p>
    <h1 class="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">Ship an AI feature that works. Run it on infrastructure you can afford.</h1>
    <p class="mt-5 text-lg text-muted">
      I'm a full-stack engineer who builds LLM tools for healthcare at Micromeet and runs my own projects on small,
      cheap servers. I take on a few focused engagements at a time, remote, in English or Bahasa Indonesia.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a href={site.booking} class="btn btn-primary" target={isExternal(site.booking) ? "_blank" : undefined} rel="noopener">
        <Calendar class="h-4 w-4" /> Book a call
      </a>
      <a href="#offers" class="btn btn-secondary">See what I offer <ArrowRight class="h-4 w-4" /></a>
    </div>
  </header>

  <section id="offers" class="mt-16 grid gap-6 lg:grid-cols-2">
    {#each offers as offer (offer.id)}
      <article id={offer.id} class="card flex scroll-mt-24 flex-col p-6 sm:p-8">
        <p class="eyebrow">{offer.eyebrow}</p>
        <h2 class="mt-3 text-2xl font-bold sm:text-3xl">{offer.title}</h2>
        <p class="mt-4 leading-relaxed text-fg/90">{offer.pitch}</p>
        <p class="mt-4 text-sm text-muted"><span class="font-semibold text-fg">For:</span> {offer.forWho}</p>

        <h3 class="mt-6 text-sm font-semibold text-fg">What you get</h3>
        <ul class="mt-2 space-y-2 text-sm leading-relaxed text-muted">
          {#each offer.deliverables as item}
            <li class="flex gap-2"><span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"></span>{item}</li>
          {/each}
        </ul>

        <h3 class="mt-6 text-sm font-semibold text-fg">Where I've done this</h3>
        <ul class="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {#each offer.proof as link}
            <li>
              <a
                href={link.href}
                class="text-link inline-flex items-center gap-1"
                target={isExternal(link.href) ? "_blank" : undefined}
                rel={isExternal(link.href) ? "noopener" : undefined}
              >
                {link.label}{#if isExternal(link.href)}<ArrowUpRight class="h-3.5 w-3.5" />{/if}
              </a>
            </li>
          {/each}
        </ul>

        <div class="mt-auto pt-8">
          <a href={site.booking} class="btn btn-secondary" target={isExternal(site.booking) ? "_blank" : undefined} rel="noopener">
            <Calendar class="h-4 w-4" /> Book a call about this
          </a>
        </div>
      </article>
    {/each}
  </section>

  <section class="mt-20">
    <p class="eyebrow">How it works</p>
    <h2 class="mt-3 text-3xl font-bold sm:text-4xl">Three steps, no long contract</h2>
    <ol class="mt-8 grid gap-6 md:grid-cols-3">
      {#each steps as step, i}
        <li class="card p-6">
          <span class="font-mono text-sm text-accent">0{i + 1}</span>
          <h3 class="mt-2 text-lg font-semibold">{step.title}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
        </li>
      {/each}
    </ol>
  </section>

  <section class="mt-20 card flex flex-col items-start gap-6 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
    <div class="max-w-2xl">
      <h2 class="text-2xl font-bold sm:text-3xl">Not sure which one you need?</h2>
      <p class="mt-3 text-muted">Book the call anyway and describe the problem. Or email me at <a class="text-link" href="mailto:{site.email}">{site.email}</a>.</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <a href={site.booking} class="btn btn-primary" target={isExternal(site.booking) ? "_blank" : undefined} rel="noopener">
        <Calendar class="h-4 w-4" /> Book a call
      </a>
      <a href="mailto:{site.email}" class="btn btn-ghost"><Mail class="h-4 w-4" /> Email</a>
    </div>
  </section>
</div>
