"use client";
import { useState } from "react";

// Small halftone poster (upper body). Tap to reveal the full-body colour photo.
export default function Portrait({ name }: { name: string }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className={`portrait${on ? " on" : ""}`} aria-pressed={on} aria-label={on ? `${name} 全身彩色照片，點一下換回網點` : `${name} 網點肖像，點一下看彩色全身照`} onClick={() => setOn((v) => !v)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ht" src="/portrait-halftone.png" alt="" width={640} height={960} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cl" src="/portrait.jpg" alt="" width={720} height={1080} loading="lazy" />
      <span className="pc tl" /><span className="pc br" />
      <span className="cap">{on ? "FULL" : "TAP"}</span>
    </button>
  );
}
