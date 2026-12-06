<script lang="ts">
  import { page } from "$app/state";
  import { site } from "$lib/site";

  interface Props {
    title?: string;
    description?: string;
    image?: string;
    type?: "website" | "article";
    noindex?: boolean;
  }

  let {
    title,
    description = site.description,
    image = site.ogImage,
    type = "website",
    noindex = false,
  }: Props = $props();

  const fullTitle = $derived(title ? `${title} · ${site.name}` : `${site.name} · ${site.title}`);
  const canonical = $derived(site.url + (page.url.pathname === "/" ? "/" : page.url.pathname.replace(/\/$/, "")));
  const imageUrl = $derived(image.startsWith("http") ? image : site.url + image);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  {#if noindex}<meta name="robots" content="noindex" />{/if}
  <meta property="og:site_name" content={site.name} />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={imageUrl} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={imageUrl} />
</svelte:head>
