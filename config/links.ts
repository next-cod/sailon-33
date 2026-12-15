export const siteLinks = {
  signup: "https://crm.saleonbot.ru/",
  login: "#pricing",
  contact: "/contacts",
  support: "/support",
  privacy: "/legal/privacy",
  terms: "/legal/terms",
} as const;

export const siteConfig = {
  name: "Сэйлон",
  canonicalUrl: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sailon-33.vercel.app").origin,
  description:
    "Управляемый AI-продавец для входящих обращений. Задайте знания, характер и путь клиента — Сэйлон продолжит диалог и подключит человека там, где это нужно.",
} as const;
