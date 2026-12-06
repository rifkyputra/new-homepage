<script lang="ts">
  import { Github, Linkedin, Mail } from "@lucide/svelte";
  import { site } from "$lib/site";

  const year = new Date().getFullYear();
</script>

<footer class="border-t border-line">
  <div class="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="font-mono text-sm text-fg">{site.name}</p>
      <p class="mt-1 text-sm text-muted">{site.title} · Indonesia</p>
    </div>
    <div class="flex items-center gap-1">
      <a href={site.social.github} class="btn btn-ghost !px-3" aria-label="GitHub" rel="me noopener" target="_blank"><Github class="h-5 w-5" /></a>
      <a href={site.social.linkedin} class="btn btn-ghost !px-3" aria-label="LinkedIn" rel="me noopener" target="_blank"><Linkedin class="h-5 w-5" /></a>
      <a href="mailto:{site.email}" class="btn btn-ghost !px-3" aria-label="Email"><Mail class="h-5 w-5" /></a>
    </div>
  </div>
  <div class="container-page pb-8">
    <p class="text-xs text-subtle">© {year} {site.name}</p>
  </div>
</footer>
