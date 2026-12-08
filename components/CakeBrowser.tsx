"use client";

import { useEffect, useState } from "react";
import { cakes, categories, type CategoryId } from "@/content/cakes";
import { CakeCard } from "./CakeCard";

/** /cakes page: category chips se filter. URL ka #bento jaisa hash yaad rehta hai. */
export function CakeBrowser() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as CategoryId;
      setCat(categories.some((c) => c.id === h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const pick = (id: CategoryId | "all") => {
    setCat(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };
  const list = cat === "all" ? cakes : cakes.filter((c) => c.category === cat);
  const current = categories.find((c) => c.id === cat);

  return (
    <div className="grid gap-10">
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" role="group" aria-label="Filter by category">
        <button className="chip" aria-pressed={cat === "all"} onClick={() => pick("all")}>All cakes</button>
        {categories.map((c) => (
          <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => pick(c.id)}>{c.name}</button>
        ))}
      </div>
      {current && <p className="lead -mt-4">{current.line}</p>}
      <div className="grid gap-x-6 gap-y-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => <CakeCard key={c.slug} cake={c} />)}
      </div>
      {list.length === 0 && <p className="text-muted">Nothing here yet. Message us and we will design one for you.</p>}
    </div>
  );
}
