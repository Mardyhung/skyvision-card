import { promises as fs } from "fs";
import path from "path";
import { defaultSettings } from "./defaults";
import type { Catalog, Settings } from "./types";

// Production: Vercel Blob (set BLOB_READ_WRITE_TOKEN by connecting a Blob store).
// Local dev without a token: JSON files in ./data.
const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const localPath = (name: string) => path.join(process.cwd(), "data", name.replace(".json", ".local.json"));

async function readJson<T>(name: string, fallback: T): Promise<T> {
  try {
    if (useBlob()) {
      const { head } = await import("@vercel/blob");
      const meta = await head(name);
      const res = await fetch(`${meta.url}?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return fallback;
      return (await res.json()) as T;
    }
    return JSON.parse(await fs.readFile(localPath(name), "utf-8")) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(name: string, data: unknown) {
  const body = JSON.stringify(data, null, 2);
  if (useBlob()) {
    const { put } = await import("@vercel/blob");
    await put(name, body, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    return;
  }
  await fs.mkdir(path.dirname(localPath(name)), { recursive: true });
  await fs.writeFile(localPath(name), body);
}

export async function getSettings(): Promise<Settings> {
  const s = await readJson<Partial<Settings>>("settings.json", {});
  return {
    ...defaultSettings,
    ...s,
    profile: { ...defaultSettings.profile, ...(s.profile ?? {}) },
    awards: { ...defaultSettings.awards, ...(s.awards ?? {}) },
    og: { ...defaultSettings.og, ...(s.og ?? {}) },
  };
}

export async function saveSettings(s: Settings) {
  await writeJson("settings.json", { ...s, updatedAt: new Date().toISOString() });
}

export async function getCatalog(): Promise<Catalog> {
  return readJson<Catalog>("catalog.json", { syncedAt: "", source: "", items: [] });
}

export async function saveCatalog(c: Catalog) {
  await writeJson("catalog.json", c);
}
