# Universal Love Bites website

Next.js static site (maroon + gold). `npm run build` banata hai `out/` folder — wahi hosting par chadhana hai.

## Chalana
- `npm install` (pehli baar)
- `npm run dev` → http://localhost:3000
- `npm run build` → `out/` (static HTML)

## Owner ki details kahan bharni hain
- `content/site.ts` — WhatsApp number (`whatsapp: "91XXXXXXXXXX"`), delivery note, FSSAI, owner ka naam (`byline`).
  WhatsApp khaali hai to saare order button Instagram DM par jaate hain.
- `content/site.ts` → `testimonials` — sirf asli review, ijazat ke saath.
- `content/cakes.ts` — cake list. Daam: `from: "₹650"`. Photo: file `public/cakes/` mein rakho aur `image: "/cakes/naam.jpg"` likho.
  Photo nahi hai to drawn chitra dikhta hai.
- Logo: abhi `components/Logo.tsx` mein SVG; asli file milne par badalna.

## Domain
universallovebites.com GoDaddy par hai (abhi "Launching Soon"). `out/` ko kisi bhi static hosting par daal kar DNS wahan point karna.

## GitHub Pages par live karna
Git Bash mein:
```
export MSYS_NO_PATHCONV=1 MSYS2_ENV_CONV_EXCL='NEXT_PUBLIC_*' NEXT_PUBLIC_BASE_PATH=/universal-love-bites NEXT_PUBLIC_SITE_URL=https://ritikr361.github.io/universal-love-bites
npm run build && touch out/.nojekyll
```
Phir `out/` ka saaman `gh-pages` branch par push karo. Apne domain par lagate waqt ye do env mat do.
