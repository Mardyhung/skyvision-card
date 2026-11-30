import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getCatalog, getSettings, saveSettings } from "@/lib/store";
import type { Settings } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()]);
  return NextResponse.json({ settings, catalog });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const body = (await req.json()) as Settings;
  if (!body?.profile?.name || !Array.isArray(body.works)) return NextResponse.json({ error: "資料格式不對" }, { status: 400 });
  body.works = body.works.slice(0, 12).map((w) => ({ ...w, mode: w.mode === "line" ? "line" : "photo" }));
  await saveSettings(body);
  revalidatePath("/");
  return NextResponse.json({ ok: true, settings: await getSettings() });
}
