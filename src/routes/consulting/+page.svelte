<script lang="ts">
  import { ArrowRight, ArrowUpRight, Calendar, Mail } from "@lucide/svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { site } from "$lib/site";

  const isExternal = (href: string) => href.startsWith("http");

  const offers = [
    {
      id: "llm",
      eyebrow: "LLM features",
      title: "Add an LLM feature to your app",
      pitch:
        "Summarising records, pulling fields out of PDFs, answering questions from your own documents. These features look finished in a demo and break on real inputs. I start by collecting real inputs and the answers you expect, then score every prompt or model change against that set before it ships.",
      forWho: "Teams with a working product and one AI feature in mind, or one already live that gives wrong answers.",
      deliverables: [
        "A test set built from your real inputs, with a score for every prompt or model change",
        "A model and provider pick, with the cost per request worked out",
        "The feature built in your stack, or a design your team can build from",
        "Handling for personal data and for questions the model should refuse",
      ],
      proof: [
        { label: "LLM tools for doctors at Micromeet", href: "/#experience" },
        { label: "Indokorpus: an agent that answers from its own corpus", href: "https://indokorpus.withdevlyn.com/" },
      ],
    },
    {
      id: "infra",
      eyebrow: "Infrastructure",
      title: "Low-cost infrastructure: setup or audit",
      pitch:
        "Most small apps don't need Kubernetes, a managed database and three environments on day one. Docker alone takes about 140 MB of RAM before your first container starts, a seventh of a 1 GB VPS. I wrote kuadrat to run containers under systemd instead, and I bring the same habit to your stack: measure what you use, then pay for that.",
      forWho: "Startups and small teams whose cloud bill grew faster than their traffic, or who still deploy by SSH-ing in by hand.",
      deliverables: [
        "A review of your bill and setup, with each saving priced",
        "A server sized to your real load, on a VPS or Cloudflare",
        "Push-to-deploy with automatic TLS and one-command rollback",
        "Backups we restore together before handover, and an alert when the app goes down",
        "A runbook for whoever is on call after I leave",
      ],
      proof: [
        { label: "kuadrat: deploys on systemd", href: "/blog/kuadrat" },
        { label: "My Docker deployment strategy", href: "/blog/deployment" },
        { label: "postlab: server manager TUI", href: "/blog/postlab" },
      ],
    },
  ];

  const steps = [
    { title: "Book a 30-minute call", detail: "Tell me what you want to build or fix. If someone else would do it better or cheaper, I'll tell you." },
    { title: "Get a written scope and one price", detail: "Deliverables, timeline and a fixed price, agreed before any work starts." },
    { title: "Build, then hand over", detail: "You get the code, the docs and a recorded walkthrough of how it runs." },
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
  description="Rifky Adni Putra helps teams add an LLM feature that holds up on real inputs, and run their app on lean, low-cost infrastructure. Book a 30-minute call."
  {jsonLd}
/>

<div class="container-page py-12 sm:py-16">
  <header class="max-w-3xl">
    <p class="eyebrow">Consulting</p>
    <h1 class="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">Add AI to your app. Keep the server bill small.</h1>
    <p class="mt-5 text-lg text-muted">
      I'm Rifky, a full-stack engineer. At Micromeet I build the LLM tools doctors and hospital admin teams work with,
      and I run my own projects on single small servers. I work remotely with a few clients at a time, in English or
      Bahasa Indonesia.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a href={site.booking} class="btn btn-primary" target={isExternal(site.booking) ? "_blank" : undefined} rel="noopener">
        <Calendar class="h-4 w-4" /> Book a 30-minute call
      </a>
      <a href="#offers" class="btn btn-secondary">See the two offers <ArrowRight class="h-4 w-4" /></a>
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
    <h2 class="mt-3 text-3xl font-bold sm:text-4xl">From first call to handover</h2>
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
      <p class="mt-3 text-muted">Describe the problem on the call and we'll work out which fits. You can also email me at <a class="text-link" href="mailto:{site.email}">{site.email}</a>.</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <a href={site.booking} class="btn btn-primary" target={isExternal(site.booking) ? "_blank" : undefined} rel="noopener">
        <Calendar class="h-4 w-4" /> Book a call
      </a>
      <a href="mailto:{site.email}" class="btn btn-ghost"><Mail class="h-4 w-4" /> Email</a>
    </div>
  </section>
</div>
