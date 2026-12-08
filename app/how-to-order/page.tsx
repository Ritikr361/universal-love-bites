import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { OrderSteps } from "@/components/OrderSteps";
import { site } from "@/content/site";
import { orderLink, orderChannel } from "@/lib/order";

export const metadata: Metadata = { title: "How to order", description: `How to order a cake from ${site.name}: pre-order ${site.preorder} ahead, all cakes eggless.`, alternates: { canonical: "/how-to-order/" } };

const faq = [
  { q: "How early should I order?", a: `Please order ${site.preorder} in advance. Detailed theme cakes and festive dates fill up, so earlier is better.` },
  { q: "Are all your cakes eggless?", a: "Yes. Every cake, cookie and dessert we make is 100% eggless." },
  { q: "How much does a cake cost?", a: "It depends on the size, flavour and design. Send us your idea and we will confirm the price before we bake." },
  { q: "Do you deliver?", a: site.deliveryNote || `We bake in ${site.city}. Tell us your location when you message and we will confirm pickup or delivery for your order.` },
  { q: "Can I send a picture of a cake I like?", a: `Yes, please do. Share it in the chat on ${orderChannel} and we will design around it.` },
  { q: "Can you write a name or message on the cake?", a: "Yes. Add it to your enquiry and we will plan it into the design." },
];

export default function HowToOrder() {
  return (
    <>
      <PageHead kicker="How to order" title="Simple, personal, made for your date" lead={`Every order is planned over chat. Please order ${site.preorder} ahead.`} />
      <section className="band"><div className="wrap"><OrderSteps /></div></section>
      <section className="band bg-porcelain">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2>Questions</h2>
          <div className="grid gap-3">
            {faq.map((f) => (
              <details key={f.q} className="bg-white border border-line rounded-xl px-5 py-4 group">
                <summary className="cursor-pointer font-medium text-[1.05rem] list-none flex justify-between gap-4 min-h-[28px]">{f.q}<span className="text-gold group-open:rotate-45 transition-transform" aria-hidden>+</span></summary>
                <p className="text-muted mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-[20ch]">Ready when you are</h2>
          <a href={orderLink()} target="_blank" rel="noopener" className="btn btn-wine">Message us on {orderChannel}</a>
        </div>
      </section>
    </>
  );
}
