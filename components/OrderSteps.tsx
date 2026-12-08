import { site } from "@/content/site";
import { orderChannel } from "@/lib/order";

export const steps = [
  { title: "Choose or imagine", text: "Pick a cake from our collection, or bring your own idea and a reference photo." },
  { title: `Message us on ${orderChannel}`, text: `Tell us the date, size, flavour and design. Please order ${site.preorder} ahead.` },
  { title: "Confirm the details", text: "We reply with the design plan and price, and confirm your date." },
  { title: "Celebrate", text: "Your cake is baked fresh and ready for pickup or delivery as agreed." },
];

export function OrderSteps() {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="grid gap-2 content-start">
          <span className="display text-[2rem] sm:text-[2.6rem] leading-none text-gold">{i + 1}</span>
          <h3 className="text-[1.15rem] sm:text-[1.5rem]">{s.title}</h3>
          <p className="text-muted text-[.88rem] sm:text-base">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
