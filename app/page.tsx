/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Egg, HandHeart, Clock, Palette, MessageCircle, MapPin, Award, ArrowRight } from "lucide-react";
import { Instagram } from "@/components/InstagramIcon";
import { cakes, categories, featured, byCategory, extraPhotos } from "@/content/cakes";
import { site, owner, instagramUrl, testimonials } from "@/content/site";
import { orderLink, orderChannel } from "@/lib/order";
import { CakeCard } from "@/components/CakeCard";
import { CakePhoto } from "@/components/CakePhoto";
import { OrderSteps } from "@/components/OrderSteps";
import { BrandMark } from "@/components/BrandMark";
import { CakeBuilder } from "@/components/CakeBuilder";
import { FlavourMenu } from "@/components/FlavourMenu";
import { Beads } from "@/components/Beads";

const get = (slug: string) => cakes.find((c) => c.slug === slug)!;

const why = [
  { icon: Egg, title: "100% eggless", text: "Every cake, cookie and dessert we make is eggless." },
  { icon: HandHeart, title: "Handmade at home", text: "Baked and decorated by hand in our own kitchen, in small batches." },
  { icon: Clock, title: "Made to order", text: `Nothing sits on a shelf. Each cake is baked for your date, with ${site.preorder} notice.` },
  { icon: Palette, title: "Designed around you", text: "Colours, theme, topper and message, planned with you over chat." },
];

const ribbon = ["Bento cakes", "Red velvet", "Mava, rose & pistachio", "Theme cakes", "Belgian chocolate", "Pineapple velvet", "Christmas plum cake", "100% eggless"];

