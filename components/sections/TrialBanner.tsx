import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { siteLinks } from "@/config/links";
import { trackMarketingEvent } from "@/lib/analytics";

const repeats = 9;

export function TrialBanner() {
  return (
    <section className="trial-strip" aria-label="Бесплатный тест">
      <a
        className="trial-band"
        href={siteLinks.signup}
        onClick={() => trackMarketingEvent("trial_signup_click")}
      >
        <span className="sr-only">14 дней бесплатно. Перейти к регистрации</span>
        <span className="trial-track" aria-hidden="true" style={{ "--repeats": repeats } as CSSProperties}>
          {Array.from({ length: repeats }, (_, i) => (
            <span className="trial-item" key={i}>
              <span>14 дней бесплатно</span>
              <span className="trial-arrow">
                <ArrowUpRight strokeWidth={2} />
              </span>
            </span>
          ))}
        </span>
      </a>
    </section>
  );
}
