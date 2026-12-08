"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { site, instagramDm } from "@/content/site";
import { cakes } from "@/content/cakes";

const occasions = ["Birthday", "Anniversary", "Wedding", "Baby shower", "Festival", "Just because", "Other"];
const sizes = ["Bento / mini", "0.5 kg", "1 kg", "1.5 kg", "2 kg or more", "Not sure yet"];
const flavours = [...new Set(cakes.map((c) => c.flavour).filter(Boolean) as string[]), "Other / suggest one"];

function localDate(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

type F = { name: string; phone: string; occasion: string; date: string; mode: string; size: string; flavour: string; design: string; writing: string };
const empty: F = { name: "", phone: "", occasion: "Birthday", date: "", mode: "Pickup", size: "1 kg", flavour: flavours[0] ?? "", design: "", writing: "" };

export function EnquiryForm({ preset }: { preset?: string }) {
  const [f, setF] = useState<F>({ ...empty, design: preset ? `Like the "${preset}"` : "" });
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const min = useMemo(() => localDate(1), []);
  const soon = f.date && f.date < localDate(2);

  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const message = () =>
    [
      `Hi ${site.name}, I'd like to order a custom cake.`,
      `Name: ${f.name}`,
      `WhatsApp: ${f.phone}`,
      `Occasion: ${f.occasion}`,
      `Date needed: ${f.date}`,
      `Pickup or delivery: ${f.mode}`,
      `Size: ${f.size}`,
      `Flavour: ${f.flavour}`,
      f.design && `Design idea: ${f.design}`,
      f.writing && `Message on cake: ${f.writing}`,
      `I'll share a reference photo here.`,
    ]
      .filter(Boolean)
      .join("\n");

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n: typeof err = {};
    if (!f.name.trim()) n.name = "Please add your name.";
    if (f.phone.replace(/\D/g, "").length < 10) n.phone = "Please add a 10-digit number.";
    if (!f.date) n.date = "Please pick a date.";
    setErr(n);
    if (Object.keys(n).length) return;
    const text = message();
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setDone(text);
    } else {
      await copy(text);
      setDone(text);
    }
  };

  if (done) {
    return (
      <div className="bg-white border border-line rounded-xl p-6 sm:p-8 grid gap-5" role="status">
        <h3 className="flex items-center gap-2"><Check className="text-wine" aria-hidden /> Your enquiry is ready</h3>
        {site.whatsapp ? (
          <p>WhatsApp has opened with your details. Press send there, then add a reference photo if you have one.</p>
        ) : (
          <p>{copied ? "We copied your details." : "Copy your details below."} Open Instagram, paste them in a message to @{site.instagram}, and add a reference photo if you have one.</p>
        )}
        <pre className="whitespace-pre-wrap bg-porcelain rounded-lg p-4 text-[.92rem] font-sans">{done}</pre>
        <div className="flex flex-wrap gap-3">
          {!site.whatsapp && (
            <a href={instagramDm} target="_blank" rel="noopener" className="btn btn-wine"><MessageCircle size={18} aria-hidden /> Open Instagram</a>
          )}
          <button type="button" className="btn btn-line text-wine" onClick={() => copy(done)}>
            <Copy size={18} aria-hidden /> {copied ? "Copied" : "Copy details"}
          </button>
          <button type="button" className="btn text-muted underline underline-offset-4" onClick={() => { setDone(null); setCopied(false); }}>Edit enquiry</button>
        </div>
      </div>
    );
  }

  const E = ({ k }: { k: keyof F }) => (err[k] ? <p className="text-[.88rem] text-wine" role="alert">{err[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="bg-white border border-line rounded-xl p-6 sm:p-8 grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field"><label htmlFor="q-name">Your name</label><input id="q-name" value={f.name} onChange={set("name")} autoComplete="name" /><E k="name" /></div>
        <div className="field"><label htmlFor="q-phone">WhatsApp number</label><input id="q-phone" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" /><E k="phone" /></div>
        <div className="field"><label htmlFor="q-occasion">Occasion</label><select id="q-occasion" value={f.occasion} onChange={set("occasion")}>{occasions.map((o) => <option key={o}>{o}</option>)}</select></div>
        <div className="field">
          <label htmlFor="q-date">Date needed</label>
          <input id="q-date" type="date" min={min} value={f.date} onChange={set("date")} />
          <E k="date" />
          {soon && <p className="text-[.88rem] text-muted">We need {site.preorder} notice. We will confirm if this date works.</p>}
        </div>
        <div className="field"><label htmlFor="q-mode">Pickup or delivery</label><select id="q-mode" value={f.mode} onChange={set("mode")}><option>Pickup</option><option>Delivery</option><option>Not sure yet</option></select></div>
        <div className="field"><label htmlFor="q-size">Size</label><select id="q-size" value={f.size} onChange={set("size")}>{sizes.map((o) => <option key={o}>{o}</option>)}</select></div>
        <div className="field sm:col-span-2"><label htmlFor="q-flavour">Flavour</label><select id="q-flavour" value={f.flavour} onChange={set("flavour")}>{flavours.map((o) => <option key={o}>{o}</option>)}</select></div>
        <div className="field sm:col-span-2"><label htmlFor="q-design">Design idea</label><textarea id="q-design" value={f.design} onChange={set("design")} placeholder="Colours, theme, character, topper…" /></div>
        <div className="field sm:col-span-2"><label htmlFor="q-writing">Message on the cake (optional)</label><input id="q-writing" value={f.writing} onChange={set("writing")} placeholder="Happy Birthday Riya" /></div>
      </div>
      <p className="text-[.9rem] text-muted">All our cakes are 100% eggless. Have a reference photo? You can send it in the chat after this.</p>
      <button type="submit" className="btn btn-wine justify-self-start">
        <MessageCircle size={18} aria-hidden /> {site.whatsapp ? "Send on WhatsApp" : "Prepare my enquiry"}
      </button>
    </form>
  );
}
