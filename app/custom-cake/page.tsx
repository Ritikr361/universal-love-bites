import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
import { CustomCakeForm } from "@/components/CustomCakeForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Custom cake enquiry",
  description: `Design a custom eggless cake in ${site.city}: birthday, anniversary, theme or bento. Share your idea and date.`,
  alternates: { canonical: "/custom-cake/" },
};

export default function CustomCakePage() {
  return (
    <>
      <PageHead kicker="Custom cakes" title="Let's design your cake" lead={`Fill in what you know. We will plan the rest with you. Please order ${site.preorder} in advance.`} />
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] items-start">
          <Suspense fallback={null}><CustomCakeForm /></Suspense>
          <aside className="grid gap-6 lg:sticky lg:top-24">
            <div className="grid gap-2"><h3>What happens next</h3><p className="text-muted">We read your details, ask anything that is missing, then send the design plan and price before we bake.</p></div>
            <div className="grid gap-2"><h3>Reference photos help</h3><p className="text-muted">A screenshot of a cake you like, a theme, or colours from the party. Send it in the chat.</p></div>
            <div className="grid gap-2"><h3>Always eggless</h3><p className="text-muted">Every cake we make is 100% eggless.</p></div>
          </aside>
        </div>
      </section>
    </>
  );
}
