import type { MetadataRoute } from "next";
import { cakes } from "@/content/cakes";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "cakes/", "custom-cake/", "gallery/", "about/", "how-to-order/", "contact/", "privacy/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}` })),
    ...cakes.map((c) => ({ url: `${site.url}/cakes/${c.slug}/` })),
  ];
}