function Infinity({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <path d="M60 30c-9-12-16-17-24-17a17 17 0 0 0 0 34c8 0 15-5 24-17Zm0 0c9 12 16 17 24 17a17 17 0 0 0 0-34c-8 0-15 5-24 17Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Badge() {
  const text = "100% EGGLESS • HANDMADE IN JHABUA • ";
  return (
    <div className="relative w-[112px] h-[112px] md:w-[132px] md:h-[132px] rounded-full bg-gold text-wine-deep grid place-items-center shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)]">
      <svg viewBox="0 0 120 120" className="absolute inset-0 spin" aria-hidden="true">
        <defs><path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
        <text fontSize="10.4" letterSpacing="1.6" fill="currentColor" fontFamily="var(--font-jost)" fontWeight="500">
          <textPath href="#ring">{text}</textPath>
        </text>
      </svg>
      <span className="grid place-items-center w-[62%] aspect-square rounded-full bg-wine"><BrandMark id="badge" className="w-[86%]" /></span>
      <span className="sr-only">100% eggless, handmade in Jhabua</span>
    </div>
  );
}

export default function Home() {
  const hero = get("barbie-dream-cake");
  const mava = get("mava-rose-pistachio");
  const note = get("little-love-note");
  const mosaic = [get("pink-hearts-bento"), get("classic-red-velvet"), get("roblox-theme-cake"), get("pineapple-velvet")];

  return (
    <>
      {/* HERO */}
      <section className="glow grain text-ivory overflow-hidden">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] items-center pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="grid gap-6 rise">
            <p className="script text-gold-light text-[2.4rem] md:text-[2.8rem] -mb-2">{site.tagline}</p>
            <h1 className="!text-[clamp(2.8rem,6.4vw,5.4rem)] !leading-[1]">
              Cakes that feel like <em className="text-gold-light">a little bit of love.</em>
            </h1>
            <p className="text-[1.12rem] text-ivory/80 max-w-[44ch]">Bento cakes, theme cakes and custom designs, handmade and 100% eggless, baked to order in {site.city}.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/cakes/" className="btn btn-gold">Explore our cakes <ArrowRight size={18} aria-hidden /></Link>
              <a href={orderLink()} target="_blank" rel="noopener" className="btn btn-line text-ivory"><MessageCircle size={18} aria-hidden /> Order on {orderChannel}</a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] text-ivory/70 pt-1">
              <li className="flex items-center gap-2"><Clock size={17} className="text-gold-light" aria-hidden /> Pre-order {site.preorder}</li>
              <li className="flex items-center gap-2"><MapPin size={17} className="text-gold-light" aria-hidden /> Home bakery, {site.city}</li>
            </ul>
          </div>

          {/* collage */}
          <div className="relative h-[430px] sm:h-[540px] lg:h-[600px] max-w-[620px] w-full mx-auto">
            <Infinity className="absolute -left-[8%] top-[6%] w-[116%] text-gold/30" />
            <div className="absolute right-0 top-0 w-[64%] h-[86%] rounded-t-full overflow-hidden border border-gold/50 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)]">
              <img src={hero.image} alt={`${hero.name}: ${hero.short}`} className="w-full h-full object-cover" />
            </div>
            <div className="absolute left-0 bottom-[2%] w-[44%] polaroid -rotate-[6deg] lift">
              <div className="aspect-[4/5]"><img src={mava.image} alt={`${mava.name}: ${mava.short}`} className="w-full h-full object-cover" /></div>
              <p className="script text-wine text-[1.5rem] text-center mt-1">mava, rose &amp; pista</p>
            </div>
            <div className="absolute right-[6%] -bottom-[2%] w-[30%] aspect-square rounded-full overflow-hidden ring-4 ring-gold shadow-[0_20px_40px_-18px_rgba(0,0,0,.8)]">
              <img src={note.image} alt={`${note.name}: ${note.short}`} className="w-full h-full object-cover" />
            </div>
            <div className="absolute left-[4%] top-[4%]"><Badge /></div>
          </div>
        </div>
      </section>

      {/* RIBBON */}
      <div className="bg-gold text-wine-deep overflow-hidden py-3.5" aria-label="What we bake">
        <div className="marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {ribbon.map((r) => (
                <li key={r} className="flex items-center gap-6 pr-6 display text-[1.35rem] font-semibold whitespace-nowrap">
                  {r} <Infinity className="w-8 text-wine" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* CATEGORIES: bento grid */}
      <section className="band">
        <div className="wrap grid gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="grid gap-2">
              <p className="script text-gold-deep text-[2.2rem]">find yours</p>
              <h2>Something for every celebration</h2>
            </div>
            <Link href="/cakes/" className="text-wine underline underline-offset-4">See all cakes</Link>
          </div>
          <div className="grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-4 md:grid-rows-[260px_260px]">
            {categories.map((c, i) => {
              const first = byCategory(c.id)[0];
              const big = i === 0;
              const lastWide = i === categories.length - 1 && (categories.length - 1) % 2 === 1;
              return (
                <Link key={c.id} href={`/cakes/#${c.id}`} className={`group relative overflow-hidden rounded-md ${big ? "col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto" : lastWide ? "col-span-2 md:col-span-1 aspect-[2/1] md:aspect-auto" : "aspect-square md:aspect-auto"}`}>
                  <div className="photo absolute inset-0 !rounded-none">{first && <CakePhoto cake={first} />}</div>
                  <div className="tile-cap absolute inset-0 flex flex-col justify-end p-4 md:p-5 text-ivory">
                    <span className={`display font-semibold ${big ? "text-[2rem] md:text-[2.6rem]" : "text-[1.3rem] md:text-[1.5rem]"}`}>{c.name}</span>
                    {big && <span className="text-ivory/85">{c.line}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <Beads color="var(--color-porcelain)" />
      <section className="band bg-porcelain">
        <div className="wrap grid gap-10">
          <div className="grid gap-3 md:grid-cols-[1fr_auto] items-end">
            <div className="grid gap-2">
              <p className="script text-gold-deep text-[2.2rem]">our favourites</p>
              <h2>Signature cakes</h2>
            </div>
            <p className="lead md:text-right max-w-[40ch]">Straight from our Instagram. Each one can be changed to suit your celebration.</p>
          </div>
          <div className="snap-row flex gap-6 overflow-x-auto -mx-[max(5vw,18px)] px-[max(5vw,18px)] pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-14 md:overflow-visible">
            {featured.map((c) => (
              <div key={c.slug} className="w-[78vw] max-w-[340px] shrink-0 md:w-auto md:max-w-none lift">
                <CakeCard cake={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE BAKER */}
      <Beads color="var(--color-wine-deep)" />
      <section className="glow grain text-ivory overflow-hidden">
        <div className="wrap band grid gap-14 md:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="frame-gold rounded-t-full max-w-[400px] w-full mx-auto md:mx-0">
            <div className="rounded-t-full overflow-hidden aspect-[3/4]">
              <img src={owner.photo} alt={`${owner.name}, the baker behind ${site.name}`} className="w-full h-full object-cover object-top" loading="lazy" />
            </div>
          </div>
          <div className="grid gap-6">
            <p className="text-gold-light font-medium">Meet the baker</p>
            <p className="script text-gold-light text-[4.6rem] md:text-[6rem] -my-4">{owner.name}</p>
            <blockquote className="display text-[clamp(1.7rem,3.2vw,2.5rem)] leading-tight">
              “No big office, no big team… just me, my little business and a dream I’m building.”
            </blockquote>
            <p className="text-ivory/80 max-w-[52ch]">Every order is planned, baked and decorated by {owner.name} herself, in her home kitchen in {site.city}. From practising recipes to delivering smiles, this is a skill turned into a small, proud business.</p>
            <p className="flex gap-3 items-start text-ivory/85 max-w-[52ch]"><Award className="text-gold-light shrink-0 mt-0.5" size={22} aria-hidden /> {owner.training}</p>
            <Link href="/about/" className="btn btn-line text-ivory justify-self-start">Our story <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </section>

      {/* FLAVOUR MENU */}
      <Beads color="var(--color-porcelain)" />
      <section className="band bg-porcelain">
        <div className="wrap"><FlavourMenu /></div>
      </section>

      {/* WHY */}
      <section className="band">
        <div className="wrap grid gap-12">
          <div className="grid gap-2 text-center justify-items-center">
            <p className="script text-gold-deep text-[2.2rem]">why us</p>
            <h2 className="max-w-[18ch]">Why people order from us</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-y-10 lg:grid-cols-4 lg:divide-x divide-gold/40">
            {why.map((w) => (
              <div key={w.title} className="grid gap-2 sm:gap-3 content-start justify-items-center text-center px-1 sm:px-6">
                <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full grid place-items-center bg-wine text-gold-light"><w.icon size={22} aria-hidden /></span>
                <h3 className="text-[1.2rem] sm:text-[1.5rem]">{w.title}</h3>
                <p className="text-muted text-[.88rem] sm:text-base">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKETCH YOUR CAKE */}
      <section id="sketch" className="band">
        <div className="wrap grid gap-10">
          <div className="grid gap-2 text-center justify-items-center">
            <p className="script text-gold-deep text-[2.2rem]">custom cakes</p>
            <h2 className="max-w-[20ch]">Sketch your cake in four taps</h2>
            <p className="lead">Pick a shape, colour and decoration, add your message, and send the sketch to us on WhatsApp. We plan the real design with you.</p>
          </div>
          <CakeBuilder />
        </div>
      </section>

      {/* INSTAGRAM mosaic */}
      <section className="band">
        <div className="wrap grid gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="grid gap-2">
              <p className="script text-gold-deep text-[2.2rem]">@{site.instagram}</p>
              <h2>Fresh from our kitchen</h2>
            </div>
            <a href={instagramUrl} target="_blank" rel="noopener" className="btn btn-wine"><Instagram size={18} aria-hidden /> Follow on Instagram</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:grid-rows-[220px_220px]">
            {[...mosaic.map((c) => ({ src: c.image!, alt: c.name })), ...extraPhotos.slice(0, 3)].map((p, i) => (
              <a key={p.src} href={instagramUrl} target="_blank" rel="noopener" aria-label={`${p.alt} on Instagram`}
                className={`group relative overflow-hidden rounded-md ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2 aspect-[4/3]" : "aspect-square"} md:aspect-auto`}>
                <img src={p.src} alt={p.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-wine-deep/0 group-hover:bg-wine-deep/45 transition-colors grid place-items-center">
                  <Instagram size={30} className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="band bg-porcelain">
          <div className="wrap grid gap-10">
            <h2>Kind words</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="bg-white border border-line rounded-xl p-6 grid gap-4">
                  <blockquote className="display text-[1.35rem] leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="text-muted">{t.name}{t.occasion ? `, ${t.occasion}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOW */}
      <Beads color="var(--color-porcelain)" />
      <section className="band bg-porcelain">
        <div className="wrap grid gap-10">
          <div className="grid gap-2">
            <p className="script text-gold-deep text-[2.2rem]">simple &amp; personal</p>
            <h2>How ordering works</h2>
          </div>
          <OrderSteps />
        </div>
      </section>

      {/* CONTACT */}
      <Beads color="var(--color-wine-deep)" />
      <section className="glow grain text-ivory overflow-hidden">
        <div className="wrap band grid gap-8 justify-items-center text-center">
          <BrandMark id="end" draw className="w-40 md:w-52" />
          <h2 className="!text-[clamp(2.4rem,5.4vw,4.2rem)] max-w-[16ch]">Planning a celebration?</h2>
          <p className="text-ivory/80 text-[1.1rem] max-w-[48ch]">Message us with your date and idea. Please order {site.preorder} in advance. We bake for {site.city}.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={orderLink()} target="_blank" rel="noopener" className="btn btn-gold"><MessageCircle size={18} aria-hidden /> Order on {orderChannel}</a>
            <Link href="/custom-cake/" className="btn btn-line text-ivory">Make an enquiry</Link>
          </div>
          {site.whatsapp && <p className="text-ivory/70">WhatsApp <a className="text-gold-light whitespace-nowrap" href={orderLink()} target="_blank" rel="noopener">+91 {site.whatsapp.slice(2, 7)} {site.whatsapp.slice(7)}</a></p>}
        </div>
      </section>
    </>
  );
}
