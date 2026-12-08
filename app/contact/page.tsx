import type { Metadata } from "next";
import { MessageCircle, MapPin, Clock } from "lucide-react";
import { Instagram } from "@/components/InstagramIcon";
import { PageHead } from "@/components/PageHead";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site, instagramUrl } from "@/content/site";
import { orderLink, orderChannel } from "@/lib/order";

export const metadata: Metadata = { title: "Contact", description: `Contact ${site.name} in ${site.city} to order an eggless custom cake.`, alternates: { canonical: "/contact/" } };

export default function Contact() {
  const items = [
    { icon: MessageCircle, label: `Order on ${orderChannel}`, value: site.whatsapp ? `+${site.whatsapp}` : `@${site.instagram}`, href: orderLink() },
    { icon: Instagram, label: "Instagram", value: `@${site.instagram}`, href: instagramUrl },
    { icon: MapPin, label: "Where we bake", value: `${site.city} (home bakery, no shop)` },
    { icon: Clock, label: "Pre-order", value: `${site.preorder} in advance` },
  ];
  return (
    <>
      <PageHead kicker="Contact" title="Let's talk cake" lead="The quickest way to reach us is a message. We reply with questions, a design plan and the price." />
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] items-start">
          <ul className="grid gap-6">
            {items.map((i) => (
              <li key={i.label} className="flex gap-4">
                <i.icon className="text-wine shrink-0 mt-1" aria-hidden />
                <span className="grid">
                  <span className="text-muted text-[.92rem]">{i.label}</span>
                  {i.href ? <a href={i.href} target="_blank" rel="noopener" className="text-[1.1rem] font-medium hover:text-wine break-words">{i.value}</a> : <span className="text-[1.1rem] font-medium">{i.value}</span>}
                </span>
              </li>
            ))}
          </ul>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
