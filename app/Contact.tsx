"use client";
import { useEffect, useRef, useState } from "react";

type Props = { phone: string; website: string; qr: string; lineUrl: string; name: string };

export default function Contact({ phone, website, qr, lineUrl, name }: Props) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const btn = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const shut = () => { setOpen(false); btn.current?.focus(); };

  async function share() {
    setMsg("");
    try {
      const blob = await fetch(qr).then((r) => r.blob());
      const file = new File([blob], "line-qr.png", { type: blob.type || "image/png" });
      const data: ShareData = { title: `${name} 的 LINE`, text: lineUrl ? `加 ${name} 的 LINE：${lineUrl}` : `${name} 的 LINE QR code`, files: [file] };
      if (navigator.canShare?.(data)) return await navigator.share(data);
      if (navigator.share) return await navigator.share({ title: data.title, text: data.text, url: lineUrl || location.href });
      await navigator.clipboard.writeText(lineUrl || location.href);
      setMsg("已複製連結");
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setMsg("這台裝置不支援分享，請改用「存圖」");
    }
  }

  const items = [
    <a key="tel" href={`tel:${phone}`}><b>01</b>打電話</a>,
    <a key="vcf" href="/vcard?openExternalBrowser=1"><b>02</b>存聯絡人</a>,
    ...(qr ? [<button key="qr" ref={btn} type="button" aria-expanded={open} aria-controls="qr-drawer" onClick={() => setOpen(true)}><b>03</b>LINE QR</button>] : []),
    <a key="web" href={website}><b>{qr ? "04" : "03"}</b>公司官網</a>,
  ];

  return (
    <>
      <nav className="cta" aria-label="聯絡" style={{ ["--n" as string]: items.length }}>{items}</nav>
      {qr && (
        <>
          <div className={`sheet-bg${open ? " open" : ""}`} onClick={shut} aria-hidden="true" />
          <div id="qr-drawer" className={`drawer${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="LINE QR code" aria-hidden={!open}>
            <div className="grip" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <h3>LINE QR code</h3>
              <button ref={close} type="button" onClick={shut} style={{ background: "none", border: 0, color: "var(--mute)", font: "13px var(--sans)", cursor: "pointer", padding: 8 }}>關閉</button>
            </div>
            <p>掃描加 {name} 好友，或分享給需要的人。</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="qr" src={qr} alt={`${name} 的 LINE QR code`} />
            <div className="acts">
              <button type="button" className="pri" onClick={share}>分享</button>
              <a href={`${qr}&download=1&openExternalBrowser=1`} download>存圖</a>
            </div>
            <p className="msg" role="status">{msg}</p>
          </div>
        </>
      )}
    </>
  );
}
