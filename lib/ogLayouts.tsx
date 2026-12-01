// Four LINE preview (OG) layouts. Everything that matters stays inside the centre
// 630 x 630 square, so LINE's landscape card and square crop both keep it.
export type OgData = { name: string; nickname: string; phone: string; firm: string; tags: string[]; since: number; year: number; icon: string; word: string };

export const OG_W = 1200;
export const OG_H = 630;
const GOLD = "#c9a96b";
const GOLD2 = "#e2c993";
const INK = "#efe8dc";
const MUTE = "#9a9183";
const RULE = "rgba(201,169,107,.4)";

export function dots() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><pattern id="d" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.1" fill="${GOLD}" fill-opacity=".38"/></pattern><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#0a0a09" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs><rect width="1200" height="630" fill="#0a0a09"/><rect width="1200" height="630" fill="url(#d)"/><rect width="1200" height="630" fill="url(#v)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function Frame({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <div style={{ width: OG_W, height: OG_H, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "#0a0a09" }}>
      <img src={bg} width={OG_W} height={OG_H} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
      {children}
    </div>
  );
}

const Crop = ({ x, y, r, b }: { x: number; y: number; r?: boolean; b?: boolean }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 16, height: 16, borderColor: GOLD, borderStyle: "solid", borderTopWidth: b ? 0 : 1, borderBottomWidth: b ? 1 : 0, borderLeftWidth: r ? 0 : 1, borderRightWidth: r ? 1 : 0 }} />
);

