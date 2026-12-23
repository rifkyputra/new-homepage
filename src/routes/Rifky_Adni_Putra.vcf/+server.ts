import { site } from "$lib/site";

export const prerender = true;

export function GET() {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${site.name}`,
    `N:;${site.name};;;`,
    `TITLE:${site.title}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `URL:${site.url}/`,
    `URL:${site.social.linkedin}`,
    `URL:${site.social.github}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return new Response(card, { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}
