<script lang="ts">
  import { ArrowUpRight, Github, Search, SlidersHorizontal, X } from "@lucide/svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { projects, type Project } from "$lib/data/projects";

  const statuses: { value: Project["status"]; label: string }[] = [
    { value: "community", label: "Open source" },
    { value: "personal", label: "Personal" },
    { value: "proprietary", label: "Client work" },
  ];
  const statusLabel = Object.fromEntries(statuses.map((s) => [s.value, s.label]));

  let searchTerm = $state("");
  let status = $state<"all" | Project["status"]>("all");
  let selectedTechs = $state<string[]>([]);
  let sortBy = $state("date-desc");

  const uniqueTechs = [...new Set(projects.flatMap((p) => p.technologies))].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" }),
  );

  const year = (p: Project) => parseInt(p.date.split("-").pop() ?? p.date);

  const filtered = $derived.by(() => {
    const q = searchTerm.trim().toLowerCase();
    return projects
      .filter((p) => {
        const matchesSearch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q));
        const matchesStatus = status === "all" || p.status === status;
        const matchesTech = selectedTechs.length === 0 || p.technologies.some((t) => selectedTechs.includes(t));
        return matchesSearch && matchesStatus && matchesTech;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "date-asc":
            return year(a) - year(b);
          case "title-asc":
            return a.title.localeCompare(b.title);
          default:
            return year(b) - year(a);
        }
      });
  });

  const hasFilters = $derived(searchTerm !== "" || status !== "all" || selectedTechs.length > 0);

  function toggleTech(tech: string) {
    selectedTechs = selectedTechs.includes(tech) ? selectedTechs.filter((t) => t !== tech) : [...selectedTechs, tech];
  }

  function reset() {
    searchTerm = "";
    status = "all";
    selectedTechs = [];
    sortBy = "date-desc";
  }

  const isExternal = (href: string) => href.startsWith("http");
</script>

<Seo
  title="Projects"
  description="Open-source tools, products and client work by Rifky Adni Putra: Rust infrastructure, AI and RAG products, web apps and offline-first mobile."
/>

<div class="container-page py-12 sm:py-16">
  <header class="max-w-2xl">
    <p class="eyebrow">Projects</p>
    <h1 class="mt-3 text-4xl font-bold sm:text-5xl">Everything I've built</h1>
    <p class="mt-4 text-lg text-muted">
      Open-source tools, my own products, and work for clients and employers. The best ones have full
      <a href="/#work" class="text-link">case studies</a>.
    </p>
  </header>

  <!-- Controls -->
  <div class="mt-10 space-y-4">
    <div class="flex flex-col gap-3 sm:flex-row">
      <label class="relative flex-1">
        <span class="sr-only">Search projects</span>
        <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input type="search" bind:value={searchTerm} placeholder="Search by name or technology" class="field !pl-9" />
      </label>
      <label class="flex items-center gap-2 sm:w-52">
        <span class="sr-only">Sort</span>
        <select bind:value={sortBy} class="field">
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="title-asc">Title A–Z</option>
        </select>
      </label>
    </div>

    <div class="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter by type">
      <div class="flex w-max gap-2">
        {#each [{ value: "all", label: "All" }, ...statuses] as s}
          <button
            type="button"
            onclick={() => (status = s.value as typeof status)}
            aria-pressed={status === s.value}
            class="min-h-10 rounded-full border px-4 text-sm transition-colors {status === s.value
              ? 'border-accent bg-accent-soft text-fg'
              : 'border-line text-muted hover:border-line-strong hover:text-fg'}"
          >
            {s.label}
          </button>
        {/each}
      </div>
    </div>

    <details class="group rounded-lg border border-line">
      <summary class="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 text-sm text-muted hover:text-fg [&::-webkit-details-marker]:hidden">
        <SlidersHorizontal class="h-4 w-4" />
        Filter by technology
        {#if selectedTechs.length}<span class="tag !border-accent !text-fg">{selectedTechs.length} selected</span>{/if}
        <span class="ml-auto font-mono text-xs group-open:hidden">Show</span>
        <span class="ml-auto hidden font-mono text-xs group-open:inline">Hide</span>
      </summary>
      <div class="flex flex-wrap gap-2 border-t border-line p-4">
        {#each uniqueTechs as tech}
          <button
            type="button"
            onclick={() => toggleTech(tech)}
            aria-pressed={selectedTechs.includes(tech)}
            class="min-h-8 rounded-full border px-3 font-mono text-xs transition-colors {selectedTechs.includes(tech)
              ? 'border-accent bg-accent-soft text-fg'
              : 'border-line text-muted hover:text-fg'}"
          >
            {tech}
          </button>
        {/each}
      </div>
    </details>

    <div class="flex min-h-10 items-center justify-between gap-4">
      <p class="text-sm text-muted" aria-live="polite">
        {filtered.length} of {projects.length} projects
      </p>
      {#if hasFilters}
        <button type="button" class="btn btn-ghost !min-h-10 text-sm" onclick={reset}>
          <X class="h-4 w-4" /> Clear filters
        </button>
      {/if}
    </div>
  </div>

  <!-- Grid -->
  {#if filtered.length}
    <ul class="mt-4 grid gap-4 md:grid-cols-2 lg:gap-6">
      {#each filtered as project (project.title)}
        <li class="card card-hover flex flex-col p-5 sm:p-6">
          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-xs text-subtle">{project.date}</span>
            <span
              class="tag {project.status === 'community'
                ? '!border-accent/40 !text-accent'
                : project.status === 'proprietary'
                  ? '!border-sky-400/30 !text-sky-300'
                  : ''}"
            >
              {statusLabel[project.status]}
            </span>
          </div>
          <h2 class="mt-3 text-xl font-semibold">{project.title}</h2>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            {#each project.technologies as tech}<span class="tag">{tech}</span>{/each}
          </div>
          {#if project.github || project.demo}
            <div class="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              {#if project.github}
                <a href={project.github} class="btn btn-secondary !min-h-10 text-sm" target="_blank" rel="noopener">
                  <Github class="h-4 w-4" /> Code
                </a>
              {/if}
              {#if project.demo}
                <a
                  href={project.demo}
                  class="btn btn-secondary !min-h-10 text-sm"
                  target={isExternal(project.demo) ? "_blank" : undefined}
                  rel={isExternal(project.demo) ? "noopener" : undefined}
                >
                  {isExternal(project.demo) ? "Live site" : "Write-up"}
                  <ArrowUpRight class="h-4 w-4" />
                </a>
              {/if}
            </div>
          {/if}
        </li>
      {/each}
    </ul>
  {:else}
    <div class="card mt-4 p-10 text-center">
      <p class="text-muted">No projects match these filters.</p>
      <button type="button" class="btn btn-secondary mt-4" onclick={reset}>Clear filters</button>
    </div>
  {/if}
</div>
