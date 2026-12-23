<script lang="ts">
  import type { Snippet } from "svelte";
  import { ContactRound, Github, Linkedin, Mail } from "@lucide/svelte";
  import qr from "$lib/assets/contact-qr.svg";
  import { site } from "$lib/site";

  let { mark }: { mark: Snippet } = $props();
</script>

<article id="card" aria-label="Business card">
  <svg class="waves" aria-hidden="true" viewBox="0 0 400 180" fill="none" stroke="currentColor">
    <defs>
      <path id="card-wave" d="M0 -16C100 -16 75 110 190 56S313 4 410 120" />
    </defs>
    {#each Array(19) as _, i}
      <use href="#card-wave" y={i * 5 - 36} />
    {/each}
  </svg>
  <div class="identity">
    <div class="logo">{@render mark()}</div>
    <div>
      <h3>{site.name}</h3>
      <p>{site.title}</p>
    </div>
    <a class="email" href="mailto:{site.email}"><Mail size={16} />{site.email}</a>
  </div>
  <a class="code" href="#card" aria-label="Link to {site.name}’s business card">
    <img src={qr} width="148" height="148" alt="Scan to open this business card" />
    {new URL(site.url).hostname}
  </a>
  <div class="links">
    <a class="save" href="/Rifky_Adni_Putra.vcf" download>
      <ContactRound size={18} /> Save contact
    </a>
    <a href={site.social.linkedin} aria-label="LinkedIn" rel="me"><Linkedin size={20} /></a>
    <a href={site.social.github} aria-label="GitHub" rel="me"><Github size={21} /></a>
  </div>
</article>

<style>
  article {
    container-type: inline-size;
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: 12px;
    overflow: hidden;
    width: 100%;
    max-width: 570px;
    padding: clamp(18px, 2.5vw, 32px);
    background: linear-gradient(115deg, #d8ffa9, var(--lime) 65%, #a2e665);
    color: var(--ink);
    border-radius: var(--curve);
    font-weight: 650;
    line-height: 1.3;
  }
  .waves {
    position: absolute;
    z-index: -1;
    width: 80%;
    top: 0;
    right: 0;
    mask-image: linear-gradient(black 15%, transparent 54%);
    opacity: 0.32;
  }
  .identity {
    display: grid;
    justify-items: start;
    gap: 8px;
  }
  .logo {
    margin-bottom: clamp(14px, 5cqw, 26px);
  }
  h3 {
    font-size: clamp(21px, 7.2cqw, 38px);
    letter-spacing: -0.055em;
    line-height: 1.15;
    font-weight: 800;
  }
  p {
    margin-top: 4px;
    font-size: clamp(14px, 3.7cqw, 19px);
  }
  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    font-size: clamp(13px, 3.4cqw, 16px);
  }
  a:focus-visible {
    outline-color: var(--ink);
  }
  .email:hover,
  .code:hover {
    text-decoration: underline;
  }
  .code {
    flex-direction: column;
    align-self: end;
    margin-bottom: 10px;
    font-size: clamp(12px, 3cqw, 15px);
    letter-spacing: -0.02em;
  }
  img {
    width: clamp(96px, 30cqw, 148px);
    border-radius: 10px;
  }
  .links {
    display: flex;
    align-items: center;
    grid-column: 1 / -1;
    border-top: 1px solid #0e100f42;
    padding-top: clamp(14px, 4cqw, 22px);
    gap: 4px;
  }
  .links a {
    min-width: 44px;
    border-radius: 8px;
  }
  .links a:hover {
    background: #0e100f18;
  }
  .links .save {
    margin-right: auto;
    padding: 0 clamp(12px, 4cqw, 22px);
    background: var(--ink);
    color: var(--paper);
    font-weight: 750;
  }
  .links .save:hover {
    background: #293324;
  }
  @container (max-width: 320px) {
    .email :global(svg) {
      display: none;
    }
    .code {
      font-size: 11px;
    }
    img {
      width: 86px;
    }
  }
</style>
