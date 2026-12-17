"use client";

import { useCallback, useEffect, useId, useRef, type Dispatch, type MouseEvent, type SetStateAction } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { ContactPopover } from "@/components/layout/ContactPopover";
import { navigateToSection } from "@/lib/section-navigation";

const nav = [
  ["Как отвечает", "how"],
  ["Настройка", "control"],
  ["Сценарии", "demo"],
  ["Тарифы", "pricing"],
  ["Вопросы", "faq"],
];

export type HeaderPanel = "menu" | "contacts" | null;

export function Header({ panel, setPanel }: { panel: HeaderPanel; setPanel: Dispatch<SetStateAction<HeaderPanel>> }) {
  const menuOpen = panel === "menu";
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const close = () => setPanel(null);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, [setPanel]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setPanel(null);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen, setPanel]);

  const setContactsOpen = useCallback((open: boolean) => {
    setPanel((current) => open ? "contacts" : current === "contacts" ? null : current);
  }, [setPanel]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    function closeHiddenMenu() {
      if (wide.matches) setPanel((current) => current === "menu" ? null : current);
    }
    wide.addEventListener("change", closeHiddenMenu);
    return () => wide.removeEventListener("change", closeHiddenMenu);
  }, [setPanel]);

  const navigate = (event: MouseEvent<HTMLAnchorElement>) => {
    navigateToSection(event);
    setPanel(null);
  };

  return (
    <header ref={headerRef} className="responsive-header sticky top-0 z-50 border-b border-black/5 bg-[rgba(255,255,255,.94)] backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between gap-4 lg:h-[86px]">
        <a href="#top" className="responsive-brand" onClick={navigate} aria-label="Сэйлон — наверх">
          <Image src="/figma/logo-header.png" alt="" width={44} height={44} priority />
          <strong>Сэйлон</strong>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} className="text-[15px] font-bold transition-colors hover:text-[var(--leaf)]" onClick={navigate}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <ContactPopover open={panel === "contacts"} onOpenChange={setContactsOpen} />
          <noscript><a className="font-bold" href="/contacts">Написать нам</a></noscript>
          <button ref={menuButtonRef} type="button" className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-white lg:hidden" onClick={() => setPanel(menuOpen ? null : "menu")} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} aria-controls={menuId}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div inert={!menuOpen} className="responsive-header__mobile-menu container-shell border-t border-[var(--line)] py-5 lg:hidden">
        <nav id={menuId} className="grid gap-1" aria-label="Мобильная навигация">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={navigate} className="rounded-xl px-3 py-3 text-left text-lg font-semibold hover:bg-white">{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
