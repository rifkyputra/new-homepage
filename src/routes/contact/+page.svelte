<script lang="ts">
  import { ArrowUpRight, Download, Github, Linkedin, Mail, Twitter } from "@lucide/svelte";
  import ContactForm from "$lib/components/ContactForm.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { site } from "$lib/site";

  const links = [
    { name: "Email", handle: site.email, href: `mailto:${site.email}`, icon: Mail },
    { name: "LinkedIn", handle: "in/rifptra", href: site.social.linkedin, icon: Linkedin },
    { name: "GitHub", handle: "rifkyputra", href: site.social.github, icon: Github },
    { name: "X", handle: "@0xrkyy", href: site.social.x, icon: Twitter },
  ];
</script>

<Seo title="Contact" description="Contact Rifky Adni Putra by email, LinkedIn or the contact form, or download the résumé." />

<div class="container-page py-12 sm:py-16">
  <header class="max-w-2xl">
    <p class="eyebrow">Contact</p>
    <h1 class="mt-3 text-4xl font-bold sm:text-5xl">Let's talk</h1>
    <p class="mt-4 text-lg text-muted">
      For roles, collaborations, or a question about something I built or wrote. Email is the fastest way to reach me.
    </p>
  </header>

  <div class="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
    <div class="space-y-8">
      <ul class="divide-y divide-line border-y border-line">
        {#each links as link}
          <li>
            <a
              href={link.href}
              class="group flex min-h-16 items-center gap-4 py-3"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "me noopener" : undefined}
            >
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-muted group-hover:text-accent">
                <link.icon class="h-5 w-5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-sm font-semibold text-fg">{link.name}</span>
                <span class="block truncate text-sm text-muted">{link.handle}</span>
              </span>
              <ArrowUpRight class="h-4 w-4 shrink-0 text-subtle group-hover:text-fg" />
            </a>
          </li>
        {/each}
      </ul>

      <a href={site.resume} class="card card-hover flex items-center gap-4 p-5">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Download class="h-5 w-5" />
        </span>
        <span>
          <span class="block text-sm font-semibold">Résumé</span>
          <span class="block text-sm text-muted">PDF</span>
        </span>
      </a>
    </div>

    <div>
      <h2 class="text-xl font-semibold">Send a message</h2>
      <p class="mt-2 text-sm text-muted">It goes straight to my inbox.</p>
      <ContactForm class="mt-6" />
    </div>
  </div>
</div>
