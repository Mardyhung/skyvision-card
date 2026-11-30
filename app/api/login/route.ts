import { NextResponse } from "next/server";
import { passwordOk, setSession } from "@/lib/auth";

export async function POST(req: Request) {
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (!process.env.ADMIN_PASSWORD) return NextResponse.json({ error: "後台密碼還沒設定（ADMIN_PASSWORD）" }, { status: 500 });
  if (!password || !passwordOk(password)) return NextResponse.json({ error: "密碼不對" }, { status: 401 });
  await setSession();
  return NextResponse.json({ ok: true });
}
