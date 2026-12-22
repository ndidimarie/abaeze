"use client";
import { useState } from "react";
import { MAILCHIMP_URL } from "@/lib/site";

// Posts to Mailchimp's embedded-form endpoint (JSONP, so it works on a static site).
// Audience fields used: EMAIL, FNAME, PAYWITH, MESSAGE, SOURCE.
function jsonp(url) {
  return new Promise((resolve, reject) => {
    const cb = "mc_cb_" + Math.random().toString(36).slice(2);
    const s = document.createElement("script");
    const done = () => { delete window[cb]; s.remove(); };
    window[cb] = (data) => { done(); resolve(data); };
    s.onerror = () => { done(); reject(new Error("network")); };
    s.src = url + "&c=" + cb;
    document.body.appendChild(s);
    setTimeout(() => { if (window[cb]) { done(); reject(new Error("timeout")); } }, 15000);
  });
}
const clean = (m) => String(m || "").replace(/<[^>]*>/g, "").replace(/^\d+\s-\s/, "").trim();

export default function MailchimpForm({ source, fields, submitText, thanks }) {
  const [values, setValues] = useState({});
  const [status, setStatus] = useState("idle");
  const [msg, setMsg] = useState("");
  const set = (k, v) => setValues((s) => ({ ...s, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    if (!values.EMAIL || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.EMAIL)) { setStatus("error"); setMsg("Please enter a valid email address."); return; }
    for (const f of fields) if (f.required && !values[f.name]) { setStatus("error"); setMsg(`Please fill in ${f.label.toLowerCase()}.`); return; }
    if (!MAILCHIMP_URL) { setStatus("error"); setMsg("Sign-ups open very soon. Please check back shortly."); return; }
    setStatus("sending"); setMsg("");
    const u = new URL(MAILCHIMP_URL.replace("/post?", "/post-json?"));
    const p = u.searchParams;
    Object.entries({ ...values, SOURCE: source }).forEach(([k, v]) => v && p.set(k, v));
    p.set(`b_${p.get("u")}_${p.get("id")}`, ""); // Mailchimp's bot trap, left empty
    try {
      const r = await jsonp(u.toString());
      if (r.result === "success") { setStatus("done"); setMsg(/confirm/i.test(r.msg) ? "Almost done: check your inbox and confirm your email." : thanks); }
      else if (/already subscribed/i.test(r.msg)) { setStatus("done"); setMsg("You're already on the list. Thank you!"); }
      else { setStatus("error"); setMsg(clean(r.msg) || "Something went wrong. Please try again."); }
    } catch { setStatus("error"); setMsg("We couldn't reach the sign-up service. Please try again."); }
  }

  if (status === "done") return <div className="mcthanks" role="status">{msg}</div>;
  return (
    <form className="mcform" onSubmit={submit} noValidate>
      {fields.map((f) => (
        <div className="lf-field" key={f.name}>
          <label htmlFor={"mc-" + source + f.name}>{f.label}{!f.required && <span className="optl"> (optional)</span>}</label>
          {f.type === "select" ? (
            <select id={"mc-" + source + f.name} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)}>
              <option value="">Choose one</option>
              {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea id={"mc-" + source + f.name} maxLength={255} placeholder={f.placeholder} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} />
          ) : (
            <input id={"mc-" + source + f.name} type={f.type || "text"} placeholder={f.placeholder} autoComplete={f.auto} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} />
          )}
        </div>
      ))}
      <button type="submit" className="btn btn-gold mcbtn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : submitText}</button>
      {status === "error" && <p className="mcerr" role="alert">{msg}</p>}
      <p className="mcfine">We&apos;ll only email you about ABAEZE. Unsubscribe anytime.</p>
    </form>
  );
}
