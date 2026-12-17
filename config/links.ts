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
    "Сэйлон отвечает клиентам 24/7 в Telegram, ВКонтакте, WhatsApp и на сайте. AI-бот использует базу знаний, собирает заявки и подключает менеджера. 14 дней бесплатно.",
} as const;
