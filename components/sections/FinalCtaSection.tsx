import { SaleonMark } from "@/components/ui/SaleonMark";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function FinalCtaSection() {
  return (
    <section className="final-cta-section relative bg-white pb-0 pt-12 max-md:pt-8 max-md:before:absolute max-md:before:inset-x-0 max-md:before:bottom-0 max-md:before:h-10 max-md:before:bg-[var(--forest-deep)]">
      <div className="final-cta-shell container-shell relative">
        <Reveal className="final-invite relative overflow-clip rounded-[32px] bg-[var(--signal)] p-7 text-[var(--forest-deep)] shadow-[0_24px_70px_rgba(95,198,70,.24)] max-md:px-[clamp(22px,6.8vw,40px)] max-md:py-7 max-md:shadow-none sm:p-12 lg:p-16">
          <SaleonMark />
          <div className="relative max-w-5xl">
            <h2 className="section-title balance">Проверьте AI-бота на своих заявках</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--forest-deep)]/72 max-md:mt-4 max-md:text-base max-md:leading-snug">Добавьте прайс и подключите один канал. У вас будет 14 дней, чтобы проверить ответы бота и передачу чата менеджеру.</p>
            <div className="mt-8 flex flex-col gap-4 max-md:mt-5 max-md:items-start max-md:gap-3 sm:flex-row sm:items-center">
              <TrackedLink href={siteLinks.signup} event="final_signup_click" className="max-md:rounded-full max-md:px-5">
                Попробовать бесплатно <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
              </TrackedLink>
              <span className="flex items-center gap-2 text-sm font-semibold"><Check size={17} className="shrink-0" aria-hidden="true" /><span>10 000 кредитов после регистрации</span></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
