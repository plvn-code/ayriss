/**
 * Store facts — from Instagram @ayriss.ua («AYRISS | Жіночий одяг», 1.4K followers).
 * Bio: «Опт і роздріб | Понад 10 років досвіду · 📍 Хмельницький, вул. Романа Шухевича, 2/2А · 🕙 Щодня: 10:00–22:00».
 * Captions: «Для замовлення пишіть в дірект», «Для онлайн замовлення пишіть у дірект», shop opening 2026-11-01
 * («м. Хмельницький, Гречани, вул. Романа Шухевича, 2/2А»). No phone published → orders go to Direct.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "AYRISS",
  full: "AYRISS — жіночий одяг",
  logoText: "AYRISS",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  instagram: "ayriss.ua",
  city: { ru: "Хмельницький" },
  address: { ru: "м. Хмельницький, вул. Романа Шухевича, 2/2А (Гречани)" } as { ru: string; kz?: string },
  hours: { ru: "Щодня 10:00–22:00" } as { ru: string; kz?: string },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%A5%D0%BC%D0%B5%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8C%D0%BA%D0%B8%D0%B9%2C+%D0%B2%D1%83%D0%BB.+%D0%A0%D0%BE%D0%BC%D0%B0%D0%BD%D0%B0+%D0%A8%D1%83%D1%85%D0%B5%D0%B2%D0%B8%D1%87%D0%B0%2C+2%2F2%D0%90" as string,
  measure: false,
  sizeHelp: true,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Матеріал" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3092",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
