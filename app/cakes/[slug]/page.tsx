import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import { cakes, categories } from "@/content/cakes";
import { site } from "@/content/site";
import { orderLink, orderChannel, cakeMessage } from "@/lib/order";
import { CakePhoto } from "@/components/CakePhoto";
import { CakeCard } from "@/components/CakeCard";

export const dynamicParams = false;
export function generateStaticParams() {
  return cakes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cakes.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.name, description: `${c.short} 100% eggless, made to order in ${site.city}.`, alternates: { canonical: `/cakes/${c.slug}/` } };
}

export default async function CakePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cakes.find((x) => x.slug === slug);
  if (!c) notFound();
  const cat = categories.find((k) => k.id === c.category);
  const more = cakes.filter((x) => x.category === c.category && x.slug !== c.slug).concat(cakes.filter((x) => x.category !== c.category)).slice(0, 3);

  return (
    <>
      <section className="band">
        <div className="wrap grid gap-10 md:grid-cols-2 items-start">
          <div className="photo aspect-[4/5] md:sticky md:top-24"><CakePhoto cake={c} eager /></div>
          <div className="grid gap-6">
            <nav className="text-[.92rem] text-muted" aria-label="Breadcrumb">
              <Link href="/cakes/" className="hover:text-wine">Cakes</Link> / <Link href={`/cakes/#${c.category}`} className="hover:text-wine">{cat?.name}</Link>
            </nav>
            <h1 className="!text-[clamp(2.4rem,5vw,3.6rem)]">{c.name}</h1>
            <p className="lead">{c.short}</p>
            {c.from && <p className="text-[1.2rem] font-medium text-wine">From <span className="whitespace-nowrap">{c.from}</span></p>}
            <ul className="grid gap-3">
              {c.details.map((d) => (
                <li key={d} className="flex gap-3"><Check className="text-gold shrink-0 mt-1" size={18} aria-hidden /> {d}</li>
              ))}
              <li className="flex gap-3"><Check className="text-gold shrink-0 mt-1" size={18} aria-hidden /> 100% eggless</li>
            </ul>
            {c.flavour && <p><span className="text-muted">Flavour:</span> {c.flavour}</p>}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={orderLink(cakeMessage(c.name))} target="_blank" rel="noopener" className="btn btn-wine"><MessageCircle size={18} aria-hidden /> Enquire on {orderChannel}</a>
              <Link href={`/custom-cake/?cake=${c.slug}`} className="btn btn-line text-wine">Customise this cake</Link>
            </div>
            <p className="text-[.92rem] text-muted">Please order {site.preorder} in advance. Price depends on size and design; we confirm it when you message us.</p>
          </div>
        </div>
      </section>
      <section className="band bg-porcelain">
        <div className="wrap grid gap-10">
          <h2>You may also like</h2>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{more.map((m) => <CakeCard key={m.slug} cake={m} />)}</div>
        </div>
      </section>
    </>
  );
}
