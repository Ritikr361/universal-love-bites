"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cakes, categories, extraPhotos, type CategoryId } from "@/content/cakes";
import { CakePhoto } from "./CakePhoto";

const shapes = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];

export function Gallery() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  type Item = { key: string; name: string; short: string; img: React.ReactNode };
  const fromCakes: Item[] = (cat === "all" ? cakes : cakes.filter((c) => c.category === cat)).map((c) => ({ key: c.slug, name: c.name, short: c.short, img: <CakePhoto cake={c} /> }));
  // eslint-disable-next-line @next/next/no-img-element
  const extras: Item[] = cat === "all" ? extraPhotos.map((p) => ({ key: p.src, name: p.alt, short: "", img: <img src={p.src} alt={p.alt} loading="lazy" /> })) : [];
  const list = [...fromCakes, ...extras];
  const used = categories.filter((c) => cakes.some((k) => k.category === c.id));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i! + 1) % list.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i! - 1 + list.length) % list.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, list.length]);

  const cur = open !== null ? list[open] : null;

  return (
    <div className="grid gap-8">
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter photos">
        <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>
        {used.map((c) => (
          <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</button>
        ))}
      </div>
      <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
        {list.map((c, i) => (
          <button key={c.key} onClick={() => setOpen(i)} className="block w-full break-inside-avoid text-left" aria-label={`Open ${c.name}`}>
            <div className={`photo ${shapes[i % 3]}`}>{c.img}</div>
          </button>
        ))}
      </div>

      {cur && (
        <div className="fixed inset-0 z-50 bg-ink/90 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={cur.name} onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-[560px] grid gap-3" onClick={(e) => e.stopPropagation()}>
            <div className="photo aspect-[4/5] max-h-[78svh] mx-auto w-full">{cur.img}</div>
            <p className="text-ivory text-center"><span className="display text-[1.5rem]">{cur.name}</span>{cur.short && <><br /><span className="text-ivory/75 text-[.95rem]">{cur.short}</span></>}</p>
            <button className="absolute -top-2 right-0 w-12 h-12 grid place-items-center rounded-full bg-ivory text-ink" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
            <button className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-ivory/90 text-ink" aria-label="Previous" onClick={() => setOpen((open! - 1 + list.length) % list.length)}><ChevronLeft /></button>
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-ivory/90 text-ink" aria-label="Next" onClick={() => setOpen((open! + 1) % list.length)}><ChevronRight /></button>
          </div>
        </div>
      )}
    </div>
  );
}
