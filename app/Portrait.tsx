"use client";
import { useEffect, useRef, useState } from "react";

// Small halftone poster (upper body). Tap to open the full-body colour photo at about half the screen.
export default function Portrait({ name }: { name: string }) {
  const [on, setOn] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!on) return;
    close.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); btn.current?.focus(); };
  }, [on]);
  return (
    <>
      <button ref={btn} type="button" className="portrait" aria-haspopup="dialog" aria-label={`${name} 網點肖像，點一下看彩色全身照`} onClick={() => setOn(true)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/portrait-halftone.png" alt="" width={640} height={960} />
        <span className="pc tl" /><span className="pc br" />
        <span className="cap">TAP</span>
      </button>
      <div className={`pview${on ? " on" : ""}`} role="dialog" aria-modal="true" aria-label={`${name} 全身照`} aria-hidden={!on} onClick={() => setOn(false)}>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/portrait.jpg" alt={`${name} 全身照`} width={720} height={1080} loading="lazy" />
          <span className="pc tl" /><span className="pc br" />
          <figcaption>{name}<span>A-000　PORTRAIT</span></figcaption>
        </figure>
        <button ref={close} type="button" className="px" tabIndex={on ? 0 : -1} aria-label="關閉">×</button>
      </div>
    </>
  );
}
