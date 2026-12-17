"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useSaleonChat } from "@/components/layout/SaleonChat";
import { ContactPopover } from "@/components/layout/ContactPopover";
import { siteLinks } from "@/config/links";

const ExactFigmaPage = dynamic(() => import("./ExactFigmaPage"), { ssr: false });
const InteractiveFooter = dynamic(
  () => import("./InteractiveFooter").then((module) => module.InteractiveFooter),
  { ssr: false },
);
const FunctionalLayer = dynamic(
  () => import("./FunctionalLayer").then((module) => module.FunctionalLayer),
  { ssr: false },
);

const SavingsCalculatorPopup = dynamic(
  () => import("@/components/marketing/SavingsCalculatorPopup").then((module) => module.SavingsCalculatorPopup),
  { ssr: false },
);

const DESIGN_WIDTH = 1700;
const DESIGN_HEIGHT = 13584;
const DESKTOP_QUERY = "(min-width: 1360px)";

function getCanvasScale() {
  return document.documentElement.clientWidth / DESIGN_WIDTH;
}


const anchors = [
  { id: "how", y: 2747 },
  { id: "features", y: 4609 },
  { id: "demo", y: 6275 },
  { id: "pricing", y: 10577 },
  { id: "faq", y: 11537 },
  { id: "team", y: 9650 },
  { id: "custom", y: 9140 },
];

const anchorPositions: Record<string, number> = { "#top": 0, ...Object.fromEntries(anchors.map(({ id, y }) => [`#${id}`, y])) };

const headerLinks = [
  { ru: "Как отвечает", en: "How it responds", href: "#how" },
  { ru: "Настройка", en: "Setup", href: "#features" },
  { ru: "Сценарии", en: "Scenarios", href: "#demo" },
  { ru: "Тарифы", en: "Pricing", href: "#pricing" },
  { ru: "Вопросы", en: "Questions", href: "#faq" },
];

const revealNodeIds = [
  "2007:3", "2070:23", "2070:22", "2007:4", "2013:5", "2143:45",
  "2007:37", "2013:20", "2007:49", "2013:27", "2013:29", "2013:31", "2013:33", "2013:35",
  "2007:62", "2013:38", "2007:85", "2077:37", "2007:103", "2013:57", "2007:118",
  "2007:135", "2013:84", "2007:156", "2007:180", "2013:112", "2007:221", "2013:135",
  "2016:992", "2016:994", "2016:1005", "2016:1016", "2016:1027", "2007:244", "2013:143", "2007:276", "2013:162",
];

export function ExactFigmaCanvas() {
  const { chatOpen } = useSaleonChat();
  const [scale, setScale] = useState(1);
  const language = "ru" as const;
  const [headerCompact, setHeaderCompact] = useState(false);
  const [marketingReady, setMarketingReady] = useState(false);
  const [desktopActive, setDesktopActive] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let frame = 0;
    const updateScale = () => {
      frame = 0;
      const nextScale = getCanvasScale();
      setScale((currentScale) => currentScale === nextScale ? currentScale : nextScale);
    };
    const scheduleScaleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScale);
    };
    updateScale();
    window.addEventListener("resize", scheduleScaleUpdate, { passive: true });
    return () => {
      window.removeEventListener("resize", scheduleScaleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktopActive(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    // The responsive layout is already scrollable before the desktop canvas hydrates.
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (window.location.hash) window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => { window.history.scrollRestoration = previousScrollRestoration; };
  }, []);

  useEffect(() => {
    const updateHeader = () => setHeaderCompact((current) => {
      // A small gap between thresholds prevents flicker on touchpad scroll reversals.
      return window.scrollY > (current ? 18 : 40);
    });
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const enableMarketing = () => setMarketingReady(true);
    const idleId = window.requestIdleCallback?.(enableMarketing, { timeout: 1200 });
    const timeoutId = idleId === undefined ? window.setTimeout(enableMarketing, 650) : undefined;
    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  const navigateTo = useCallback((href: string) => {
    const target = anchorPositions[href];
    if (target === undefined) return;
    const currentScale = getCanvasScale();
    window.scrollTo({ top: Math.max(0, target * currentScale - 68), behavior: "smooth" });
  }, []);

  useEffect(() => {
    const root = canvasRef.current;
    if (!root || !desktopActive || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("figma-reveal");
        observer.unobserve(entry.target);
      }),
      { rootMargin: "0px 0px 80px 0px" },
    );
    // The exported canvas loads asynchronously and remounts across breakpoints.
    const watch = new MutationObserver(prepare);
    function prepare() {
      if (!root?.querySelector('[data-node-id="2003:2"]')) return;
      watch.disconnect();
      revealNodeIds.forEach((id, index) => {
        const node = root.querySelector<HTMLElement>(`[data-node-id="${id}"]`);
        if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
        node.style.setProperty("--reveal-delay", `${(index % 5) * 45}ms`);
        observer.observe(node);
      });
    }
    watch.observe(root, { childList: true });
    prepare();
    return () => {
      watch.disconnect();
      observer.disconnect();
    };
  }, [desktopActive]);


  return (
    <main
        className="figma-page-shell desktop-landing"
        style={{ width: DESIGN_WIDTH * scale, height: DESIGN_HEIGHT * scale }}
      >
      <header className={`sticky-site-header${headerCompact ? " is-compact" : ""}`}>
        <div className="sticky-site-header__inner">
          <button type="button" className="sticky-site-header__brand" aria-label={language === "ru" ? "Сэйлон — наверх" : "Saleon — back to top"} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <Image src="/figma/logo-header.png" alt="" width={52} height={52} priority />
            <strong>{language === "ru" ? "Сэйлон" : "Saleon"}</strong>
          </button>
          <nav className="sticky-site-header__nav" aria-label={language === "ru" ? "Основная навигация" : "Main navigation"}>
            {headerLinks.map((item) => (
              <button key={item.href} type="button" onClick={() => navigateTo(item.href)}>
                {language === "ru" ? item.ru : item.en}
              </button>
            ))}
          </nav>
          <div className="sticky-site-header__actions">
            <ContactPopover variant="desktop" />
          </div>
        </div>
      </header>
      {marketingReady && desktopActive && <SavingsCalculatorPopup deferPresentation={chatOpen} onCreateBot={() => window.location.assign(siteLinks.signup)} />}
      <div
        ref={canvasRef}
        className="figma-page-canvas"
        style={{ width: DESIGN_WIDTH, height: DESIGN_HEIGHT, transform: `scale(${scale})` }}
      >
        {desktopActive && <ExactFigmaPage language={language} />}
        {desktopActive && <FunctionalLayer rootRef={canvasRef} />}
        {desktopActive && anchors.map((anchor) => (
          <span key={anchor.id} id={anchor.id} className="site-anchor absolute left-0" style={{ top: anchor.y }} />
        ))}
        {desktopActive && (
          <a className="trial-banner-link" href={siteLinks.signup}>
            Попробовать бесплатно <ChevronRight size={18} aria-hidden="true" />
          </a>
        )}
        {desktopActive && <InteractiveFooter language={language} onNavigate={navigateTo} />}
      </div>
    </main>
  );
}
