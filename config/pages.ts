import { siteConfig, siteLinks } from "@/config/links";
import { documents } from "@/content/documents";

const pages = {
  home: {
    path: "/",
    label: "AI-бот для продаж",
    title: "Сэйлон — AI-бот для продаж в мессенджерах и на сайте",
    description: siteConfig.description,
  },
  contacts: {
    path: siteLinks.contact,
    label: "Контакты",
    title: "Контакты и реквизиты Сэйлона",
    description: "Телефон, почта, Telegram и реквизиты Сэйлона. Свяжитесь с командой по вопросам внедрения AI-бота, доработок и сотрудничества.",
  },
  support: {
    path: siteLinks.support,
    label: "Поддержка",
    title: "Поддержка Сэйлона — подключение и настройка AI-бота",
    description: "Как связаться с поддержкой Сэйлона по телефону, почте или в Telegram и что указать в обращении по работе AI-бота.",
  },
};

export type PageId = keyof typeof pages | keyof typeof documents;
export const pageIds = [...Object.keys(pages), ...Object.keys(documents)] as PageId[];

function documentInfo(id: keyof typeof documents) {
  const { title, intro } = documents[id].ru;
  return { path: "/legal/" + id, label: title, title: title + " — Сэйлон", description: intro };
}

export function pageInfo(id: PageId) {
  const info = id === "home" || id === "contacts" || id === "support" ? pages[id] : documentInfo(id);
  return {
    ...info,
    url: siteConfig.canonicalUrl + info.path,
    image: siteConfig.canonicalUrl + "/share/" + id,
  };
}
