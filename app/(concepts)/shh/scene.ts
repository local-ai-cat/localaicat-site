import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSiteUrl } from "../../../lib/env.ts";
import { spaceShareArtwork } from "../../../lib/space-sharing.ts";

// Full-screen scenes bypass the marketing layout and its analytics.
// Render sharing metadata at build time so link readers need no WebGL or JavaScript.
export async function scene(slug: string, file: string, description: string): Promise<Response> {
  const html = await readFile(join(process.cwd(), "app/(concepts)/shh", slug, file), "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!title) throw new Error(`Missing scene title in ${file}`);
  const preview = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL;
  const origin = new URL(preview ? `https://${preview}` : getSiteUrl());
  const image = spaceShareArtwork(origin);
  const tags = {
    description,
    "og:title": title,
    "og:description": description,
    "og:type": "website",
    "og:site_name": "Local AI Cat",
    "og:url": new URL(`/shh/${slug}`, origin).href,
    "og:image": image.url,
    "og:image:type": image.type,
    "og:image:width": image.width,
    "og:image:height": image.height,
    "og:image:alt": image.alt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image.url,
    "twitter:image:alt": image.alt
  };
  const metadata = Object.entries(tags).map(([key, value]) => {
    const attr = key.startsWith("og:") ? "property" : "name";
    const content = String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
    return `<meta ${attr}="${key}" content="${content}">`;
  }).join("\n");
  return new Response(html.replace("</title>", () => `</title>\n${metadata}`), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive"
    }
  });
}
