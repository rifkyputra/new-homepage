<script lang="ts">
  import "../app.css";
  import { QueryClient, QueryClientProvider } from "@tanstack/svelte-query";
  import { Toaster } from "svelte-sonner";
  import { page } from "$app/state";
  import Nav from "$lib/components/Nav.svelte";
  import Footer from "$lib/components/Footer.svelte";

  let { children } = $props();

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: 1, refetchOnWindowFocus: false },
    },
  });

  const home = $derived(page.url.pathname === "/");
  const bare = $derived(home || page.url.pathname.startsWith("/design-system"));
</script>

<svelte:head>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <meta name="theme-color" content={home ? "#0e100f" : "#0a0a0a"} />
</svelte:head>

<Toaster richColors position="top-center" theme="dark" />

<QueryClientProvider client={queryClient}>
  {#if bare}
    {@render children?.()}
  {:else}
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
    >
      Skip to content
    </a>
    <div class="flex min-h-dvh flex-col">
      <Nav />
      <main id="main" class="flex-1">
        {@render children?.()}
      </main>
      <Footer />
    </div>
  {/if}
</QueryClientProvider>
