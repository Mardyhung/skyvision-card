import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { getSettings } from "./store";
import { LAYOUTS, ogSize, type LayoutKey } from "./ogLayouts";

// Load only the glyphs we draw, from Google Fonts.
async function font(family: string, weight: number, text: string) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Safari/537.36" },
  }).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  if (!url) throw new Error("font not found");
  return fetch(url).then((r) => r.arrayBuffer());
}

const pub = (f: string) => readFile(path.join(process.cwd(), "public", f)).then((b) => `data:image/png;base64,${b.toString("base64")}`);

export function ogKey(layout: string | undefined, saved: string) {
  return (layout && layout in LAYOUTS ? layout : saved in LAYOUTS ? saved : "centered") as LayoutKey;
}

export async function renderOg(layout?: string) {
  const s = await getSettings();
  const key = ogKey(layout, s.og.layout);
  const year = Number(new Date().toLocaleString("en-US", { timeZone: "Asia/Taipei", year: "numeric" }));
  const tags = s.og.tags.split(/[／/、,，\s]+/).filter(Boolean).slice(0, 3);
  const data = { name: s.profile.name, nickname: s.profile.nickname, phone: s.profile.phoneDisplay, firm: s.og.firm, tags, since: s.profile.since, year, icon: await pub("logo-icon-gold.png"), word: await pub("logo-word-ink.png") };
  const serifText = data.name + data.nickname + data.phone + data.firm + tags.join("") + "0123456789-";
  const [serif, sans] = await Promise.all([font("Noto+Serif+TC", 500, serifText), font("Noto+Sans+TC", 300, "A-0123456789—")]);
  const Layout = LAYOUTS[key];
  return new ImageResponse(<Layout {...data} />, {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=300" },
    ...ogSize(key),
    fonts: [{ name: "serif", data: serif, weight: 500 }, { name: "sans", data: sans, weight: 300 }],
  });
}
