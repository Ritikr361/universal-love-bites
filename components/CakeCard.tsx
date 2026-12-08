import Link from "next/link";
import type { Cake } from "@/content/cakes";
import { categories } from "@/content/cakes";
import { CakePhoto } from "./CakePhoto";
import { orderLink, cakeMessage } from "@/lib/order";

export function CakeCard({ cake }: { cake: Cake }) {
  const cat = categories.find((c) => c.id === cake.category);
  return (
    <article className="group grid gap-4 content-start">
      <Link href={`/cakes/${cake.slug}/`} className="block" aria-label={`View ${cake.name}`}>
        <div className="photo aspect-[4/5]">
          <CakePhoto cake={cake} />
        </div>
      </Link>
      <div className="grid gap-1">
        <p className="text-[.85rem] text-muted">{cat?.name}</p>
        <h3>
          <Link href={`/cakes/${cake.slug}/`} className="hover:text-wine">{cake.name}</Link>
        </h3>
        <p className="text-muted text-[.97rem]">{cake.short}</p>
        {cake.from && <p className="font-medium text-wine">From <span className="whitespace-nowrap">{cake.from}</span></p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href={`/cakes/${cake.slug}/`} className="btn btn-line text-wine !min-h-[44px] !px-4 text-[.92rem]">View details</Link>
        <a href={orderLink(cakeMessage(cake.name))} target="_blank" rel="noopener" className="btn btn-wine !min-h-[44px] !px-4 text-[.92rem]">Enquire</a>
      </div>
    </article>
  );
}
