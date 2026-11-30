"use client";
import { useState } from "react";

export default function Login() {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (res.ok) location.reload();
    else {
      setErr(((await res.json().catch(() => ({}))) as { error?: string }).error || "登入失敗");
      setBusy(false);
    }
  }
  return (
    <form className="login" onSubmit={submit}>
      <span className="mark" aria-hidden="true" style={{ width: 34, height: 34 }} />
      <h1 style={{ font: "400 26px var(--serif)", margin: "14px 0 18px" }}>名片後台</h1>
      <label className="fld" htmlFor="pw">密碼
        <input id="pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} />
      </label>
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={busy || !pw}>{busy ? "登入中" : "登入"}</button>
        {err && <span className="status err" role="alert">{err}</span>}
      </div>
    </form>
  );
}
