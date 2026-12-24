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
  canonicalUrl: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saleonbot.ru").origin,
  description:
    "Создайте в Сэйлоне AI-бота для Telegram, ВКонтакте, WhatsApp и сайта. Он ответит по вашему прайсу, соберёт заявку и подключит менеджера. 14 дней бесплатно.",
} as const;
