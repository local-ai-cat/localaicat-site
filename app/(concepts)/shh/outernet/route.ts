import { scene } from "../scene.ts";

export const dynamic = "force-static";

export function GET(): Promise<Response> {
  return scene("outernet", "apogee.html", "Step into a room of stars with Space Cadet. An interactive study for Outernet London.");
}
