<script lang="ts">
  import { ArrowRight, Search } from "@lucide/svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { formatDate } from "$lib/blog";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  let searchQuery = $state("");
  let selectedTag = $state("");

  const allTags = $derived(
    [...new Set(data.posts.flatMap((p) => p.metadata.tags))].sort((a, b) => a.localeCompare(b)),
  );

  const filtered = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.posts.filter((p) => {
      const m = p.metadata;
      const matchesSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.excerpt.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q));
      return matchesSearch && (!selectedTag || m.tags.includes(selectedTag));
    });
  });

  const filtering = $derived(searchQuery !== "" || selectedTag !== "");
  const featured = $derived(filtering ? undefined : filtered.find((p) => p.metadata.featured));
  const rest = $derived(filtered.filter((p) => p !== featured));
</script>

<Seo
  title="Writing"
  description="Posts by Rifky Adni Putra on self-hosting, deployment, Rust tooling and web frameworks, with benchmarks and honest caveats."
/>

<div class="container-page py-12 sm:py-16">
  <header class="max-w-2xl">
    <p class="eyebrow">Writing</p>
    <h1 class="mt-3 text-4xl font-bold sm:text-5xl">Notes from building things</h1>
    <p class="mt-4 text-lg text-muted">Deployment, self-hosting, Rust tools and web frameworks. Measured where it matters.</p>
  </header>

  <div class="mt-10 space-y-4">
    <label class="relative block max-w-md">
      <span class="sr-only">Search posts</span>
      <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
      <input type="search" bind:value={searchQuery} placeholder="Search posts" class="field !pl-9" />
    </label>
    <div class="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter by tag">
      <div class="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {#each ["", ...allTags] as tag}
          <button
            type="button"
            onclick={() => (selectedTag = tag)}
            aria-pressed={selectedTag === tag}
            class="min-h-9 rounded-full border px-3 font-mono text-xs transition-colors {selectedTag === tag
              ? 'border-accent bg-accent-soft text-fg'
              : 'border-line text-muted hover:text-fg'}"
          >
            {tag || "All"}
          </button>
        {/each}
      </div>
    </div>
  </div>

  {#if featured}
    <a href="/blog/{featured.slug}" class="card card-hover group mt-10 block p-6 sm:p-10">
      <p class="eyebrow">Featured</p>
      <h2 class="mt-3 text-2xl font-bold group-hover:text-accent sm:text-3xl">{featured.metadata.title}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-muted">{featured.metadata.excerpt}</p>
      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-subtle">
        <time datetime={featured.metadata.date}>{formatDate(featured.metadata.date)}</time>
        <span>{featured.metadata.readTime}</span>
        <span class="inline-flex items-center gap-1 text-accent">Read post <ArrowRight class="h-3.5 w-3.5" /></span>
      </div>
    </a>
  {/if}

  {#if rest.length}
    <ul class="mt-10 divide-y divide-line border-y border-line">
      {#each rest as post (post.slug)}
        <li>
          <a href="/blog/{post.slug}" class="group grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <div class="font-mono text-xs text-subtle">
              <time datetime={post.metadata.date}>{formatDate(post.metadata.date)}</time>
              <span class="sm:block sm:mt-1"> · {post.metadata.readTime}</span>
            </div>
            <div>
              <h2 class="text-lg font-semibold group-hover:text-accent">{post.metadata.title}</h2>
              <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.metadata.excerpt}</p>
              <div class="mt-3 flex flex-wrap gap-1.5">
                {#each post.metadata.tags.slice(0, 4) as tag}<span class="tag">{tag}</span>{/each}
              </div>
            </div>
          </a>
        </li>
      {/each}
    </ul>
  {:else if !featured}
    <div class="card mt-10 p-10 text-center">
      <p class="text-muted">No posts match.</p>
      <button type="button" class="btn btn-secondary mt-4" onclick={() => { searchQuery = ""; selectedTag = ""; }}>Clear filters</button>
    </div>
  {/if}
</div>
