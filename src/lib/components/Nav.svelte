<script lang="ts">
  import { Menu, X } from "@lucide/svelte";
  import { page } from "$app/state";
  import { afterNavigate } from "$app/navigation";
  import { site } from "$lib/site";

  const links = [
    { href: "/", label: "Home" },
    { href: "/my-projects", label: "Projects" },
    { href: "/consulting", label: "Consulting" },
    { href: "/blog", label: "Writing" },
    { href: "/contact", label: "Contact" },
  ];

  let open = $state(false);

  afterNavigate(() => {
    open = false;
  });

  function isActive(href: string) {
    const path = page.url.pathname;
    return href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") open = false;
  }
</script>

<svelte:window onkeydown={onKeydown} />

<header class="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
  <div class="container-page flex h-16 items-center justify-between gap-4">
    <a href="/" class="-ml-1 inline-flex min-h-11 items-center px-1 font-mono text-sm font-semibold tracking-tight text-fg hover:text-accent">
      {site.name}
    </a>

    <nav aria-label="Main" class="hidden md:block">
      <ul class="flex items-center gap-1">
        {#each links as link}
          <li>
            <a
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              class="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:bg-surface-2"
            >
              {link.label}
            </a>
          </li>
        {/each}
        <li class="ml-2">
          <a href={site.resume} class="btn btn-secondary !min-h-9 !px-3 !py-1.5 text-sm">Résumé</a>
        </li>
      </ul>
    </nav>

    <button
      type="button"
      class="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-fg hover:bg-surface-2 md:hidden"
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label={open ? "Close menu" : "Open menu"}
      onclick={() => (open = !open)}
    >
      {#if open}<X class="h-5 w-5" />{:else}<Menu class="h-5 w-5" />{/if}
    </button>
  </div>

  {#if open}
    <nav id="mobile-nav" aria-label="Main" class="border-t border-line bg-bg md:hidden">
      <ul class="container-page flex flex-col py-2">
        {#each links as link}
          <li>
            <a
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              class="flex min-h-12 items-center border-b border-line/60 text-base text-muted hover:text-fg aria-[current=page]:text-accent"
            >
              {link.label}
            </a>
          </li>
        {/each}
        <li class="py-3">
          <a href={site.resume} class="btn btn-secondary w-full">Download résumé (PDF)</a>
        </li>
      </ul>
    </nav>
  {/if}
</header>
