"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { legalDetails, legalRegistrationLine } from "@/config/legal-details";
import { useSiteLanguage } from "@/lib/use-site-language";
import { AnalyticsSettings } from "@/components/layout/SiteAnalytics";
import { metrikaId } from "@/config/metrika";

type LegalSection = {
  id?: string;
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
};

export type LocalizedDocument = {
  cookieSettings?: boolean;
  revision?: string;
  ru: { title: string; intro: string; sections: readonly LegalSection[] };
  en: { title: string; intro: string; sections: readonly LegalSection[] };
};

export function LocalizedLegalPage({ document }: { document: LocalizedDocument }) {
  const { language } = useSiteLanguage();
  const copy = document[language];

  return (
    <main className="legal-page">
      <div className="legal-toolbar">
        <Link className="legal-back" href="/" aria-label={language === "ru" ? "Вернуться на сайт" : "Back to site"} title={language === "ru" ? "Вернуться на сайт" : "Back to site"}>
          <ArrowLeft size={21} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      </div>
      <article>
        <h1>{copy.title}</h1>
        <p className="legal-intro">{copy.intro}</p>
        <p className="legal-updated">{language === "ru" ? "Дата редакции" : "Effective date"}: {document.revision ?? legalDetails.effectiveDate}</p>
        {document.cookieSettings && metrikaId > 0 && <AnalyticsSettings />}
        {copy.sections.map((section, index) => (
          <section key={section.title} id={section.id}>
            <h2>{index + 1}. {section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <footer>
          <nav aria-label={language === "ru" ? "Документы и контакты" : "Documents and contacts"}>
            <Link href="/legal/offer">{language === "ru" ? "Публичная оферта" : "Public offer"}</Link>
            <Link href="/legal/terms">{language === "ru" ? "Пользовательское соглашение" : "Terms of use"}</Link>
            <Link href="/legal/privacy">{language === "ru" ? "Политика обработки данных" : "Privacy policy"}</Link>
            <Link href="/legal/consent">{language === "ru" ? "Согласие для чата" : "Chat consent"}</Link>
            <Link href="/legal/cookies">{language === "ru" ? "Файлы cookie" : "Cookies"}</Link>
            <Link href="/contacts">{language === "ru" ? "Контакты" : "Contacts"}</Link>
          </nav>
          <p>{legalDetails.fullName}</p>
          <p>{legalRegistrationLine}</p>
          <p>{language === "ru" ? "Адрес регистрации" : "Registered address"}: {legalDetails.registrationAddress}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1"><a href={legalDetails.emailHref}>{legalDetails.email}</a><a href={legalDetails.phoneHref}>{legalDetails.phone}</a></p>
        </footer>
      </article>
    </main>
  );
}
