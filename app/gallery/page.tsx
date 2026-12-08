import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = { title: "Gallery", description: "Cakes we have made: bento, theme, classic and festive designs.", alternates: { canonical: "/gallery/" } };

export default function GalleryPage() {
  return (
    <>
      <PageHead kicker="Gallery" title="Cakes we have made" lead="Tap any cake to see it larger." />
      <section className="band"><div className="wrap"><Gallery /></div></section>
    </>
  );
}
