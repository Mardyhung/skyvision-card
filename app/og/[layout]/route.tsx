import { renderOg } from "@/lib/ogRender";

export const runtime = "nodejs";

// Preview any OG layout: /og/centered, /og/titleblock, /og/vertical, /og/disciplines
export async function GET(_: Request, { params }: { params: Promise<{ layout: string }> }) {
  return renderOg((await params).layout);
}
