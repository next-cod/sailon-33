"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { SlidersHorizontal } from "lucide-react";
import { characters } from "@/content/site-content";
import { trackMarketingEvent } from "@/lib/analytics";

export function CharacterSwitcher() {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const item = characters[active];

  const selectCharacter = (index: number) => {
    setActive(index);
    trackMarketingEvent("character_switch");
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = characters.length - 1;
    const next = {
      ArrowUp: active === 0 ? last : active - 1,
      ArrowDown: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    }[event.key];

    if (typeof next !== "number") return;
    event.preventDefault();
    selectCharacter(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div className="character-switcher mt-12 grid gap-5 lg:grid-cols-[.78fr_1.22fr] max-md:mt-7 max-md:gap-3">
      <div className="dark-panel rounded-[22px] p-6 sm:p-8 max-md:rounded-[20px] max-md:p-4">
        <div className="flex items-center gap-2 text-sm text-white/55 max-md:leading-4 max-md:text-white/80"><SlidersHorizontal size={16} aria-hidden="true" />Характер ассистента</div>
        <div className="mt-7 grid gap-2 max-md:mt-3 max-md:-mx-1" role="tablist" aria-label="Варианты характера" aria-orientation="vertical" onKeyDown={handleTabKeyDown}>
          {characters.map((character, index) => (
            <button
              key={character.id}
              id={`${panelId}-${character.id}`}
              type="button"
              role="tab"
              aria-label={character.label}
              aria-describedby={`${panelId}-mood-${character.id}`}
              aria-selected={active === index}
              aria-controls={panelId}
              tabIndex={active === index ? 0 : -1}
              onClick={() => selectCharacter(index)}
              className={`flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 text-left transition-colors duration-250 max-md:min-h-12 max-md:px-3 max-md:py-2 ${active === index ? "bg-white text-[var(--forest-deep)]" : "text-white/70 md:hover:bg-white/10"}`}
            >
              <span className="flex min-w-0 flex-1 flex-col items-baseline justify-between gap-0.5 md:max-lg:flex-row md:max-lg:gap-2">
                <span className="leading-tight font-bold max-md:text-sm">{character.label}</span>
                <span id={`${panelId}-mood-${character.id}`} className="text-xs leading-tight opacity-80">{character.mood}</span>
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill={active === index ? "currentColor" : "transparent"}
                className={`shrink-0 transition-colors duration-250 max-md:text-[var(--leaf)] ${active === index ? "text-[var(--leaf)]" : ""}`}
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <circle cx="9" cy="9" r="4.5" className={`origin-center transition-transform duration-250 motion-reduce:transition-none ${active === index ? "scale-100" : "scale-50"}`} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${item.id}`} tabIndex={0} className="relative min-w-0 md:overflow-hidden md:rounded-[22px] md:bg-[var(--paper)] md:p-10 max-md:py-4">
        <p className="sub-title max-w-xl max-md:text-xl! max-md:leading-tight!">«Хочу попробовать. С чего начать?»</p>
        <div aria-live="polite">
          <div key={item.id} className="content-swap mt-9 max-w-2xl rounded-[24px] rounded-bl-[7px] bg-[var(--signal)] p-6 text-lg leading-relaxed text-[var(--forest-deep)] max-md:mt-3 max-md:p-4 max-md:text-base max-md:leading-snug">
            {item.answer}
          </div>
        </div>
        <div className="character-moods mt-7 flex flex-wrap gap-2 max-md:mt-3">
          <span className="rounded-full bg-[var(--cream)] px-3 py-1.5 text-xs font-semibold">{item.mood}</span>
          <span className="rounded-full bg-[var(--cream)] px-3 py-1.5 text-xs font-semibold">без канцелярита</span>
        </div>
      </div>
    </div>
  );
}
