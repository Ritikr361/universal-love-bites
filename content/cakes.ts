import { BASE } from "@/lib/base";
// Har cake Instagram ke kisi post se hai. Daam owner bataye tabhi `from` bharo (jaise "₹650").
// Asli photo milte hi public/cakes/ mein rakho aur `image: `${BASE}/cakes/file.jpg`` likho;
// tab tak site ek drawn illustration dikhati hai.
// 8 Dec: photos Instagram (@universallovebites) se li gayi; owner ke original milne par badal dena.

export type CategoryId = "bento" | "theme" | "classics" | "traditional" | "festive" | "desserts";

export const categories: { id: CategoryId; name: string; line: string }[] = [
  { id: "bento", name: "Bento & mini cakes", line: "Small cakes for one big feeling." },
  { id: "theme", name: "Theme & birthday", line: "Designed around the person you are celebrating." },
  { id: "classics", name: "Classic flavours", line: "Red velvet, chocolate and pineapple velvet." },
  { id: "traditional", name: "Traditional", line: "Old favourites like mava, with rose and pistachio." },
  { id: "festive", name: "Festive", line: "Seasonal bakes for Christmas, Diwali and more." },
  { id: "desserts", name: "Desserts", line: "Treats beyond cake." },
];

export type Art = {
  bg: string; // background tint
  cream: string; // frosting colour
  side?: string; // side shade
  decor: "hearts" | "petals" | "spheres" | "drip" | "rosettes" | "gold" | "berries";
  accent: string;
  tiers?: 1 | 2;
  mini?: boolean;
  textColor?: string;
};

export type Cake = {
  slug: string;
  name: string;
  category: CategoryId;
  short: string;
  details: string[];
  flavour?: string;
  from?: string;
  image?: string;
  featured?: boolean;
  art: Art;
};

