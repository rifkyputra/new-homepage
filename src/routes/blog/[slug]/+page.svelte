<script lang="ts">
  import { ArrowLeft, ArrowUp, Share2, Check } from "@lucide/svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { formatDate } from "$lib/blog";
  import { site } from "$lib/site";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const post = $derived(data.post);
  // Rendered by scripts/generate-og.ts (bun run generate:og).
  const ogImage = $derived(`/og/blog/${post.slug}.png`);
  const jsonLd = $derived({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metadata.title,
    description: post.metadata.excerpt,
    datePublished: post.metadata.date,
    keywords: post.metadata.tags.join(", "),
    url: `${site.url}/blog/${post.slug}`,
    image: site.url + ogImage,
    author: { "@type": "Person", name: site.name, url: site.url },
  });

  let showBackToTop = $state(false);
  let copied = $state(false);

  $effect(() => {
    const onScroll = () => (showBackToTop = window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.metadata.title, text: post.metadata.excerpt, url });
      } catch {
        /* dismissed */
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

<Seo
  title={post.metadata.title}
  description={post.metadata.excerpt}
  type="article"
  image={ogImage}
  publishedTime={post.metadata.date}
  tags={post.metadata.tags}
  {jsonLd}
/>

<article class="container-page py-10 sm:py-14">
  <div class="mx-auto max-w-3xl">
    <a href="/blog" class="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg">
      <ArrowLeft class="h-4 w-4" /> All posts
    </a>

    <header class="mt-6 border-b border-line pb-8">
      <div class="flex flex-wrap gap-1.5">
        {#each post.metadata.tags as tag}<span class="tag">{tag}</span>{/each}
      </div>
      <h1 class="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{post.metadata.title}</h1>
      <p class="mt-5 text-lg leading-relaxed text-muted">{post.metadata.excerpt}</p>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p class="font-mono text-xs text-subtle">
          <time datetime={post.metadata.date}>{formatDate(post.metadata.date)}</time> · {post.metadata.readTime} · {post.metadata.author}
        </p>
        <button type="button" class="btn btn-secondary !min-h-10 text-sm" onclick={share}>
          {#if copied}<Check class="h-4 w-4" /> Link copied{:else}<Share2 class="h-4 w-4" /> Share{/if}
        </button>
      </div>
    </header>

    <div
      class="prose prose-invert mt-10 max-w-none prose-headings:scroll-mt-20 prose-headings:font-bold prose-headings:tracking-tight prose-p:text-[#d4d4d8] prose-li:text-[#d4d4d8] prose-a:text-accent prose-a:underline-offset-2 prose-strong:text-fg prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-line prose-pre:bg-surface prose-img:rounded-lg prose-img:bg-white prose-img:p-2 prose-table:block prose-table:overflow-x-auto prose-th:text-fg sm:prose-lg"
    >
      <post.component />
    </div>

    <footer class="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
      <a href="/blog" class="btn btn-secondary"><ArrowLeft class="h-4 w-4" /> All posts</a>
      <p class="text-sm text-muted">
        Questions or corrections? <a href="/contact" class="text-link">Get in touch</a>.
      </p>
    </footer>
  </div>
</article>

{#if showBackToTop}
  <button
    type="button"
    class="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-fg shadow-lg hover:border-muted"
    onclick={() => window.scrollTo({ top: 0 })}
    aria-label="Back to top"
  >
    <ArrowUp class="h-5 w-5" />
  </button>
{/if}
