import { renderOg } from "@/lib/ogRender";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const alt = "洪嘉彥｜晴天見設計 SKY VISION";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderOg();
}
