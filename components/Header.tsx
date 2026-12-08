"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { orderLink, orderChannel } from "@/lib/order";
import { instagramUrl, site } from "@/content/site";
import { nav } from "@/lib/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-line">
      <div className="wrap flex items-center justify-between gap-4 h-[68px] md:h-[84px]">
        <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-[.98rem]" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-ink/80 hover:text-wine transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={orderLink()} target="_blank" rel="noopener" className="btn btn-wine hidden sm:inline-flex">
            <MessageCircle size={18} aria-hidden /> Order on {orderChannel}
          </a>
          <button className="lg:hidden grid place-items-center w-12 h-12 rounded-full hover:bg-porcelain" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu />
          </button>
        </div>
      </div>

      {open && createPortal(
        <div className="fixed inset-0 z-[60] bg-ivory flex flex-col overflow-y-auto" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex items-center justify-between h-[68px] md:h-[84px] border-b border-line">
            <Logo />
            <button className="grid place-items-center w-12 h-12 rounded-full hover:bg-porcelain" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>
          <nav className="wrap flex-1 flex flex-col gap-1 pt-6" aria-label="Mobile">
            <Link href="/" onClick={() => setOpen(false)} className="display text-[2rem] py-2 border-b border-line/70">Home</Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="display text-[2rem] py-2 border-b border-line/70">
                {n.label}
              </Link>
            ))}
            <Link href="/contact/" onClick={() => setOpen(false)} className="display text-[2rem] py-2 border-b border-line/70">Contact</Link>
          </nav>
          <div className="wrap pb-8 grid gap-3">
            <a href={orderLink()} target="_blank" rel="noopener" className="btn btn-wine w-full">
              <MessageCircle size={18} aria-hidden /> Order on {orderChannel}
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener" className="btn btn-line w-full text-wine">
              @{site.instagram}
            </a>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
