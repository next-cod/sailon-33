"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { SignalLines } from "@/components/ui/SignalLines";
import { usePinnedSteps } from "@/lib/use-pinned-steps";
import { FeatureArt } from "@/components/product/FeatureArt";

const items = [
  ["tone", "Отвечает с характером!", "Общается с клиентами так, как принято у вас, может быть добрым, энергичным, да вообще любым"],
  ["business", "Знает ваш бизнес", "Отвечает на основе ваших услуг, условий, цен и другой информации"],
  ["context", "Учитывает контекст", "Помнит, о чём шёл разговор, и не начинает каждый ответ с нуля"],
  ["reminder", "Напоминает о себе", "Если клиент пропал, бот напомнит о себе в нужный момент"],
] as const;

export function ProblemSection() {
  const { stageRef, active, seek } = usePinnedSteps(items.length);

  return (
    <section
      className="problem-section section-space bg-white"
      id="capabilities"
      aria-labelledby="feature-title"
    >
      <div className="feature-track pinned-track container-shell">
        <div ref={stageRef} className="feature-stage pinned-stage">
          <div className="feature-heading">
            <h2 className="section-title" id="feature-title">Понимает что нужно клиенту</h2>
            <p>Отвечает не шаблонно, понимает запрос, контекст и следующий шаг в разговоре</p>
            <div className="feature-controls">
              <span className="feature-count" aria-hidden="true">
                <strong key={active}>{String(active + 1).padStart(2, "0")}</strong> / {String(items.length).padStart(2, "0")}
              </span>
              <button type="button" aria-label="Предыдущая карточка" aria-disabled={active === 0} onClick={() => seek(active - 1)}>
                <ArrowUp aria-hidden="true" />
              </button>
              <button type="button" aria-label="Следующая карточка" aria-disabled={active === items.length - 1} onClick={() => seek(active + 1)}>
                <ArrowDown aria-hidden="true" />
              </button>
              <span className="sr-only" aria-live="polite">{active + 1} из {items.length}. {items[active][1]}</span>
            </div>
          </div>
          <div className="feature-deck">
            {items.map(([name, title, copy], index) => (
              <article
                key={name}
                className={`feature-card feature-${name}`}
                data-active={index === active}
                data-depth={active - index}
              >
                <div className="feature-copy">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <div className="feature-visual">
                  <SignalLines />
                  <FeatureArt name={name} />
                </div>
              </article>
            ))}
          </div>
          <span className="feature-note hidden lg:block">Настройте характер своего бота сами</span>
        </div>
      </div>
    </section>
  );
}
