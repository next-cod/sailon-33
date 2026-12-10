"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { ContactPopover } from "@/components/layout/ContactPopover";

const nav = [
  ["Как отвечает", "how"],
  ["Настройка", "control"],
  ["Сценарии", "demo"],
  ["Тарифы", "pricing"],
  ["Вопросы", "faq"],
];

export function Header() {
  const [panel, setPanel] = useState<"menu" | "contacts" | null>(null);
  const menuOpen = panel === "menu";
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const close = () => setPanel(null);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setPanel(null);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const setContactsOpen = useCallback((open: boolean) => {
    setPanel((current) => open ? "contacts" : current === "contacts" ? null : current);
  }, []);

  const navigateTo = (id: string) => {
    setPanel(null);
    document.querySelector<HTMLElement>(`.responsive-landing #${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header ref={headerRef} className="responsive-header sticky top-0 z-50 border-b border-black/5 bg-[rgba(255,255,255,.94)] backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between gap-4 lg:h-[86px]">
        <button type="button" className="responsive-brand" onClick={() => navigateTo("top")} aria-label="Сэйлон — наверх">
          <Image src="/figma/logo-header.png" alt="" width={44} height={44} priority />
          <strong>Сэйлон</strong>
        </button>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {nav.map(([label, id]) => <button key={id} type="button" className="text-[15px] font-bold transition-colors hover:text-[var(--leaf)]" onClick={() => navigateTo(id)}>{label}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          <ContactPopover open={panel === "contacts"} onOpenChange={setContactsOpen} />
          <button ref={menuButtonRef} type="button" className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-white lg:hidden" onClick={() => setPanel(menuOpen ? null : "menu")} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} aria-controls={menuOpen ? menuId : undefined}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="responsive-header__mobile-menu container-shell border-t border-[var(--line)] py-5 lg:hidden">
          <nav id={menuId} className="grid gap-1" aria-label="Мобильная навигация">
            {nav.map(([label, id]) => <button key={id} type="button" onClick={() => navigateTo(id)} className="rounded-xl px-3 py-3 text-left text-lg font-semibold hover:bg-white">{label}</button>)}
          </nav>
        </div>
      )}
    </header>
  );
}
