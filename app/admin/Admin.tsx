"use client";
import { useEffect, useMemo, useState } from "react";
import type { Catalog, CatalogItem, Settings, Work } from "@/lib/types";
import { siteImage } from "@/lib/img";

type Status = { text: string; err?: boolean };

const OG_CHOICES = [
  { key: "centered", label: "A 置中" },
  { key: "titleblock", label: "B 圖框標題欄" },
  { key: "vertical", label: "C 直書" },
  { key: "disciplines", label: "D 專業大字" },
];

export default function Admin() {
  const [s, setS] = useState<Settings | null>(null);
  const [catalog, setCatalog] = useState<Catalog>({ syncedAt: "", source: "", items: [] });
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>({ text: "" });
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/api/settings").then(async (r) => {
      if (!r.ok) return setStatus({ text: "讀取失敗，請重新登入", err: true });
      const d = (await r.json()) as { settings: Settings; catalog: Catalog };
      setS(d.settings);
      setCatalog(d.catalog);
    });
  }, []);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = (fn: (d: Settings) => void) => {
    setS((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
    setDirty(true);
    setStatus({ text: "有未儲存的修改" });
  };

  const onCard = useMemo(() => new Set(s?.works.map((w) => w.slug)), [s]);
  const results = useMemo(() => {
    const k = q.trim().toLowerCase();
    return catalog.items.filter((i) => !onCard.has(i.slug) && (!k || `${i.title} ${i.subtitle} ${i.category} ${(i.tags ?? []).join(" ")}`.toLowerCase().includes(k))).slice(0, 40);
  }, [catalog, q, onCard]);

  async function save() {
    if (!s) return;
    setBusy(true);
    const r = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
    setBusy(false);
    if (r.ok) { setDirty(false); setStatus({ text: "已儲存，名片已更新" }); }
    else setStatus({ text: ((await r.json().catch(() => ({}))) as { error?: string }).error || "儲存失敗", err: true });
  }

  async function sync() {
    if (dirty && !confirmLeave()) return;
    setBusy(true);
    setStatus({ text: "正在從官網同步作品" });
    const r = await fetch("/api/sync", { method: "POST" });
    setBusy(false);
    if (!r.ok) return setStatus({ text: ((await r.json().catch(() => ({}))) as { error?: string }).error || "同步失敗", err: true });
    const d = (await r.json()) as { catalog: Catalog; settings: Settings };
    setCatalog(d.catalog);
    setS(d.settings);
    setDirty(false);
    setStatus({ text: `已同步 ${d.catalog.items.length} 件作品` });
  }
  const confirmLeave = () => { setStatus({ text: "請先儲存目前的修改，再同步", err: true }); return false; };

  async function uploadQr(f: File) {
    if (dirty) return setStatus({ text: "請先儲存目前的修改，再上傳", err: true });
    setBusy(true);
    setStatus({ text: "上傳中" });
    const fd = new FormData();
    fd.append("file", f);
    const r = await fetch("/api/qr", { method: "POST", body: fd });
    setBusy(false);
    if (!r.ok) return setStatus({ text: ((await r.json().catch(() => ({}))) as { error?: string }).error || "上傳失敗", err: true });
    setS(((await r.json()) as { settings: Settings }).settings);
    setStatus({ text: "QR code 已更新" });
  }
  async function removeQr() {
    if (dirty) return setStatus({ text: "請先儲存目前的修改", err: true });
    const r = await fetch("/api/qr", { method: "DELETE" });
    if (r.ok) { setS(((await r.json()) as { settings: Settings }).settings); setStatus({ text: "已移除 QR code" }); }
  }

  const add = (i: CatalogItem) => update((d) => { if (d.works.length < 12) d.works.push({ ...i, mode: i.image ? "photo" : "line" }); });
  const move = (i: number, by: number) => update((d) => { const j = i + by; [d.works[i], d.works[j]] = [d.works[j], d.works[i]]; });
  const remove = (i: number) => update((d) => { d.works.splice(i, 1); });
  const setMode = (i: number, m: Work["mode"]) => update((d) => { d.works[i].mode = m; });

  if (!s) return <main className="adm"><p className="status">{status.text || "讀取中"}</p></main>;
  const p = s.profile;
  const field = (key: keyof Settings["profile"], label: string, type = "text") => (
    <label className="fld">{label}
      <input type={type} value={String(p[key] ?? "")} onChange={(e) => update((d) => { (d.profile[key] as string | number) = type === "number" ? Number(e.target.value) : e.target.value; })} />
    </label>
  );
  const syncedText = catalog.syncedAt ? new Date(catalog.syncedAt).toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false }) : "還沒同步過";

  return (
    <main className="adm">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h1>名片後台</h1>
          <p className="note">改完按下方「儲存」，名片馬上更新。<a href="/" target="_blank" rel="noreferrer">看名片</a></p>
        </div>
        <button className="btn ghost" onClick={async () => { await fetch("/api/logout", { method: "POST" }); location.reload(); }}>登出</button>
      </div>

      <h2>名片上的作品（{s.works.length}/12）</h2>
      {s.works.length === 0 && <p className="note">還沒選作品，從下面的官網清單加入。</p>}
      <ul className="list">
        {s.works.map((w, i) => (
          <li key={w.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {w.image ? <img className="thumb" src={siteImage(w.image, 128)} alt="" /> : <span className="thumb" />}
            <div>{w.title}<small>{w.subtitle}，{w.category}</small></div>
            <div className="ctl">
              <select aria-label={`${w.title} 顯示方式`} value={w.mode} onChange={(e) => setMode(i, e.target.value as Work["mode"])}>
                <option value="photo" disabled={!w.image}>照片</option>
                <option value="line">線稿</option>
              </select>
              <button aria-label="上移" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button aria-label="下移" disabled={i === s.works.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button aria-label={`從名片移除 ${w.title}`} onClick={() => remove(i)}>移除</button>
            </div>
          </li>
        ))}
      </ul>

      <h2>官網作品清單</h2>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
        <p className="note">共 {catalog.items.length} 件，上次同步：{syncedText}。同步也會更新獎項清單。</p>
        <button className="btn ghost" disabled={busy} onClick={sync}>從官網同步</button>
      </div>
      <input className="search" type="search" placeholder="搜尋案名、類型，例如 燒肉、飯店" value={q} onChange={(e) => setQ(e.target.value)} aria-label="搜尋官網作品" />
      <ul className="list" style={{ marginTop: 10 }}>
        {results.map((i) => (
          <li key={i.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {i.image ? <img className="thumb" src={siteImage(i.image, 128)} alt="" loading="lazy" /> : <span className="thumb" />}
            <div>{i.title}<small>{i.subtitle}，{i.category}</small></div>
            <div className="ctl"><button disabled={s.works.length >= 12} onClick={() => add(i)}>加入</button></div>
          </li>
        ))}
        {catalog.items.length === 0 && <li className="pair"><span className="note">按「從官網同步」抓作品清單。</span></li>}
      </ul>

      <h2>個人資料</h2>
      <div className="fgrid">
        {field("name", "姓名")}
        {field("nickname", "名字後的小字（例如 周董）")}
        {field("handle", "網路名稱")}
        {field("title", "職稱")}
        {field("line", "一句話介紹")}
        {field("phoneDisplay", "電話（顯示用）")}
        {field("phone", "電話（撥號用，+886 開頭）")}
        {field("email", "Email", "email")}
        {field("website", "官網網址", "url")}
        {field("since", "開業年份", "number")}
        {field("motto", "頁尾標語")}
      </div>

      <h2>LINE QR code</h2>
      <div className="row" style={{ alignItems: "flex-start" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.lineQr ? <img src={`/qr?v=${encodeURIComponent(p.lineQr)}`} alt="目前的 LINE QR code" style={{ width: 120, height: 120, background: "#fff", padding: 6, objectFit: "contain" }} /> : <p className="note">還沒上傳。上傳後名片會多一顆「LINE QR」按鈕。</p>}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label className="btn ghost" style={{ display: "inline-block" }}>
            {p.lineQr ? "換一張" : "上傳 QR code 圖片"}
            <input type="file" accept="image/png,image/jpeg,image/webp" style={{ display: "none" }} onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadQr(f); e.target.value = ""; }} />
          </label>
          {p.lineQr && <button className="btn ghost" onClick={removeQr}>移除</button>}
        </div>
      </div>
      <div className="fgrid" style={{ marginTop: 12 }}>
        <label className="fld">LINE 加好友連結（選填，分享時一起帶出去）
          <input type="url" placeholder="https://line.me/ti/p/..." value={p.lineUrl} onChange={(e) => update((d) => { d.profile.lineUrl = e.target.value; })} />
        </label>
      </div>

      <h2>獎項</h2>
      <div className="fgrid">
        <label className="fld">國際獎項總數
          <input type="number" value={s.awards.count} onChange={(e) => update((d) => { d.awards.count = Number(e.target.value); })} />
        </label>
      </div>
      <ul className="list" style={{ marginTop: 12 }}>
        {s.awards.items.map((a, i) => (
          <li className="pair" key={i} style={{ gridTemplateColumns: "90px minmax(0,1fr) auto" }}>
            <input className="search" value={a.year} aria-label="年份" onChange={(e) => update((d) => { d.awards.items[i].year = e.target.value; })} />
            <input className="search" value={a.text} aria-label="獎項名稱" onChange={(e) => update((d) => { d.awards.items[i].text = e.target.value; })} />
            <div className="ctl"><button onClick={() => update((d) => { d.awards.items.splice(i, 1); })}>刪除</button></div>
          </li>
        ))}
      </ul>
      <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => update((d) => { d.awards.items.unshift({ year: String(new Date().getFullYear()), text: "" }); })}>新增獎項</button>

      <h2>社群連結</h2>
      <ul className="list">
        {s.social.map((l, i) => (
          <li className="pair" key={i} style={{ gridTemplateColumns: "140px minmax(0,1fr) auto" }}>
            <input className="search" value={l.label} aria-label="名稱" onChange={(e) => update((d) => { d.social[i].label = e.target.value; })} />
            <input className="search" value={l.url} aria-label="網址" onChange={(e) => update((d) => { d.social[i].url = e.target.value; })} />
            <div className="ctl">
              <button aria-label="上移" disabled={i === 0} onClick={() => update((d) => { [d.social[i - 1], d.social[i]] = [d.social[i], d.social[i - 1]]; })}>↑</button>
              <button onClick={() => update((d) => { d.social.splice(i, 1); })}>刪除</button>
            </div>
          </li>
        ))}
      </ul>
      <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => update((d) => { d.social.push({ label: "Podcast", url: "https://" }); })}>新增連結</button>

      <h2>LINE 預覽圖</h2>
      <div className="ogpick" role="radiogroup" aria-label="預覽圖版型">
        {OG_CHOICES.map((o) => (
          <label key={o.key} className={`ogopt${s.og.layout === o.key ? " on" : ""}`}>
            <input type="radio" name="oglayout" value={o.key} checked={s.og.layout === o.key} onChange={() => update((d) => { d.og.layout = o.key; })} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/og/${o.key}?v=${encodeURIComponent(s.updatedAt)}`} alt="" loading="lazy" />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      <p className="note" style={{ margin: "8px 0 14px" }}>縮圖顯示的是上次儲存的文字。改完文字先儲存，再重新整理就會看到。</p>
      <div className="fgrid" style={{ marginBottom: 12 }}>
        <label className="fld">圖上的公司名<input value={s.og.firm} onChange={(e) => update((d) => { d.og.firm = e.target.value; })} /></label>
        <label className="fld">圖上的三個專業（用／分開）<input value={s.og.tags} onChange={(e) => update((d) => { d.og.tags = e.target.value; })} /></label>
      </div>
      <div className="fgrid">
        <label className="fld">標題<input value={s.og.title} onChange={(e) => update((d) => { d.og.title = e.target.value; })} /></label>
        <label className="fld">描述<input value={s.og.description} onChange={(e) => update((d) => { d.og.description = e.target.value; })} /></label>
      </div>
      <p className="note" style={{ marginTop: 8 }}>LINE 會快取預覽一段時間，改完可能要幾天才會在舊對話裡更新。</p>

      <div className="bar">
        <div className="in">
          <span className={`status${status.err ? " err" : ""}`} role="status">{status.text}</span>
          <button className="btn" disabled={busy || !dirty} onClick={save}>{busy ? "處理中" : "儲存"}</button>
        </div>
      </div>
    </main>
  );
}
