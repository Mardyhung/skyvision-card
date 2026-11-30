// A seeded one-point-perspective interior in gold line, used when a work has no photo
// or the admin chose "line" for it.
function rnd(seed: number) {
  let s = seed % 2147483647 || 7;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function hash(str: string) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h) + 3;
}

export default function LineDrawing({ seed, kind }: { seed: string; kind: string }) {
  const r = rnd(hash(seed));
  const W = 400, H = 300;
  const vx = 150 + r() * 100, vy = 118 + r() * 30;
  const bw = 130 + r() * 40, bh = 88 + r() * 20;
  const bx = vx - bw / 2, by = vy - bh / 2;
  const hotel = /旅宿|飯店/.test(kind);
  const lamps = hotel ? 2 : 3 + Math.floor(r() * 2);
  const lampY = Array.from({ length: lamps }, () => by + 20 + r() * 14);
  const ty = by + bh - 14;
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <g fill="none" stroke="var(--gold)" strokeWidth="1" opacity=".85">
        <rect x={bx} y={by} width={bw} height={bh} />
        {[[0, 0, bx, by], [W, 0, bx + bw, by], [0, H, bx, by + bh], [W, H, bx + bw, by + bh]].map((a, i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} />
        ))}
      </g>
      <g fill="none" stroke="var(--gold)" strokeWidth="1" opacity=".3">
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const x = bx + (bw * n) / 7;
          return <line key={n} x1={x} y1={by + bh} x2={vx + (x - vx) * 3.4} y2={H} />;
        })}
        {[1, 2, 3].map((n) => {
          const t = n / 4;
          const y = by + bh + (H - by - bh) * t;
          return <line key={n} x1={bx * (1 - t)} y1={y} x2={bx + bw + (W - bx - bw) * t} y2={y} />;
        })}
      </g>
      <g fill="none" stroke="var(--gold2)" strokeWidth="1">
        {lampY.map((y, n) => {
          const x = bx + (bw * (n + 1)) / (lamps + 1);
          return (
            <g key={n}>
              <line x1={x} y1={by} x2={x} y2={y} />
              <path d={`M${x - 9} ${y + 7}Q${x} ${y - 5} ${x + 9} ${y + 7}Z`} />
            </g>
          );
        })}
        {hotel ? (
          <>
            <rect x={bx + 18} y={by + bh - 26} width={bw * 0.45} height={16} />
            <rect x={bx + bw * 0.65} y={by + 14} width={bw * 0.25} height={bh * 0.45} />
          </>
        ) : (
          <>
            <line x1={bx + 14} y1={ty} x2={bx + bw - 14} y2={ty} />
            {[0, 1, 2, 3].map((n) => {
              const x = bx + 24 + (n * (bw - 48)) / 3;
              return <line key={n} x1={x} y1={ty} x2={x} y2={ty + 10} />;
            })}
          </>
        )}
      </g>
      <g fill="var(--gold)" fontFamily="IBM Plex Mono, monospace" fontSize="9" opacity=".8">
        <text x="12" y="290">{kind}</text>
        <text x="388" y="290" textAnchor="end">1:50</text>
      </g>
    </svg>
  );
}
