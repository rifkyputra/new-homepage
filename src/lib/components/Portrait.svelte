<script lang="ts">
  import photo from "$lib/assets/photo.webp";
</script>

<svg class="h-auto w-full" viewBox="0 0 440 404" role="img" aria-label="Portrait of Rifky Adni Putra">
  <defs>
    <clipPath id="round"><circle cx="220" cy="209" r="183" /></clipPath>
    <clipPath id="silhouette">
      <path
        d="M53 433 Q65 392 75 371 Q81 356 105 349 L162 330 L173 310 192 299 192 289 Q180 280 174 262 Q162 264 155 238 Q151 221 158 223 C143 186 156 155 180 145 L178 141 193 140 187 136 207 138 Q242 128 272 156 Q297 172 290 220 Q298 217 294 235 Q292 253 282 253 Q279 275 265 289 L265 298 275 306 287 316 353 337 Q378 342 390 370 L422 433Z"
      />
    </clipPath>
    <pattern id="grain" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r=".65" fill="#10130f" />
    </pattern>
    <pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#586256" />
    </pattern>
    <path id="wave" d="M-20 150C55 80 93 115 138 173S245 277 320 163 430 64 486 88" fill="none" />
  </defs>
  <rect x="10" y="12" width="420" height="372" fill="url(#mesh)" opacity=".7" />
  <g clip-path="url(#round)">
    <rect width="440" height="404" fill="#b5f477" />
    <g stroke="#425d2b" opacity=".56" stroke-width="1.15">
      {#each Array(31) as _, i}<use href="#wave" y={i * 10 - 65} />{/each}
    </g>
    <image
      class="face"
      transform="translate(-39 -98) scale(1.15)"
      clip-path="url(#silhouette)"
      href={photo}
      width="480"
      height="433"
    />
    <rect width="440" height="404" fill="url(#grain)" opacity=".32" />
  </g>
  <path
    d="M11 24h24M23 12v24m383-12h24m-12-12v24M11 379h24m-12-12v24m383-12h24m-12-12v24"
    stroke="#a4b0a0"
    stroke-width="2"
  />
</svg>

<style>
  .face {
    filter: grayscale(1) contrast(1.13) brightness(1.04);
  }
</style>
