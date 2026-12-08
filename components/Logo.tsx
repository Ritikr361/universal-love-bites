import { site } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <span className="grid place-items-center rounded-full bg-wine ring-1 ring-gold/60" style={{ width: size, height: size }}>
      <BrandMark id={`lm${size}`} className="w-[86%]" />
    </span>
  );
}

/** Header/footer lockup: nishaan + UNIVERSAL LOVE / BITES / by Ojasvi */
export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "text-ivory" : "text-wine";
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark id={light ? "lgl" : "lgd"} className="w-[54px] md:w-[78px] shrink-0" />
      <span className={`grid justify-items-center leading-none ${ink}`}>
        <span className="display font-semibold text-[.74rem] md:text-[.95rem] tracking-[.2em] pl-[.2em]">UNIVERSAL LOVE</span>
        <span className="display font-bold text-[1.22rem] md:text-[1.6rem] tracking-[.34em] pl-[.34em] mt-[2px]">BITES</span>
        {site.byline && <span className={`script text-[1rem] md:text-[1.25rem] -mt-[1px] ${light ? "text-gold-light" : "text-gold-deep"}`}>{site.byline}</span>}
      </span>
    </span>
  );
}
