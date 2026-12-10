"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Clock3, Flag, Library, MessageSquareText } from "lucide-react";
import { journeyStages } from "@/content/site-content";
import { ChatBubble } from "./ChatBubble";

export function JourneyDemo() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelId = useId();
  const stage = journeyStages[active];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index + journeyStages.length - 1) % journeyStages.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % journeyStages.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = journeyStages.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="mt-8 overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--paper)] shadow-soft sm:mt-12">
      <div className="grid grid-cols-2 gap-2 border-b border-[var(--line)] p-3 sm:grid-cols-4" role="tablist" aria-label="Этапы пути клиента">
        {journeyStages.map((item, index) => (
          <button
            key={item.id}
            id={`${panelId}-${item.id}`}
            ref={(button) => { tabRefs.current[index] = button; }}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={panelId}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`min-h-11 min-w-0 cursor-pointer rounded-xl px-2 py-2.5 text-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] sm:rounded-2xl sm:px-5 sm:py-4 sm:text-left ${active === index ? "bg-[var(--forest)] text-white" : "bg-[var(--cream)] text-[var(--forest)] hover:bg-[var(--line)] sm:bg-transparent sm:text-[var(--muted)] sm:hover:bg-[var(--cream)]"}`}
          >
            <span className="block text-base font-extrabold sm:text-lg">{item.short}</span>
          </button>
        ))}
      </div>
      <div key={stage.id} id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${stage.id}`} tabIndex={0} className="content-swap grid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--forest)] lg:grid-cols-[1.05fr_.95fr]">
        <div className="p-4 sm:p-9 max-md:bg-white">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--signal)]/20 text-[var(--signal-strong)]" aria-hidden="true"><Flag size={18} /></span>
            <div>
              <p className="text-sm leading-4 font-bold tracking-normal text-[var(--muted)]">Цель этапа</p>
              <h3 className="sub-title mt-1">{stage.title}</h3>
            </div>
          </div>
          <p className="muted mt-5 max-w-xl text-lg max-md:mt-3 max-md:text-base max-md:leading-snug">{stage.goal}</p>
          <dl className="mt-7 grid gap-3 max-md:mt-3 max-md:gap-0 max-md:divide-y max-md:divide-[var(--line)]">
            <InfoRow icon={<MessageSquareText size={17} />} label="Инструкция" value={stage.instruction} />
            <InfoRow icon={<Library size={17} />} label="Нужные знания" value={stage.knowledge} />
            <InfoRow icon={<ArrowRight size={17} />} label="Действие" value={stage.action} />
          </dl>
          {stage.id === "doubt" && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--signal)]/12 px-4 py-3 text-sm font-semibold">
              <Clock3 size={17} className="shrink-0" aria-hidden="true" />Если диалог остановился — follow-up по правилам этапа
            </div>
          )}
        </div>
        <div className="bg-[var(--cream)] p-4 sm:p-9 max-md:border-t max-md:border-[var(--line)] max-md:bg-white">
          <div className="mx-auto max-w-md rounded-[24px] bg-white p-4 shadow-sm sm:p-5 max-md:rounded-none max-md:p-0 max-md:shadow-none">
            <p className="mb-5 text-sm font-extrabold text-[var(--muted)] max-md:mb-3">Диалог меняет задачу вместе с этапом</p>
            <div className="grid gap-3"><ChatBubble side="client">{stage.customer}</ChatBubble><ChatBubble side="assistant">{stage.assistant}</ChatBubble></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="grid grid-cols-[18px_minmax(0,1fr)] items-start gap-x-2.5 gap-y-1 py-2.5 text-sm md:grid-cols-[28px_110px_1fr] md:gap-2 md:rounded-xl md:border md:border-[var(--line)] md:bg-white md:px-4 md:py-3">
      <dt className="col-span-2 grid grid-cols-subgrid items-center font-bold">
        <span className="text-[var(--leaf)]" aria-hidden="true">{icon}</span>
        <span>{label}</span>
      </dt>
      <dd className="col-start-2 leading-snug text-[var(--muted)] md:col-auto md:leading-normal">{value}</dd>
    </div>
  );
}