export const cakes: Cake[] = [
  {
    slug: "little-love-note",
    image: `${BASE}/cakes/little-love-note.jpg`,
    name: "The Little Love-Note",
    category: "bento",
    short: "A rich Belgian chocolate mini cake wrapped in minimalist white.",
    details: ["Bento-size, made for gifting", "Belgian chocolate inside, clean white finish", "Message on top can be personalised"],
    flavour: "Belgian chocolate",
    featured: true,
    art: { bg: "#F4EBDF", cream: "#FFFDF9", side: "#EFE6DA", decor: "hearts", accent: "#6E1A2C", mini: true },
  },
  {
    slug: "pink-hearts-bento",
    image: `${BASE}/cakes/pink-hearts-bento.jpg`,
    name: "Pink Hearts Bento",
    category: "bento",
    short: "Pink frosting, tiny hearts and a lot of love for a milestone birthday.",
    details: ["Minimal bento design", "Tiny piped hearts", "Your number or name on top"],
    featured: true,
    art: { bg: "#F7E6E4", cream: "#F2C4C6", side: "#E8AEB2", decor: "hearts", accent: "#B23A52", mini: true },
  },
  {
    slug: "mava-rose-pistachio",
    image: `${BASE}/cakes/mava-rose-pistachio.jpg`,
    name: "Mava Cake with Rose & Pistachio",
    category: "traditional",
    short: "A nostalgic mava cake topped with delicate rose petals and crunchy pistachios.",
    details: ["Inspired by old-school Irani cafés", "Rose petals and pistachio on top", "Eggless, like everything we bake"],
    flavour: "Mava, rose, pistachio",
    featured: true,
    art: { bg: "#F3EADB", cream: "#FBF3E4", side: "#EADCC4", decor: "petals", accent: "#A3243F" },
  },
  {
    slug: "classic-red-velvet",
    image: `${BASE}/cakes/classic-red-velvet.jpg`,
    name: "Classic Red Velvet",
    category: "classics",
    short: "A classic red velvet, with its own kind of charm.",
    details: ["Soft red velvet sponge", "Smooth cream finish", "Can be designed for any occasion"],
    flavour: "Red velvet",
    featured: true,
    art: { bg: "#F4E6E2", cream: "#FFF9F4", side: "#F0E4DC", decor: "berries", accent: "#9B1B30" },
  },
  {
    slug: "pineapple-velvet",
    image: `${BASE}/cakes/pineapple-velvet.jpg`,
    name: "Velvet Pineapple Dream Cake",
    category: "classics",
    short: "Simple, elegant and a little bit of magic in every bite.",
    details: ["Pineapple with a velvet twist", "Soft purple finish", "Colours can match your theme"],
    flavour: "Pineapple velvet",
    art: { bg: "#EDE8F3", cream: "#D9CCEB", side: "#C8B8E0", decor: "gold", accent: "#C8A15A" },
  },
  {
    slug: "pink-gold-celebration",
    image: `${BASE}/cakes/pink-gold-celebration.jpg`,
    name: "Pink & Gold Celebration Cake",
    category: "theme",
    short: "Soft pink, golden sparkles and a topper for the big day.",
    details: ["Gold topper and sprinkles", "Pink ombré cream", "Made for birthdays and anniversaries"],
    featured: true,
    art: { bg: "#F7E9E6", cream: "#F6D3D3", side: "#EDBFC1", decor: "gold", accent: "#C8A15A", tiers: 1 },
  },
  {
    slug: "barbie-dream-cake",
    image: `${BASE}/cakes/barbie-dream-cake.jpg`,
    name: "Pink Barbie Cake",
    category: "theme",
    short: "A dreamy pink princess cake with bows, crowns and gold details.",
    details: ["Character artwork on the side", "Pink and gold palette", "Name and age added on top"],
    featured: true,
    art: { bg: "#F9E7EC", cream: "#F7D6DF", side: "#EEC0CD", decor: "spheres", accent: "#B23A52", tiers: 1 },
  },
  {
    slug: "roblox-theme-cake",
    image: `${BASE}/cakes/roblox-theme-cake.jpg`,
    name: "Roblox Theme Cake",
    category: "theme",
    short: "A game-themed birthday cake where the details make kids go wow.",
    details: ["Theme built around a favourite game", "Topper and figures to match", "Tell us the game and the colours"],
    art: { bg: "#ECEAE6", cream: "#FFFFFF", side: "#E6E1DA", decor: "rosettes", accent: "#3D5A80", tiers: 2 },
  },
  {
    slug: "custom-chocolate-cake",
    image: `${BASE}/cakes/custom-chocolate-cake.jpg`,
    name: "Custom Chocolate Cake",
    category: "classics",
    short: "For unforgettable moments: a chocolate cake designed your way.",
    details: ["Drip, message or topper of your choice"],
    flavour: "Chocolate",
    art: { bg: "#EFE4DA", cream: "#FFFBF6", side: "#EFE5DA", decor: "drip", accent: "#4A2418" },
  },
  {
    slug: "christmas-plum-cake",
    image: `${BASE}/cakes/christmas-plum-cake.jpg`,
    name: "Christmas Plum Cake",
    category: "festive",
    short: "Cozy festive baking. Pre-orders open for December.",
    details: ["Seasonal, December only", "Pre-order early, batches are small"],
    art: { bg: "#F1E3D3", cream: "#7A3B22", side: "#5E2B18", decor: "berries", accent: "#2F5D3A" },
  },
  {
    slug: "velvet-snow",
    image: `${BASE}/cakes/velvet-snow.jpg`,
    name: "Velvet Snow",
    category: "desserts",
    short: "Rich velvet, creamy texture and pure happiness in every bite.",
    details: ["A velvet ice cream dessert", "Ask about availability when you order"],
    art: { bg: "#F5EDEB", cream: "#FFFFFF", side: "#F1E6E3", decor: "petals", accent: "#9B1B30", mini: true },
  },
];

export const featured = cakes.filter((c) => c.featured);
export const byCategory = (id: CategoryId) => cakes.filter((c) => c.category === id);

// Gallery ki extra photos (Instagram se). alt mein sirf jo photo mein dikhta hai.
export const extraPhotos: { src: string; alt: string }[] = [
  { src: `${BASE}/cakes/g-yellow-rosette.jpg`, alt: "Yellow rosette cake on a cake stand" },
  { src: `${BASE}/cakes/g-drip-mini.jpg`, alt: "Mini cake with pink drip" },
  { src: `${BASE}/cakes/g-mini-pair.jpg`, alt: "Two miniature cakes" },
  { src: `${BASE}/cakes/g-pink-ombre.jpg`, alt: "Pink ombré celebration cake" },
  { src: `${BASE}/cakes/g-barbie-face.jpg`, alt: "Pink cake with Barbie artwork" },
  { src: `${BASE}/cakes/g-happy-birthday.jpg`, alt: "White birthday cake with piped Happy Birthday" },
  { src: `${BASE}/cakes/g-minis-glow.jpg`, alt: "Mini cakes beside the glowing Universal Love Bites logo" },
  { src: `${BASE}/cakes/g-white-red.jpg`, alt: "White cake with red accents and gold topper" },
];
