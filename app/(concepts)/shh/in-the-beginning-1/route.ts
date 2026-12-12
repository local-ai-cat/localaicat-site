import { scene } from "../scene.ts";

export const dynamic = "force-static";

export function GET(): Promise<Response> {
  return scene("in-the-beginning-1", "story.html", "Two cats find a ball in the dark. A universe begins.");
}
