"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { SignalLines } from "@/components/ui/SignalLines";
import { usePinnedSteps } from "@/lib/use-pinned-steps";

const flow = [
  ["book", "Знает бизнес", "Берёт факты из вашей базы знаний"],
  ["context", "Понимает ситуацию", "Учитывает этап и контекст диалога"],
  ["reply", "Отвечает уместно", "Следует правилам и характеру бренда"],
  ["flag", "Ведёт дальше", "Работает ради цели текущего этапа"],
  ["human", "Передаёт человеку", "Если сработало заданное условие"],
] as const;

export function HowItWorksSection() {
  const { stageRef, active, seek } = usePinnedSteps(flow.length);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let target: number;
    switch (event.key) {
      case "ArrowRight": target = Math.min(index + 1, flow.length - 1); break;
      case "ArrowLeft": target = Math.max(index - 1, 0); break;
      case "Home": target = 0; break;
      case "End": target = flow.length - 1; break;
      default: return;
    }
    event.preventDefault();
    stageRef.current?.querySelectorAll<HTMLButtonElement>(".process-steps button")[target]?.focus({ preventScroll: true });
    seek(target);
  }

  return (
    <section id="how" aria-labelledby="process-title" className="how-section section-space bg-[var(--leaf)] text-white">
      <div className="pinned-track container-shell">
        <div className="pinned-stage" ref={stageRef}>
          <div className="process-heading">
            <h2 className="section-title" id="process-title">От первого сообщения<br className="max-md:hidden" /> — к конкретному шагу</h2>
            <p>Наш бот не выдаёт случайные заготовки, он учитывает знания компании, контекст разговора и цель этапа, чтобы каждый ответ двигал клиента</p>
            <SignalLines />
          </div>
          <ol className="process-steps" style={{ "--stop": `${(active + .5) * 100 / flow.length}%` } as CSSProperties}>
            {flow.map(([icon, title, copy], index) => (
              <li key={icon} data-state={index === active ? "current" : index < active ? "done" : "next"}>
                <h3>
                  <button
                    type="button"
                    aria-current={index === active ? "step" : undefined}
                    aria-describedby={`process-${icon}`}
                    onClick={() => seek(index)}
                    onKeyDown={(event) => navigate(event, index)}
                  >
                    <span className="process-node"><ProductIcon name={icon} size={34} /></span>
                    {title}
                  </button>
                </h3>
                <p id={`process-${icon}`}>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
