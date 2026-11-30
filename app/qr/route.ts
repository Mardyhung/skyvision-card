import { readFile } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const f = await readFile("line-qr");
  if (!f) return new Response("Not found", { status: 404 });
  const download = new URL(req.url).searchParams.has("download");
  const ext = f.contentType.includes("jpeg") ? "jpg" : f.contentType.split("/")[1] || "png";
  return new Response(f.body as BodyInit, {
    headers: {
      "Content-Type": f.contentType,
      "Cache-Control": "public, max-age=300, s-maxage=86400",
      ...(download ? { "Content-Disposition": `attachment; filename="line-qr.${ext}"` } : {}),
    },
  });
}
