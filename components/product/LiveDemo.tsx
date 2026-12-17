"use client";

import { useState, type KeyboardEvent } from "react";
import { CircleDot, Goal, Sparkles, UserRound } from "lucide-react";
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
    <div className="live-demo mt-12 overflow-hidden rounded-[28px] bg-[var(--forest-deep)] p-4 text-white shadow-soft sm:p-7 max-md:mt-7">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-4 max-md:grid max-md:grid-cols-2 max-md:overflow-visible max-md:pb-2" role="tablist" aria-label="Демонстрационные сценарии" onKeyDown={handleTabKeyDown}>
        {demoScenarios.map((item, index) => (
          <button
            key={item.id}
            id={`demo-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="demo-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => selectScenario(index)}
            className={`min-w-max cursor-pointer rounded-full px-4 py-2.5 transition-colors duration-250 max-md:min-h-11 max-md:min-w-0 max-md:px-1.5 max-md:py-1 ${active === index ? "bg-[var(--signal)] text-[var(--forest-deep)]" : "bg-white/10 text-white/90 hover:bg-white/15"}`}
          >
            <span className="block max-md:text-[clamp(13px,3.8vw,15px)] max-md:leading-[1.15] max-md:font-bold">{item.label}</span>
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${scenario.id}`} aria-live="polite" className="mt-2 grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
        <div className="demo-dialog rounded-[24px] bg-[var(--paper)] p-5 text-[var(--ink)] sm:p-7 max-md:rounded-2xl max-md:p-3">
          <div className="flex items-center justify-between px-1 text-sm font-bold md:text-base">
            <span className="flex items-center gap-1.5 text-[#52635a]">
              <UserRound size={16} aria-hidden="true" />Клиент
            </span>
            <span className="flex items-center gap-2 text-[var(--forest)]">
              <span className="status-pulse size-2 rounded-full bg-[var(--signal-strong)]" aria-hidden="true" />Сэйлон
            </span>
          </div>
          <div className="mt-3 grid gap-2.5 md:mt-5 md:gap-3">
            {scenario.messages.map(([side, text], index) => (
              <div key={`${scenario.id}-${index}`} className="scenario-message-lite" style={{ animationDelay: `${index * 80}ms` }}>
                <span className="sr-only">{side === "client" ? "Клиент" : "Сэйлон"}</span>
                <ChatBubble side={side}>{text}</ChatBubble>
              </div>
            ))}
          </div>
        </div>
        <dl key={scenario.id} className="content-swap grid content-start gap-3 max-md:gap-0 max-md:px-2 md:max-lg:grid-cols-3">
          <DemoMeta icon={<CircleDot size={17} />} label="Этап" value={scenario.stage} />
          <DemoMeta icon={<Sparkles size={17} />} label="Характер" value={scenario.character} />
          <DemoMeta icon={<Goal size={17} />} label="Цель" value={scenario.goal} />
        </dl>
      </div>
    </div>
  );
}

function DemoMeta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-[22px] bg-white/[.06] p-5 max-md:grid max-md:grid-cols-[5.5rem_minmax(0,1fr)] max-md:items-center max-md:gap-2 max-md:bg-transparent max-md:px-0 max-md:py-2">
      <dt className="flex items-center gap-2 text-xs text-white/70"><span aria-hidden="true">{icon}</span>{label}</dt>
      <dd className="mt-3 font-bold max-md:mt-0 max-md:text-sm max-md:leading-snug">{value}</dd>
    </div>
  );
}
