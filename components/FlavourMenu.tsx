import { BrandMark } from "./BrandMark";

// Sirf woh flavour jo Instagram par dikhe. Note unke captions se.
const menu = [
  { name: "Belgian Chocolate", note: "Rich, deep chocolate. Our Little Love-Note bento." },
  { name: "Red Velvet", note: "A classic, with its own kind of charm." },
  { name: "Mava, Rose & Pistachio", note: "Old-school Irani café nostalgia, with rose petals." },
  { name: "Pineapple Velvet", note: "Simple, elegant and a little bit of magic." },
  { name: "Chocolate", note: "For unforgettable moments, designed your way." },
  { name: "Christmas Plum Cake", note: "Seasonal. December pre-orders only." },
];

/** Chhape hue patisserie menu card jaisa. */
export function FlavourMenu() {
  return (
    <div className="relative mx-auto max-w-[760px] bg-[#FFFDF8] text-ink p-3 shadow-[0_40px_70px_-40px_rgba(68,14,27,.55)] -rotate-[.6deg]">
      <div className="border border-gold p-1.5">
        <div className="border-[3px] border-double border-gold/80 px-6 py-10 sm:px-14 sm:py-12 grid gap-8">
          <div className="grid justify-items-center gap-2 text-center">
            <BrandMark id="menu" className="w-24" />
            <p className="display text-[.95rem] font-semibold tracking-[.32em] pl-[.32em] text-wine">THE FLAVOUR MENU</p>
            <p className="script text-gold-deep text-[2rem] -mt-1">all 100% eggless</p>
          </div>
          <ul className="grid gap-6">
            {menu.map((m) => (
              <li key={m.name} className="grid gap-1">
                <div className="flex items-baseline gap-3">
                  <span className="display text-[1.5rem] sm:text-[1.7rem] font-semibold text-wine whitespace-nowrap">{m.name}</span>
                  <span className="flex-1 border-b border-dotted border-gold/70 translate-y-[-5px] hidden sm:block" aria-hidden />
                  <span className="text-gold-deep hidden sm:inline" aria-hidden>♥</span>
                </div>
                <p className="text-muted italic">{m.note}</p>
              </li>
            ))}
          </ul>
          <p className="text-center text-[.92rem] text-muted">From bento to celebration cakes. Prices depend on size and design and are shared when you order.</p>
        </div>
      </div>
    </div>
  );
}
