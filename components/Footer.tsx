import Link from "next/link";
import { Logo } from "./Logo";
import { nav } from "@/lib/nav";
import { site, instagramUrl } from "@/content/site";
import { orderLink, orderChannel } from "@/lib/order";

export function Footer() {
  return (
    <footer className="bg-wine-deep text-ivory/85">
      <div className="wrap py-12 md:py-16 grid grid-cols-2 gap-8 md:gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="grid gap-4 content-start col-span-2 md:col-span-1">
          <Logo light />
          <p className="display italic text-[1.4rem] text-gold-light">{site.tagline}</p>
          <p className="max-w-[40ch]">Handmade, 100% eggless cakes, cookies and more, baked to order in {site.city}.</p>
        </div>
        <div>
          <p className="text-gold-light font-medium mb-3">Explore</p>
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-gold-light">{n.label}</Link></li>
            ))}
            <li><Link href="/contact/" className="hover:text-gold-light">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-gold-light font-medium mb-3">Order</p>
          <ul className="grid gap-2">
            <li><a href={orderLink()} target="_blank" rel="noopener" className="hover:text-gold-light">Message on {orderChannel}</a></li>
            <li><a href={instagramUrl} target="_blank" rel="noopener" className="hover:text-gold-light">Instagram @{site.instagram}</a></li>
            <li>Pre-order {site.preorder} ahead</li>
            <li>Serving {site.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="wrap pt-6 pb-24 sm:pb-6 flex flex-wrap gap-x-6 gap-y-2 justify-between text-[.88rem] text-ivory/65">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          {site.fssai && <span>FSSAI Reg. No. {site.fssai}</span>}
          <Link href="/privacy/" className="hover:text-gold-light">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