// 1. Centred: mark, name between drafting guides, firm, three disciplines.
export function LayoutCentered(d: OgData) {
  return (
    <Frame bg={dots()}>
      <div style={{ width: 600, height: 600, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0a0a09", border: `1px solid ${RULE}`, position: "relative" }}>
        <img src={d.icon} width={58} height={59} alt="" />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 30, position: "relative", padding: "14px 0" }}>
          <div style={{ position: "absolute", top: 0, left: -80, right: -80, height: 1, background: RULE }} />
          <div style={{ fontFamily: "serif", fontSize: 128, letterSpacing: 14, color: INK, lineHeight: 1 }}>{d.name}</div>
          <div style={{ position: "absolute", bottom: 0, left: -80, right: -80, height: 1, background: RULE }} />
        </div>
        <div style={{ marginTop: 34, fontFamily: "serif", fontSize: 34, letterSpacing: 10, color: INK }}>{d.firm}</div>
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", fontFamily: "serif", fontSize: 30, color: GOLD2, letterSpacing: 6 }}>
          {d.tags.map((t, i) => (
            <div key={t} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && <div style={{ width: 1, height: 26, background: GOLD, margin: "0 22px" }} />}
              {t}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// 2. Title block, portrait 4:5 (LINE shows tall previews at full height, like Threads posts).
export const TALL_W = 1080;
export const TALL_H = 1350;
function dotsTall() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TALL_W}" height="${TALL_H}"><defs><pattern id="d" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.3" fill="${GOLD}" fill-opacity=".34"/></pattern></defs><rect width="100%" height="100%" fill="#0a0a09"/><rect width="100%" height="100%" fill="url(#d)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
export function LayoutTitleBlock(d: OgData) {
  const C = ({ x, y, r, b }: { x: number; y: number; r?: boolean; b?: boolean }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 28, height: 28, borderColor: GOLD, borderStyle: "solid", borderTopWidth: b ? 0 : 2, borderBottomWidth: b ? 2 : 0, borderLeftWidth: r ? 0 : 2, borderRightWidth: r ? 2 : 0 }} />
  );
  return (
    <div style={{ width: TALL_W, height: TALL_H, display: "flex", position: "relative", background: "#0a0a09" }}>
      <img src={dotsTall()} width={TALL_W} height={TALL_H} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", left: 56, top: 56, width: TALL_W - 112, height: TALL_H - 112, display: "flex", flexDirection: "column", background: "#0a0a09", border: `2px solid ${GOLD}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "40px 48px", borderBottom: `1px solid ${RULE}` }}>
          <img src={d.word} width={330} height={31} alt="" />
          <div style={{ fontFamily: "sans", fontSize: 30, color: GOLD }}>A-001</div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", position: "relative" }}>
          <C x={34} y={34} /><C x={TALL_W - 112 - 64} y={34} r /><C x={34} y={826} b /><C x={TALL_W - 112 - 64} y={826} r b />
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <div style={{ fontFamily: "serif", fontSize: 196, letterSpacing: 16, color: INK, lineHeight: 1 }}>{d.name}</div>
            {d.nickname && <div style={{ fontFamily: "serif", fontSize: 54, letterSpacing: 6, color: GOLD2, marginLeft: 16, marginBottom: 14 }}>{d.nickname}</div>}
          </div>
          <div style={{ height: 1, background: RULE, marginTop: 44, marginBottom: 40 }} />
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 64, height: 2, background: GOLD }} />
            <div style={{ fontFamily: "serif", fontSize: 58, color: INK, letterSpacing: 14, marginLeft: 26 }}>{d.firm}</div>
          </div>
          {d.phone && <div style={{ fontFamily: "serif", fontSize: 66, color: GOLD2, letterSpacing: 6, marginTop: 28, marginLeft: 90 }}>{d.phone}</div>}
        </div>
        <div style={{ display: "flex", borderTop: `2px solid ${GOLD}` }}>
          {d.tags.map((t, i) => (
            <div key={t} style={{ flex: 1, display: "flex", flexDirection: "column", padding: "28px 34px 34px", borderLeft: i ? `2px solid ${GOLD}` : "none" }}>
              <div style={{ fontFamily: "sans", fontSize: 26, color: GOLD }}>{`0${i + 1}`}</div>
              <div style={{ fontFamily: "serif", fontSize: 76, color: GOLD2, letterSpacing: 10, marginTop: 8 }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 3. Vertical: name set top to bottom like a hanging scroll, disciplines on the right.
export function LayoutVertical(d: OgData) {
  const col = (s: string, size: number, color: string, gap = 0) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {Array.from(s).map((c, i) => (
        <div key={i} style={{ fontFamily: "serif", fontSize: size, color, lineHeight: 1.08, marginTop: i ? gap : 0 }}>{c}</div>
      ))}
    </div>
  );
  return (
    <Frame bg={dots()}>
      <div style={{ width: 600, height: 600, display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a09", border: `1px solid ${RULE}`, position: "relative" }}>
        <div style={{ position: "absolute", top: 26, left: 26, display: "flex" }}><img src={d.icon} width={44} height={45} alt="" /></div>
        <div style={{ position: "absolute", bottom: 24, left: 26, fontFamily: "sans", fontSize: 16, color: GOLD }}>{`${d.since}—${d.year}`}</div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {col(d.firm, 30, MUTE, 6)}
          <div style={{ width: 1, height: 420, background: RULE, margin: "0 40px" }} />
          {col(d.name, 118, INK, 6)}
          <div style={{ width: 1, height: 420, background: RULE, margin: "0 40px" }} />
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: 400 }}>
            {d.tags.map((t) => col(t, 36, GOLD2, 2))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

// 4. Disciplines lead: three large words as columns, name and firm along a dimension line.
export function LayoutDisciplines(d: OgData) {
  return (
    <Frame bg={dots()}>
      <div style={{ width: 600, height: 600, display: "flex", flexDirection: "column", background: "#0a0a09", border: `1px solid ${RULE}`, padding: "40px 40px 36px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={d.icon} width={36} height={37} alt="" />
            <div style={{ fontFamily: "serif", fontSize: 26, color: INK, letterSpacing: 6, marginLeft: 14 }}>{d.firm}</div>
          </div>
          <div style={{ fontFamily: "sans", fontSize: 16, color: GOLD }}>A-001</div>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", marginTop: 20 }}>
          {d.tags.map((t, i) => (
            <div key={t} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", borderLeft: i ? `1px solid ${RULE}` : "none" }}>
              <div style={{ fontFamily: "serif", fontSize: 76, color: GOLD2, lineHeight: 1.1 }}>{t.slice(0, 1)}</div>
              <div style={{ fontFamily: "serif", fontSize: 76, color: GOLD2, lineHeight: 1.1 }}>{t.slice(1)}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 1, height: 16, background: GOLD }} />
            <div style={{ flex: 1, height: 1, background: GOLD }} />
            <div style={{ width: 1, height: 16, background: GOLD }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 14 }}>
            <div style={{ fontFamily: "serif", fontSize: 72, color: INK, letterSpacing: 10, lineHeight: 1 }}>{d.name}</div>
            <div style={{ fontFamily: "sans", fontSize: 18, color: GOLD }}>{`${d.since}—${d.year}`}</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const LAYOUTS = { centered: LayoutCentered, titleblock: LayoutTitleBlock, vertical: LayoutVertical, disciplines: LayoutDisciplines };
export type LayoutKey = keyof typeof LAYOUTS;
export const ogSize = (k: string) => (k === "titleblock" ? { width: TALL_W, height: TALL_H } : { width: OG_W, height: OG_H });
