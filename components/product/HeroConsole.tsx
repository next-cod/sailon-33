"use client";

import { HeroConversation } from "./HeroConversation";

export function HeroConsole() {
  return (
    <div className="hero-console-float relative mx-auto w-full rounded-[24px] bg-white p-5 max-md:p-3.5 max-md:[animation:none]">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 max-md:gap-2 max-md:pb-3">
        <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-[var(--cream)] text-sm font-extrabold">К</span><div><p className="text-sm font-extrabold">Клиент</p><p className="text-xs text-[var(--muted)]">выбирает формат</p></div></div>
        <span className="flex items-center gap-2 text-xs font-bold text-[var(--leaf)]"><span className="status-pulse size-2 rounded-full bg-[var(--signal)]"/>Отвечает AI-бот</span>
      </div>
      <HeroConversation />
    </div>
  );
}
