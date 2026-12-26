import { landingNav } from "@/content/landing";
import { SaleonMark } from "@/components/ui/SaleonMark";
import Link from "next/link";
import { legalDetails, legalRegistrationLine } from "@/config/legal-details";
import { siteLinks } from "@/config/links";
import { navigateToSection } from "@/lib/section-navigation";

export function Footer() {
  return (
    <footer className="dark-panel border-t border-white/10 pb-24 pt-14 max-md:pt-8 md:py-14">
      <div className="container-shell grid gap-10 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-6 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_.7fr_1.25fr]">
        <div className="max-md:col-span-2">
          <a href="#top" className="responsive-footer-brand" onClick={navigateToSection} aria-label="Сэйлон – наверх">
            <SaleonMark />
            <strong>Сэйлон</strong>
          </a>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 max-md:mt-2 max-md:leading-snug">Сэйлон – сервис для создания AI-ботов, которые отвечают клиентам и принимают заявки на сайте и в мессенджерах.</p>
        </div>
        <FooterColumn title="Продукт" items={landingNav} />
        <FooterColumn title="Компания" items={[["Команда", "team"], ["Обсудить доработку", "custom"]]} links={[["Поддержка", siteLinks.support], ["Контакты", siteLinks.contact]]} />
        <div className="responsive-footer-column max-md:col-span-2"><strong>Документы</strong><Link href="/legal/offer">Публичная оферта</Link><Link href={siteLinks.terms}>Пользовательское соглашение</Link><Link href={siteLinks.privacy}>Политика обработки персональных данных</Link><Link href="/legal/consent">Согласие на обработку данных</Link><Link href="/legal/cookies">Политика файлов cookie</Link></div>
        <div className="responsive-footer-bottom"><span>© 2026 Сэйлон</span><span>{legalDetails.shortName}</span><span>{legalRegistrationLine}</span><div className="responsive-footer-contacts"><a href={legalDetails.emailHref}>{legalDetails.email}</a><a href={legalDetails.telegramHref} target="_blank" rel="noopener noreferrer">Telegram: {legalDetails.telegram}</a></div></div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items, links = [] }: { title: string; items: string[][]; links?: string[][] }) {
  return (
    <div className="responsive-footer-column">
      <strong>{title}</strong>
      {items.map(([label, id]) => <a key={id} href={`#${id}`} onClick={navigateToSection}>{label}</a>)}
      {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
    </div>
  );
}
