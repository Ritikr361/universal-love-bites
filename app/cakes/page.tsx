import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CakeBrowser } from "@/components/CakeBrowser";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our cakes",
  description: `Bento cakes, theme and birthday cakes, red velvet, mava and festive bakes. All 100% eggless, made to order in ${site.city}.`,
  alternates: { canonical: "/cakes/" },
};

export default function CakesPage() {
  return (
    <>
      <PageHead kicker="The collection" title="Our cakes" lead="Every cake here can be changed: size, colours, flavour and message. Tap Enquire to start." />
      <section className="band"><div className="wrap"><CakeBrowser /></div></section>
    </>
  );
}
