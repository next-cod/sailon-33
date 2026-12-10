"use client";

import { useState, type KeyboardEvent } from "react";
import { CircleDot, Goal, Sparkles } from "lucide-react";
import { demoScenarios } from "@/content/site-content";
import { trackMarketingEvent } from "@/lib/analytics";
import { ChatBubble } from "./ChatBubble";

export function LiveDemo() {
  const [active, setActive] = useState(0);
  const scenario = demoScenarios[active];

  const selectScenario = (index: number) => {
    setActive(index);
    trackMarketingEvent("demo_scenario_switch");
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = demoScenarios.length - 1;
    const next = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    }[event.key];

    if (typeof next !== "number") return;
    event.preventDefault();
    selectScenario(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div className="mt-12 overflow-hidden rounded-[28px] bg-[var(--forest-deep)] p-4 text-white shadow-soft sm:p-7 max-md:mt-7 max-md:p-3">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-4 max-md:grid max-md:grid-cols-2 max-md:overflow-visible max-md:pb-2" role="tablist" aria-label="Демонстрационные сценарии" onKeyDown={handleTabKeyDown}>
        {demoScenarios.map((item, index) => (
          <button key={item.id} id={`demo-tab-${item.id}`} type="button" role="tab" aria-selected={active === index} aria-controls="demo-panel" tabIndex={active === index ? 0 : -1} onClick={() => selectScenario(index)} className={`min-w-max cursor-pointer rounded-full px-4 py-2.5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--signal)] max-md:flex max-md:min-h-11 max-md:min-w-0 max-md:items-center max-md:justify-center max-md:rounded-xl max-md:px-2 max-md:py-1 ${active === index ? "bg-[var(--signal)] text-[var(--forest-deep)]" : "bg-white/8 text-white/65 hover:bg-white/12 max-md:text-white/85"}`}>
            <span className="max-md:text-[13px] max-md:leading-[1.15] max-md:font-bold">{item.label}</span>
          </button>
        ))}
      </div>
      <div key={scenario.id} id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${scenario.id}`} aria-live="polite" className="content-swap mt-2 grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
          <div className="rounded-[24px] bg-[var(--paper)] p-5 text-[var(--ink)] sm:p-7 max-md:rounded-2xl max-md:p-3">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4"><div><p className="font-bold">Диалог в работе</p><p className="text-xs text-[var(--muted)]">Сейлон · отвечает сейчас</p></div><span className="flex items-center gap-2 text-xs font-bold text-[var(--success)]"><span className="status-pulse size-2 rounded-full bg-[var(--signal-strong)]"/>онлайн</span></div>
            <div className="mt-5 grid gap-3">{scenario.messages.map(([side, text], index) => <div className="scenario-message-lite" style={{ animationDelay: `${index * 80}ms` }} key={`${side}-${index}`}><ChatBubble side={side as "client" | "assistant"}>{text}</ChatBubble></div>)}</div>
          </div>
          <div className="grid content-start gap-3">
            <dl className="grid gap-3 max-md:gap-0 max-md:divide-y max-md:divide-white/12 max-md:rounded-2xl max-md:bg-white/[.06] max-md:px-3">
              <DemoMeta icon={<CircleDot size={17} />} label="Этап" value={scenario.stage} />
              <DemoMeta icon={<Sparkles size={17} />} label="Характер" value={scenario.character} />
              <DemoMeta icon={<Goal size={17} />} label="Цель" value={scenario.goal} />
            </dl>
            <p className="rounded-[22px] border border-[var(--signal)]/30 bg-[var(--leaf)] p-5 text-sm font-semibold leading-relaxed text-white max-md:hidden">Для каждого сценария свои правила разговора. Меняются цель, характер и следующий шаг</p>
          </div>
      </div>
    </div>
  );
}

function DemoMeta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-white/[.06] p-5 max-md:grid max-md:grid-cols-[5.5rem_minmax(0,1fr)] max-md:items-center max-md:gap-2 max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:px-0 max-md:py-3">
      <dt className="flex items-center gap-2 text-xs text-white/45 max-md:text-white/75"><span aria-hidden="true">{icon}</span>{label}</dt>
      <dd className="mt-3 font-bold max-md:mt-0 max-md:text-sm max-md:leading-snug">{value}</dd>
    </div>
  );
}
