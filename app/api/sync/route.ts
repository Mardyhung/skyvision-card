import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { SITE } from "@/lib/defaults";
import { getSettings, saveCatalog, saveSettings } from "@/lib/store";
import type { CatalogItem } from "@/lib/types";

export const dynamic = "force-dynamic";

// Pulls the live project list from the company website's public data endpoint.
export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const source = `${SITE}/api/projects-data`;
  const res = await fetch(source, { cache: "no-store" });
  if (!res.ok) return NextResponse.json({ error: `官網回應 ${res.status}` }, { status: 502 });
  const raw = (await res.json()) as Record<string, unknown>[];
  const items: CatalogItem[] = raw
    .filter((p) => typeof p.slug === "string" && (p.slug as string).trim())
    .map((p) => ({
      id: p.id as number,
      slug: String(p.slug),
      title: String(p.title ?? ""),
      subtitle: String(p.subtitle ?? ""),
      category: String(p.category ?? ""),
      tags: Array.isArray(p.tags) ? (p.tags as string[]) : [],
      image: String(p.image ?? ""),
    }));
  const catalog = { syncedAt: new Date().toISOString(), source, items };
  await saveCatalog(catalog);
  // Refresh titles and cover images of works already on the card, keep their order and mode.
  const s = await getSettings();
  const bySlug = new Map(items.map((i) => [i.slug, i]));
  s.works = s.works.map((w) => {
    const fresh = bySlug.get(w.slug);
    return fresh ? { ...fresh, mode: w.mode } : w;
  });
  // Awards list from the website's awards page data.
  try {
    const ar = await fetch(`${SITE}/api/awards`, { cache: "no-store" });
    if (ar.ok) {
      const data = (await ar.json()) as { awards?: { zh?: string; en?: string }[] };
      const list = (data.awards ?? [])
        .map((a) => String(a.zh || a.en || "").trim())
        .filter(Boolean)
        .map((t) => {
          const m = t.match(/^(\d{4})\s*(.*)$/);
          return m ? { year: m[1], text: m[2].replace(/\s*\/\s*/g, "，") } : { year: "", text: t };
        });
      if (list.length) s.awards.items = list;
    }
  } catch {
    // keep the current awards when the website cannot be reached
  }
  await saveSettings(s);
  revalidatePath("/");
  return NextResponse.json({ ok: true, catalog, settings: s });
}
