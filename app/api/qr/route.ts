import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getSettings, saveFile, saveSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

const TYPES = ["image/png", "image/jpeg", "image/webp"];

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "沒有收到圖片" }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "請上傳 PNG、JPG 或 WebP" }, { status: 400 });
  if (file.size > 3 * 1024 * 1024) return NextResponse.json({ error: "圖片請小於 3MB" }, { status: 400 });
  await saveFile("line-qr", Buffer.from(await file.arrayBuffer()), file.type);
  const s = await getSettings();
  s.profile.lineQr = new Date().toISOString();
  await saveSettings(s);
  revalidatePath("/");
  return NextResponse.json({ ok: true, settings: await getSettings() });
}

export async function DELETE() {
  if (!(await isAdmin())) return NextResponse.json({ error: "請先登入" }, { status: 401 });
  const s = await getSettings();
  s.profile.lineQr = "";
  await saveSettings(s);
  revalidatePath("/");
  return NextResponse.json({ ok: true, settings: await getSettings() });
}
