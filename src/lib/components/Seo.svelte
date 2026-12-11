<script lang="ts">
  import { page } from "$app/state";
  import { site } from "$lib/site";

  interface Props {
    title?: string;
    description?: string;
    image?: string;
    type?: "website" | "article";
    noindex?: boolean;
    publishedTime?: string;
    tags?: string[];
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  }

  let {
    title,
    description = site.description,
    image = site.ogImage,
    type = "website",
    noindex = false,
    publishedTime,
    tags = [],
    jsonLd,
  }: Props = $props();

  const fullTitle = $derived(title ? `${title} · ${site.name}` : `${site.name} · ${site.title}`);
  const canonical = $derived(site.url + (page.url.pathname === "/" ? "/" : page.url.pathname.replace(/\/$/, "")));
  const imageUrl = $derived(image.startsWith("http") ? image : site.url + image);
  // "<" is escaped so post text can never close the script tag early.
  const jsonLdHtml = $derived(
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}<\/script>` : "",
  );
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
  <meta name="author" content={site.name} />
  {#if publishedTime}<meta property="article:published_time" content={publishedTime} />{/if}
  {#each tags as tag (tag)}<meta property="article:tag" content={tag} />{/each}
  {#if jsonLd}{@html jsonLdHtml}{/if}
</svelte:head>
