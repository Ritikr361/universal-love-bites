import { BASE } from "@/lib/base";
// Saari business details yahin badlo. Jo khaali hai, site par apne aap chhup jaata hai.
// Sirf Instagram profile se pakki baatein likhi hain (8 Dec 2026).

export const site = {
  name: "Universal Love Bites",
  byline: "by Ojasvi", // owner na chahe to "" kar do
  tagline: "A Taste of Infinity",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://universallovebites.com",
  city: "Jhabua",
  instagram: "universallovebites",
  // Owner se number milte hi bharo, jaise "919876543210" (91 + 10 digit, bina + ke).
  // Khaali rehne par saare order button Instagram DM par jaate hain.
  whatsapp: "919425685303",
  preorder: "24–48 hours",
  eggless: true,
  // Owner bataye to bharo: delivery area, pickup, advance payment, FSSAI number.
  deliveryNote: "",
  fssai: "",
  email: "",
};

// Owner: naam captions se, training unke 01 post ke certificate se (owner se pakka karwana).
export const owner = {
  name: "Ojasvi",
  photo: `${BASE}/cakes/owner-portrait.jpg`,
  training: "Completed an advanced baking specialisation course at FBK Culinary (Flavours by Kiran), Indore.",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const instagramDm = `https://ig.me/m/${site.instagram}`;

// Sirf asli review, owner ki ijazat ke saath. Khaali = section nahi dikhega.
export const testimonials: { quote: string; name: string; occasion?: string }[] = [];
