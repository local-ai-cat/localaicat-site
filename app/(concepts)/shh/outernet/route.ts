import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

// Keep the full-screen scene independent of the marketing layout and its analytics.
export async function GET(): Promise<Response> {
  const file = join(process.cwd(), "app/(concepts)/shh/outernet/apogee.html");
  return new Response(await readFile(file, "utf8"), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive"
    }
  });
}
