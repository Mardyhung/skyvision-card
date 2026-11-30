import { SITE } from "./defaults";

// Use the company site's own Next.js image optimizer so phones get a small file.
export function siteImage(src: string | undefined, w = 828) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  return `${SITE}/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=72`;
}
