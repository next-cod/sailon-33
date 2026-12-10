import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function FinalCtaSection() {
  return (
    <section className="final-cta-section relative bg-white pb-0 pt-12 max-md:pt-8 max-md:before:absolute max-md:before:inset-x-0 max-md:before:bottom-0 max-md:before:h-10 max-md:before:bg-[var(--forest-deep)]">
      <div className="final-cta-shell container-shell relative">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-[var(--signal)] p-7 text-[var(--forest-deep)] shadow-[0_24px_70px_rgba(95,198,70,.24)] max-md:px-[clamp(22px,6.8vw,40px)] max-md:py-7 max-md:shadow-none sm:p-12 lg:p-16">
          <Image src="/figma/logo-footer.png" alt="" width={320} height={320} className="pointer-events-none absolute -bottom-20 -right-8 size-72 object-contain opacity-30 max-md:-bottom-9 max-md:right-1 max-md:size-[clamp(154px,43vw,224px)] max-md:opacity-20" />
          <div className="relative max-w-5xl">
            <h2 className="section-title balance">Посмотрите, как Сэйлон будет работать именно с вашими клиентами</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--forest-deep)]/72 max-md:mt-4 max-md:text-base max-md:leading-snug">14 дней, чтобы собрать настройки, подключить первый канал и проверить реальные диалоги, без обязательства сразу менять весь процесс</p>
            <div className="mt-8 flex flex-col gap-4 max-md:mt-5 max-md:items-start max-md:gap-3 sm:flex-row sm:items-center">
              <TrackedLink href={siteLinks.signup} event="final_signup_click" data-mobile-cta-source="final" variant="light" className="!bg-[var(--forest-deep)] !text-white hover:!bg-[var(--forest)] max-md:rounded-full max-md:px-5">
                Попробовать бесплатно <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
              </TrackedLink>
              <span className="flex items-center gap-2 text-sm font-semibold"><Check size={17} className="shrink-0" aria-hidden="true" /><span>10 000 кредитов уже на аккаунте</span></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
