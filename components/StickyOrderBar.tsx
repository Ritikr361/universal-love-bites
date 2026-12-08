"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { orderLink, orderChannel } from "@/lib/order";

/** Phone par neeche chipka order button, pehli screen ke baad dikhta hai. */
export function StickyOrderBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      className={`sm:hidden fixed inset-x-0 bottom-0 z-30 p-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-ivory/95 backdrop-blur border-t border-line transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <a href={orderLink()} target="_blank" rel="noopener" tabIndex={show ? 0 : -1} className="btn btn-wine w-full">
        <MessageCircle size={18} aria-hidden /> Order on {orderChannel}
      </a>
    </div>
  );
}
