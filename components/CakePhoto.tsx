import type { Cake } from "@/content/cakes";
import { CakeArt } from "./CakeArt";

/** Asli photo ho to woh, warna drawn chitra. */
export function CakePhoto({ cake, eager = false }: { cake: Cake; eager?: boolean }) {
  const alt = `${cake.name}: ${cake.short}`;
  return cake.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={cake.image} alt={alt} loading={eager ? "eager" : "lazy"} />
  ) : (
    <CakeArt art={cake.art} label={alt} />
  );
}
