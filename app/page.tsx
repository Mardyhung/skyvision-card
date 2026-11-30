import { getSettings } from "@/lib/store";
import { SITE } from "@/lib/defaults";
import { siteImage } from "@/lib/img";
import Portrait from "./Portrait";
import LineDrawing from "./LineDrawing";
import Contact from "./Contact";

export const dynamic = "force-dynamic";

const short = (c?: string) => (c ?? "").replace("空間", "").replace("飯店旅宿", "旅宿") || "作品";

export default async function Card() {
  const s = await getSettings();
  const p = s.profile;
  const now = new Date();
  const Y = Number(now.toLocaleString("en-US", { timeZone: "Asia/Taipei", year: "numeric" }));
  const today = now.toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" }).replaceAll("-", ".");

  return (
    <main className="card">
      <header className="top">
        <div className="brand">
          <span className="mark" role="img" aria-label="晴天見 SKY VISION 標誌" />
          <span className="word" role="img" aria-label="SKY VISION" />
        </div>
        <span className="sheetno">A-001</span>
      </header>

      <section className="hero">
        <span className="crop tl" /><span className="crop tr" /><span className="crop bl" /><span className="crop br" />
        <div className="meta"><span>名片 比例 1:1</span><span>{today}</span></div>
        <div className="nm">
          <div className="guide t"><span>cap 880</span></div>
          <div className="vguide" />
          <h1>{p.name}{p.nickname && <small>{p.nickname}</small>}</h1>
          <div className="guide b"><span>baseline 0</span></div>
        </div>
        <div className="idrow">
          <div>
            <a className="tel" href={`tel:${p.phone}`}>{p.phoneDisplay}</a>
            <p className="role">{p.title}<small>{p.line}</small></p>
          </div>
          <Portrait name={p.name} />
        </div>
        <div className="span" role="img" aria-label={`${p.since} 年開業至今 ${Y - p.since} 年`}>
          <svg className="dim" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
            <path className="ln" d="M1 14H299M1 6v16M299 6v16M1 14l8-4M1 14l8 4M299 14l-8-4M299 14l-8 4" />
          </svg>
          <span className="yrs">{Y - p.since}<small>年</small></span>
          <span className="ends"><span>{p.since}</span><span>{Y}</span></span>
        </div>
      </section>

      <Contact phone={p.phone} website={p.website} qr={p.lineQr ? `/qr?v=${encodeURIComponent(p.lineQr)}` : ""} lineUrl={p.lineUrl} name={p.name} />

      {s.awards.items.length > 0 && (
        <section className="sec">
          <div className="sh"><h2>國際獎項</h2><span>{p.since} 至今</span></div>
          <div className="awards">
            <span className="big">{s.awards.count}<small>項國際設計獎</small></span>
            <div className="alist" tabIndex={0} aria-label="獎項清單，可上下滑動">
              {s.awards.items.map((a, i) => (
                <div key={i}><b>{a.year}</b>{a.text}</div>
              ))}
            </div>
          </div>
          {s.awards.items.length > 4 && <p className="swipe">上下滑動看全部 {s.awards.items.length} 筆</p>}
        </section>
      )}

      {s.works.length > 0 && (
        <section className="sec">
          <div className="sh"><h2>近期作品</h2><span>{s.works.length} 件</span></div>
          <div className="works">
            {s.works.map((w, i) => (
              <a className="sheet" key={w.slug} href={`${SITE}/projects/${encodeURIComponent(w.slug)}`}>
                {w.image ? (
                  <div className="plate photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={siteImage(w.image)} alt={`${w.title} 空間照片`} loading={i < 2 ? "eager" : "lazy"} />
                    <span className="tick" />
                  </div>
                ) : (
                  <div className="plate"><LineDrawing seed={w.slug} kind={short(w.category)} /></div>
                )}
                <div className="tb">
                  <div className="t">{w.title}<small>{w.subtitle}</small></div>
                  <div className="n">{short(w.category)}<br />A-{String(i + 2).padStart(3, "0")}</div>
                </div>
              </a>
            ))}
          </div>
          <p className="swipe">左右滑動，點圖紙看完整案例</p>
        </section>
      )}

      {s.social.length > 0 && (
        <section className="sec">
          <div className="sh"><h2>晴天見設計／{p.handle}</h2><span>社群</span></div>
          <div className="social">
            {s.social.map((l) => (
              <a key={l.label + l.url} href={l.url}>{l.label}<span>{l.label.slice(0, 1).toUpperCase()}</span></a>
            ))}
          </div>
        </section>
      )}

      <footer className="foot"><p>{p.motto}</p><span className="mark" aria-hidden="true" /></footer>
    </main>
  );
}
