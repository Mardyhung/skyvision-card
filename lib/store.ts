import { promises as fs } from "fs";
import path from "path";
import { defaultSettings } from "./defaults";
import type { Catalog, Settings } from "./types";

// Production: a private Vercel Blob store connected to the project.
// Local dev without a token: JSON files in ./data.
const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const localPath = (name: string) => path.join(process.cwd(), "data", name.replace(".json", ".local.json"));

async function readJson<T>(name: string, fallback: T): Promise<T> {
  try {
    if (useBlob()) {
      const { get } = await import("@vercel/blob");
      const res = await get(name, { access: "private", useCache: false });
      if (!res?.stream) return fallback;
      return JSON.parse(await new Response(res.stream).text()) as T;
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
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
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

// Binary files (the LINE QR image).
export async function saveFile(name: string, body: Buffer, contentType: string) {
  if (useBlob()) {
    const { put } = await import("@vercel/blob");
    await put(name, body, { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType });
    return;
  }
  await fs.mkdir(path.join(process.cwd(), "data"), { recursive: true });
  await fs.writeFile(path.join(process.cwd(), "data", `local-${name}`), body);
  await fs.writeFile(path.join(process.cwd(), "data", `local-${name}.type`), contentType);
}

export async function readFile(name: string): Promise<{ body: ReadableStream | Buffer; contentType: string } | null> {
  try {
    if (useBlob()) {
      const { get } = await import("@vercel/blob");
      const res = await get(name, { access: "private" });
      if (!res?.stream) return null;
      return { body: res.stream, contentType: res.blob.contentType || "image/png" };
    }
    const body = await fs.readFile(path.join(process.cwd(), "data", `local-${name}`));
    const contentType = await fs.readFile(path.join(process.cwd(), "data", `local-${name}.type`), "utf-8");
    return { body, contentType };
  } catch {
    return null;
  }
}
