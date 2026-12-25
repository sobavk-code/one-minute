import fs from "node:fs";
import path from "node:path";

import { KIT_LIMITS, type KitLandingPageSpec } from "./schema";

const LANDINGS_KIT_DIR = path.join(process.cwd(), "landings-kit");

export function getKitLandingSlugs(): string[] {
  if (!fs.existsSync(LANDINGS_KIT_DIR)) {
    return [];
  }
  return fs
    .readdirSync(LANDINGS_KIT_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        KIT_LIMITS.slugPattern.test(entry.name) &&
        fs.existsSync(path.join(LANDINGS_KIT_DIR, entry.name, "page.json")),
    )
    .map((entry) => entry.name)
    .sort();
}

export function loadKitLandingSpec(slug: string): KitLandingPageSpec | null {
  if (!KIT_LIMITS.slugPattern.test(slug)) {
    return null;
  }
  const filePath = path.join(LANDINGS_KIT_DIR, slug, "page.json");
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse((raw).replace(/"\/kit\/assets\//g, "\"/one-minute/kit/assets/")) as KitLandingPageSpec;
}
