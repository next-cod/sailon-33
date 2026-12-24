import { ArrowUpRight } from "lucide-react";
import { siteLinks } from "@/config/links";
import { trackMarketingEvent } from "@/lib/analytics";

export function TrialBanner() {
  return (
    <section className="trial-strip" aria-label="Бесплатный тест">
      <a
        className="trial-band"
        href={siteLinks.signup}
        onClick={() => trackMarketingEvent("trial_signup_click")}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <span className="trial-item" key={i} aria-hidden={i !== 4}>
            14 дней бесплатно
            <span className="trial-arrow" aria-hidden="true">
              <ArrowUpRight strokeWidth={2} />
            </span>
          </span>
        ))}
        <span className="sr-only">Перейти к регистрации</span>
      </a>
    </section>
  );
}
