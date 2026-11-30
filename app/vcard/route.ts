import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

export async function GET() {
  const { profile: p } = await getSettings();
  const [family, ...rest] = Array.from(p.name);
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(family ?? "")};${esc(rest.join(""))};;;`,
    `FN:${esc(p.name)}`,
    "ORG:晴天見設計 SKY VISION",
    `TITLE:${esc(p.title)}`,
    `TEL;TYPE=CELL:${p.phone}`,
    p.email ? `EMAIL:${p.email}` : "",
    `URL:${p.website}`,
    `NOTE:${esc(p.line)}`,
    "END:VCARD",
  ].filter(Boolean);
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Disposition": `inline; filename="card.vcf"; filename*=UTF-8''${encodeURIComponent(p.name)}.vcf`,
    },
  });
}
