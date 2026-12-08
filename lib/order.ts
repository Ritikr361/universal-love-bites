import { site, instagramDm } from "@/content/site";

/** Order link: WhatsApp (number ho to, message bhar ke) warna Instagram DM. */
export function orderLink(message?: string): string {
  if (site.whatsapp) {
    const text = message ?? `Hi ${site.name}, I'd like to order a cake.`;
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  }
  return instagramDm;
}

export const orderChannel = site.whatsapp ? "WhatsApp" : "Instagram";

export function cakeMessage(cakeName: string): string {
  return `Hi ${site.name}, I'd like to enquire about the "${cakeName}". Date needed: `;
}
