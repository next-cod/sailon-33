import { Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

const plans = [
  ["Старт", "5 900 ₽", "1 500", "≈ 300 диалогов · 1 канал"],
  ["Продажи", "11 900 ₽", "4 000", "≈ 800 диалогов · до 3 каналов"],
  ["Команда", "24 900 ₽", "10 000", "≈ 2 000 диалогов · до 5 каналов"],
] as const;

export function PricingSection() {
  return (
    <section id="pricing" className="section-space bg-[var(--canvas)]">
      <div className="container-shell">
        <Reveal className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-8">
          <h2 className="pricing-title md:hidden">Тарифы</h2>
          <p className="mt-3 text-lg leading-[25px] text-[#4b6256] md:hidden"><strong>14 дней бесплатно.</strong> Затем выберите пакет под ваш поток обращений</p>
          <h2 className="section-title max-w-[1150px] max-md:hidden">14 дней бесплатно. Затем выберите пакет под ваш поток обращений</h2>
          <span className="mt-6 inline-block -rotate-2 rounded-xl bg-white px-7 py-4 text-center font-extrabold text-[var(--leaf)] shadow-md max-md:mt-3 max-md:flex max-md:min-h-[26px] max-md:rotate-0 max-md:flex-wrap max-md:items-center max-md:gap-x-2 max-md:bg-transparent max-md:p-0 max-md:text-left max-md:font-bold max-md:leading-snug max-md:shadow-none lg:mt-0">
            <span>10 000 кредитов</span><br className="max-md:hidden" />{" "}<span className="text-sm max-md:font-semibold max-md:text-[var(--forest-deep)]">уже на вашем аккаунте</span>
          </span>
        </Reveal>
        <div className="mt-14 grid gap-4 max-md:mt-6 lg:grid-cols-3">
          {plans.map(([name, price, volume, note], index) => {
            const featured = index === 1;
            return (
              <Reveal key={name} delay={index * .05} className={`pricing-plan relative rounded-[22px] border p-7 max-md:p-5 ${featured ? "pricing-plan-featured border-[var(--forest)] bg-[var(--forest)] text-white" : "border-[var(--line)] bg-white"}`}>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h3 className={`font-bold ${featured ? "text-white/65" : "md:text-[var(--muted)]"}`}>{name}</h3>
                  {featured && <span className="pricing-badge rounded-full bg-[var(--signal)] px-4 py-2 text-[10px] font-extrabold text-[var(--forest-deep)] md:absolute md:right-4 md:top-[-13px]">Берут чаще всего</span>}
                </div>
                <div className="mt-7 flex flex-wrap items-end gap-2 max-md:mt-3">
                  <p className="pricing-amount text-4xl font-extrabold tracking-[-.04em]">{price}</p>
                  <span className={`pb-1 text-xs max-md:text-[13px] max-md:leading-5 ${featured ? "text-white/45 max-md:text-[#abc5b6]" : "text-[var(--muted)] max-md:text-[#4b6256]"}`}>в месяц</span>
                </div>
                <p className={`mt-6 border-t pt-5 text-sm max-md:mt-3 max-md:pt-3 ${featured ? "border-white/15 text-white/65 max-md:text-[#d5e4db]" : "border-[var(--line)] text-[var(--muted)] max-md:text-[#4b6256]"}`}><strong className="md:font-normal">{volume}</strong> ответов бота / месяц</p>
                <p className={`mt-5 max-md:mt-1 max-md:text-sm ${featured ? "text-white/75" : "text-[var(--muted)]"}`}>{note}</p>
                <TrackedLink href={siteLinks.signup} event="pricing_signup_click" variant={featured ? "light" : "primary"} className="mt-7 w-full max-md:mt-4">Начать бесплатный тест</TrackedLink>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-[var(--muted)] max-md:hidden">10 000 кредитов уже на аккаунте для проверки Сэйлона на реальных диалогах.</p>
        <div className="pricing-extras mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <p className="font-extrabold">Более 10 000 ответов в месяц</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Индивидуальные условия — согласуем заранее.</p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <p className="font-extrabold text-balance">Настройка нашей командой&nbsp;— <span className="whitespace-nowrap">40 000 ₽</span></p>
            <p className="mt-2 text-sm text-[var(--muted)]">Настройте сами бесплатно или поручите настройку нашей команде.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
