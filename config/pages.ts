import { siteConfig, siteLinks } from "@/config/links";
import { documents } from "@/content/documents";

const pages = {
  home: {
    path: "/",
    label: "AI-бот для продаж",
    title: "AI-бот для продаж в мессенджерах и на сайте – Сэйлон",
    description: siteConfig.description,
  },
  contacts: {
    path: siteLinks.contact,
    label: "Контакты",
    title: "Контакты и реквизиты Сэйлона",
    description: "Контакты команды Сэйлона для обсуждения AI-бота и доработок. Телефон, электронная почта, Telegram, реквизиты и почтовый адрес.",
  },
  support: {
    path: siteLinks.support,
    label: "Поддержка",
    title: "Поддержка Сэйлона – подключение и настройка AI-бота",
    description: "Помощь с подключением и настройкой AI-бота в Сэйлоне. Как связаться с поддержкой по телефону, почте или в Telegram и что указать в обращении.",
  },
};

export type PageId = keyof typeof pages | keyof typeof documents;
export const pageIds = [...Object.keys(pages), ...Object.keys(documents)] as PageId[];

function documentInfo(id: keyof typeof documents) {
  const { title, intro } = documents[id].ru;
  return { path: "/legal/" + id, label: title, title: title + " – Сэйлон", description: intro };
}

export function pageInfo(id: PageId) {
  const info = id === "home" || id === "contacts" || id === "support" ? pages[id] : documentInfo(id);
  return {
    ...info,
    url: siteConfig.canonicalUrl + info.path,
    image: siteConfig.canonicalUrl + "/share/" + id,
  };
}
