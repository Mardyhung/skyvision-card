import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { getSettings } from "@/lib/store";

export const runtime = "nodejs";
export const alt = "洪嘉彥｜晴天見設計 SKY VISION";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

// Load only the glyphs we draw, from Google Fonts.
async function font(family: string, weight: number, text: string) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Safari/537.36" },
  }).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  if (!url) throw new Error("font not found");
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OG() {
  const { profile: p } = await getSettings();
  const pub = (f: string) => readFile(path.join(process.cwd(), "public", f)).then((b) => `data:image/png;base64,${b.toString("base64")}`);
  const [icon, word] = await Promise.all([pub("logo-icon-gold.png"), pub("logo-word-ink.png")]);
  const serifText = p.name + p.title + p.line + "晴天見設計";
  const [serif, sans] = await Promise.all([font("Noto+Serif+TC", 500, serifText), font("Noto+Sans+TC", 300, p.title + p.line + "A-0123456789—")]);
  const gold = "#c9a96b";
  const dots = `radial-gradient(circle, rgba(201,169,107,.45) 1.2px, transparent 1.6px)`;

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a09", backgroundImage: dots, backgroundSize: "22px 22px", position: "relative" }}>
        {/* safe square: everything that matters lives in the centre 630 x 630 */}
        <div style={{ width: 600, height: 600, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0a0a09", border: `1px solid rgba(201,169,107,.35)`, position: "relative" }}>
          <div style={{ position: "absolute", top: 24, left: 24, right: 24, display: "flex", justifyContent: "space-between", color: gold, fontSize: 18, fontFamily: "sans" }}>
            <span>A-001</span><span>{p.since}—</span>
          </div>
          <img src={icon} width={64} height={65} alt="" />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 34, position: "relative", padding: "14px 0" }}>
            <div style={{ position: "absolute", top: 0, left: -70, right: -70, height: 1, background: "rgba(201,169,107,.45)" }} />
            <div style={{ fontFamily: "serif", fontSize: 132, letterSpacing: 14, color: "#efe8dc", lineHeight: 1 }}>{p.name}</div>
            <div style={{ position: "absolute", bottom: 0, left: -70, right: -70, height: 1, background: "rgba(201,169,107,.45)" }} />
          </div>
          <img src={word} width={260} height={25} alt="" style={{ marginTop: 40 }} />
          <div style={{ marginTop: 22, fontFamily: "sans", fontSize: 26, color: "#9a9183" }}>{p.line}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "serif", data: serif, weight: 500 }, { name: "sans", data: sans, weight: 300 }] }
  );
}
