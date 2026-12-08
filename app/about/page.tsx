import { BASE } from "@/lib/base";
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Award, Egg, HandHeart } from "lucide-react";
import { site, owner } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a home bakery in ${site.city} run by ${owner.name}, making handmade, 100% eggless cakes to order.`,
  alternates: { canonical: "/about/" },
};

// Owner ke apne shabd Instagram captions se.
const quotes = [
  "From practicing recipes to delivering smiles, turning a skill into a livelihood is my favorite kind of glow-up.",
  "Behind every beautiful cake is a moment just like this… warm oven, hopeful heart & lots of love.",
];

export default function AboutPage() {
  return (
    <>
      <section className="glow grain text-ivory overflow-hidden">
        <div className="wrap band grid gap-12 md:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="grid gap-5">
            <p className="text-gold-light font-medium">About us</p>
            <h1 className="!text-[clamp(2.6rem,5.6vw,4.4rem)]">A small home bakery with a big heart</h1>
            <p className="text-ivory/80 text-[1.12rem] max-w-[50ch]">{site.name} is {owner.name}’s home bakery in {site.city}. There is no shop and no big team: every cake is planned, baked and decorated by hand in her own kitchen, one order at a time.</p>
            <p className="script text-gold-light text-[3rem]">{site.tagline}</p>
          </div>
          <div className="frame-gold rounded-t-full max-w-[380px] w-full mx-auto">
            <div className="rounded-t-full overflow-hidden aspect-[3/4]">
              <img src={owner.photo} alt={`${owner.name}, the baker behind ${site.name}`} className="w-full h-full object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-2 items-center">
          <div className="rounded-md overflow-hidden aspect-[4/3] shadow-[0_30px_50px_-30px_rgba(68,14,27,.6)]">
            <img src={`${BASE}/cakes/owner-steps.jpg`} alt={`${owner.name} sitting on old stone steps in a yellow outfit`} className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="grid gap-6">
            <p className="script text-gold-deep text-[2.2rem]">in her words</p>
            {quotes.map((q) => (
              <blockquote key={q} className="display text-[clamp(1.5rem,2.6vw,2rem)] leading-snug border-l-2 border-gold pl-5">“{q}”</blockquote>
            ))}
            <p className="text-muted">{owner.name}, on Instagram</p>
          </div>
        </div>
      </section>

      <section className="band bg-porcelain">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1fr] items-center">
          <div className="grid gap-8 order-2 md:order-1">
            <h2>What goes into every cake</h2>
            <ul className="grid gap-6">
              <li className="flex gap-4"><span className="w-12 h-12 shrink-0 rounded-full grid place-items-center bg-wine text-gold-light"><Award size={22} aria-hidden /></span><span><b className="block text-[1.1rem]">Trained hands</b><span className="text-muted">{owner.training}</span></span></li>
              <li className="flex gap-4"><span className="w-12 h-12 shrink-0 rounded-full grid place-items-center bg-wine text-gold-light"><Egg size={22} aria-hidden /></span><span><b className="block text-[1.1rem]">Always eggless</b><span className="text-muted">Every cake, cookie and dessert we make is 100% eggless.</span></span></li>
              <li className="flex gap-4"><span className="w-12 h-12 shrink-0 rounded-full grid place-items-center bg-wine text-gold-light"><HandHeart size={22} aria-hidden /></span><span><b className="block text-[1.1rem]">Made only to order</b><span className="text-muted">We bake for your date, so please order {site.preorder} in advance.</span></span></li>
            </ul>
          </div>
          <div className="polaroid rotate-[2deg] max-w-[420px] w-full mx-auto order-1 md:order-2">
            <div className="aspect-[3/4]"><img src={`${BASE}/cakes/owner-certificate.jpg`} alt={`${owner.name} receiving her course completion certificate at FBK Culinary`} className="w-full h-full object-cover" loading="lazy" /></div>
            <p className="script text-wine text-[1.5rem] text-center mt-1">course completed, dream started</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-[20ch]">Have a celebration coming up?</h2>
          <Link href="/custom-cake/" className="btn btn-wine">Design your cake</Link>
        </div>
      </section>
    </>
  );
}
