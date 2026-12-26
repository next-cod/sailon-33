import Image from "next/image";
import { Check } from "lucide-react";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";
import { formatAmount, formatPlanPrice, plans, setupPrice } from "@/content/plans";

const largestPlan = plans[plans.length - 1];

export function PricingSection({ onChoose }: { onChoose: (index: number) => void }) {
  return (
    <section id="pricing" className="section-space" aria-labelledby="pricing-title">
      <div className="container-shell">
        <div className="plan-heading">
          <h2 className="section-title" id="pricing-title">Тарифы</h2>
          <TrackedLink className="plan-trial" href={siteLinks.signup} event="pricing_signup_click" arrow>
            Попробовать бесплатно 14 дней
          </TrackedLink>
        </div>
        <div className="pricing-plans">
          {plans.map(({ name, price, volume, channels, artwork, useCase }, index) => (
            <article key={name} className="pricing-plan" data-plan={artwork}>
              <div className="plan-art">
                <Image src={`/plan-${artwork}.webp`} width={160} height={160} unoptimized alt="" />
              </div>
              <div className="plan-title">
                <h3>{name}</h3>
                {artwork === "sales" && (
                  <span className="plan-badge"><span className="lg:hidden">Хит</span><span className="max-lg:hidden">покупают чаще всего</span></span>
                )}
              </div>
              <span className="plan-use">{useCase}</span>
              <p><strong>{formatPlanPrice(price)}</strong> в месяц</p>
              <dl>
                <div><dt>Ответов бота</dt><dd>{formatAmount(volume)}</dd></div>
                <div><dt>Каналов</dt><dd>{channels > 1 ? "до " : ""}{channels}</dd></div>
              </dl>
              <ul className="plan-allowance" role="list">
                <li><Check aria-hidden="true" size={18} /><span><b>{formatAmount(volume)}</b> ответов бота</span></li>
                <li><Check aria-hidden="true" size={18} /><span><b>{channels === 1 ? "1" : `до ${channels}`}</b> {channels === 1 ? "канал" : "каналов"}</span></li>
              </ul>
              <button type="button" className="choose-plan" aria-label={`Выбрать «${name}»`} aria-haspopup="dialog" onClick={() => onChoose(index)}>
                <span>Выбрать<span className="md:hidden"> «{name}»</span></span>
              </button>
            </article>
          ))}
        </div>
        <div className="pricing-notes">
          <div>
            <h3>Настроим бота за {formatPlanPrice(setupPrice)}</h3>
            <p>Это разовая плата за работу нашей команды. Самостоятельная настройка бесплатна.</p>
            <TrackedLink className="plan-trial" href={siteLinks.contact} arrow>Обсудить настройку</TrackedLink>
          </div>
          <div>
            <h3>Больше {formatAmount(largestPlan.volume)} ответов в месяц?</h3>
            <p>Подберём индивидуальные условия под ваш объём, в том числе если нужно подключить больше {largestPlan.channels} каналов.</p>
            <TrackedLink className="plan-trial" href={siteLinks.contact} arrow>Связаться с нами</TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
