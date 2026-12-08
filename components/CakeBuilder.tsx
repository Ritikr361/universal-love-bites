"use client";

import { useState } from "react";
import { MessageCircle, RotateCcw } from "lucide-react";
import { CakeArt } from "./CakeArt";
import type { Art } from "@/content/cakes";
import { cakes } from "@/content/cakes";
import { site } from "@/content/site";
import { orderLink } from "@/lib/order";

/** "Sketch your cake": rang, shape, sajawat chuno, chitra turant badle, phir WhatsApp par bhejo. */

const shapes = [
  { id: "bento", label: "Bento / mini", size: "bento" },
  { id: "one", label: "Celebration cake", size: "size to discuss" },
] as const;

const colours = [
  { id: "ivory", label: "Ivory", cream: "#FFFBF4", side: "#EFE6DA", bg: "#F4EBDF", text: "#6E1A2C" },
  { id: "blush", label: "Blush pink", cream: "#F4CDD2", side: "#E8B3BB", bg: "#F7E6E4", text: "#6E1A2C" },
  { id: "lavender", label: "Lavender", cream: "#D9CCEB", side: "#C6B5E0", bg: "#EDE8F3", text: "#4A2C6E" },
  { id: "butter", label: "Butter yellow", cream: "#F6DE8D", side: "#EACB6A", bg: "#F6EEDA", text: "#6E1A2C" },
  { id: "choc", label: "Chocolate", cream: "#6B3A26", side: "#55301F", bg: "#EFE4DA", text: "#F6E3BE" },
] as const;

const decors = [
  { id: "hearts", label: "Tiny hearts", accent: "#B23A52" },
  { id: "petals", label: "Rose & pistachio", accent: "#A3243F" },
  { id: "gold", label: "Gold sparkle + topper", accent: "#C8A15A" },
  { id: "drip", label: "Chocolate drip", accent: "#4A2418" },
  { id: "spheres", label: "Pearls & spheres", accent: "#B23A52" },
  { id: "rosettes", label: "Piped rosettes", accent: "#F2C4C6" },
] as const;

const flavours = [...new Set(cakes.map((c) => c.flavour).filter(Boolean) as string[])];

type S = { shape: (typeof shapes)[number]["id"]; colour: (typeof colours)[number]["id"]; decor: (typeof decors)[number]["id"]; text: string; flavour: string; date: string };
const start: S = { shape: "one", colour: "blush", decor: "gold", text: "Happy Birthday", flavour: flavours[0] ?? "", date: "" };

function Swatches<T extends string>({ label, items, value, onPick, render }: { label: string; items: readonly { id: T; label: string }[]; value: T; onPick: (v: T) => void; render?: (id: T) => React.ReactNode }) {
  return (
    <fieldset className="grid gap-2.5">
      <legend className="font-medium mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <button key={it.id} type="button" className="chip flex items-center gap-2" aria-pressed={value === it.id} onClick={() => onPick(it.id)}>
            {render?.(it.id)}
            {it.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function CakeBuilder() {
  const [s, setS] = useState<S>(start);
  const col = colours.find((c) => c.id === s.colour)!;
  const dec = decors.find((d) => d.id === s.decor)!;
  const shape = shapes.find((x) => x.id === s.shape)!;
  const art: Art = {
    bg: col.bg,
    cream: col.cream,
    side: col.side,
    decor: dec.id,
    accent: dec.id === "rosettes" && s.colour === "blush" ? "#FFFBF4" : dec.accent,
    tiers: 1,
    mini: s.shape === "bento",
    textColor: col.text,
  };
  const msg = [
    `Hi ${site.name}, I sketched this cake on your website:`,
    `Shape: ${shape.label} (${shape.size})`,
    `Colour: ${col.label}`,
    `Decoration: ${dec.label}`,
    s.text && `Message on cake: ${s.text}`,
    s.flavour && `Flavour: ${s.flavour}`,
    s.date && `Date needed: ${s.date}`,
    "Please share the price and availability.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] items-start">
      <div className="sticky top-[68px] z-10 bg-ivory/95 backdrop-blur py-3 -mx-2 px-2 lg:top-24 lg:bg-transparent lg:backdrop-blur-none lg:py-0 grid gap-3">
        <div className="relative rounded-t-full overflow-hidden aspect-[4/5] max-w-[170px] sm:max-w-[320px] lg:max-w-[440px] w-full mx-auto border border-gold/60 shadow-[0_30px_60px_-30px_rgba(68,14,27,.6)]">
          <CakeArt art={art} label={`Sketch: ${shape.label} ${col.label} cake with ${dec.label}`} text={s.text.slice(0, 22)} />
        </div>
        <p className="hidden sm:block text-center text-[.9rem] text-muted">A quick sketch. We finalise the real design with you on WhatsApp.</p>
      </div>

      <div className="grid gap-7 bg-white/70 border border-line rounded-2xl p-6 sm:p-8">
        <Swatches label="1. Shape" items={shapes} value={s.shape} onPick={(v) => setS({ ...s, shape: v })} />
        <Swatches
          label="2. Colour"
          items={colours}
          value={s.colour}
          onPick={(v) => setS({ ...s, colour: v })}
          render={(id) => <span className="w-4 h-4 rounded-full ring-1 ring-black/15" style={{ background: colours.find((c) => c.id === id)!.cream }} />}
        />
        <Swatches label="3. Decoration" items={decors} value={s.decor} onPick={(v) => setS({ ...s, decor: v })} />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field sm:col-span-2">
            <label htmlFor="b-text">4. Message on the cake</label>
            <input id="b-text" maxLength={22} value={s.text} onChange={(e) => setS({ ...s, text: e.target.value })} placeholder="Happy Birthday Riya" />
          </div>
          <div className="field">
            <label htmlFor="b-flavour">Flavour</label>
            <select id="b-flavour" value={s.flavour} onChange={(e) => setS({ ...s, flavour: e.target.value })}>
              {flavours.map((f) => <option key={f}>{f}</option>)}
              <option>Suggest one for me</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="b-date">Date needed</label>
            <input id="b-date" type="date" value={s.date} onChange={(e) => setS({ ...s, date: e.target.value })} />
          </div>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <a href={orderLink(msg)} target="_blank" rel="noopener" className="btn btn-wine"><MessageCircle size={18} aria-hidden /> Send this design on WhatsApp</a>
          <button type="button" className="btn text-muted" onClick={() => setS(start)}><RotateCcw size={16} aria-hidden /> Start over</button>
        </div>
        <p className="text-[.88rem] text-muted">100% eggless. Please order {site.preorder} ahead. Add a reference photo in the chat if you have one.</p>
      </div>
    </div>
  );
}
