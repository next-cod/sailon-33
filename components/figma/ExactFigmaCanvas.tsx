"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useSaleonChat } from "@/components/layout/SaleonChat";
import { ContactPopover } from "@/components/layout/ContactPopover";
import { sectionTop, designWidth, CanvasSlice, footerTop } from "./CanvasLayout";
import { siteLinks } from "@/config/links";
import { trackMarketingEvent } from "@/lib/analytics";
import { isSectionNavigationActive, navigateToSection } from "@/lib/section-navigation";

import { ProblemSection } from "@/components/sections/ProblemSection";
import { AutomationSection } from "@/components/sections/AutomationSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DesktopIntro, DesktopSetup, DesktopExamples, DesktopPricing } from "./ExactFigmaPage";
import { InteractiveFooter } from "./InteractiveFooter";
import { SetupLayer, ExamplesLayer, PricingLayer, HeroLayer } from "./FunctionalLayer";

const SavingsCalculatorPopup = dynamic(
  () => import("@/components/marketing/SavingsCalculatorPopup").then((module) => module.SavingsCalculatorPopup),
  { ssr: false },
);

function getCanvasScale() {
  // The root can include the reserved scrollbar gutter. The body shares
  // its available width with the header and the three pinned sections.
  return Math.min(document.body.clientWidth / designWidth, 1490 / 1280);
}

const anchors = [
  { id: "journey", y: sectionTop.journey - 42 },
  { id: "control", y: sectionTop.control - 42 },
  { id: "features", y: sectionTop.control - 42 },
  { id: "demo", y: sectionTop.demo - 42 },
  { id: "pricing", y: sectionTop.pricing - 42 },
  { id: "custom", y: sectionTop.custom - 42 },
  { id: "team", y: sectionTop.team - 42 },
  { id: "faq", y: sectionTop.faq - 42 },
];

const headerLinks = [
  { ru: "Как отвечает", en: "How it responds", href: "#how" },
  { ru: "Настройка", en: "Setup", href: "#control" },
  { ru: "Сценарии", en: "Scenarios", href: "#demo" },
  { ru: "Тарифы", en: "Pricing", href: "#pricing" },
  { ru: "Вопросы", en: "Questions", href: "#faq" },
];

const revealNodeIds = [
  "2007:3", "2070:23", "2070:22", "2007:4", "2143:46", "2143:49",
  "2007:62", "2007:85", "2007:103", "2007:118", "2007:135", "2007:156",
  "2007:171", "2007:244", "2007:222", "2016:992", "2016:994", "2016:1005",
  "2016:1016", "2016:1027", "2007:276",
];

export function ExactFigmaCanvas() {
  const { chatOpen } = useSaleonChat();
  const [scale, setScale] = useState(getCanvasScale);
  const language = "ru" as const;
  const [headerCompact, setHeaderCompact] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [marketingReady, setMarketingReady] = useState(false);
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

  useLayoutEffect(() => {
    // Direct links need the final canvas height to avoid scroll clamping.
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const id = window.location.hash.slice(1);
    if (id && !isSectionNavigationActive()) {
      document.getElementById(id.startsWith("faq-") ? "faq" : id)?.scrollIntoView({ block: "start", behavior: "instant" });
    }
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

  useEffect(() => {
    const root = canvasRef.current?.closest("main");
    if (!root || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("figma-reveal");
        observer.unobserve(entry.target);
      }),
      { rootMargin: "0px 0px 80px 0px" },
    );
    revealNodeIds.forEach((id, index) => {
      const node = root.querySelector<HTMLElement>(`[data-node-id="${id}"]`);
      if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
      node.style.setProperty("--reveal-delay", `${(index % 5) * 45}ms`);
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const renderAnchors = (from: number, to = Infinity) => anchors.filter(({ y }) => y >= from && y < to).map(({ id, y }) => (
    <span key={id} id={id} className="site-anchor absolute left-0" style={{ top: y }} />
  ));

  return (
    <main
      id="top"
      className="figma-page-shell desktop-landing"
      style={{ "--canvas-scale": scale } as CSSProperties}
    >
      <header className={`sticky-site-header${headerCompact ? " is-compact" : ""}`}>
        <div className="sticky-site-header__inner">
          <a href="#top" className="sticky-site-header__brand" aria-label={language === "ru" ? "Сэйлон — наверх" : "Saleon — back to top"} onClick={navigateToSection}>
            <Image src="/figma/logo-header.png" alt="" width={52} height={52} priority />
            <strong>{language === "ru" ? "Сэйлон" : "Saleon"}</strong>
          </a>
          <nav className="sticky-site-header__nav" aria-label={language === "ru" ? "Основная навигация" : "Main navigation"}>
            {headerLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={navigateToSection}>
                {language === "ru" ? item.ru : item.en}
              </a>
            ))}
          </nav>
          <div className="sticky-site-header__actions">
            <ContactPopover variant="desktop" open={contactsOpen} onOpenChange={setContactsOpen} />
          </div>
        </div>
      </header>
      {marketingReady && <SavingsCalculatorPopup deferPresentation={contactsOpen || chatOpen} onCreateBot={() => window.location.assign(siteLinks.signup)} />}
      <CanvasSlice name="intro" scale={scale}>
        <DesktopIntro language={language} />
        <HeroLayer />
        <a className="trial-banner-link" href={siteLinks.signup} onClick={() => trackMarketingEvent("hero_signup_click")}>
          Попробовать бесплатно <ChevronRight size={18} aria-hidden="true" />
        </a>
      </CanvasSlice>
      <ProblemSection />
      <HowItWorksSection />
      <CanvasSlice name="setup" scale={scale} canvasRef={canvasRef}>
        <DesktopSetup />
        <SetupLayer rootRef={canvasRef} />
        {renderAnchors(0, sectionTop.demo - 108)}
      </CanvasSlice>
      <AutomationSection />
      <CanvasSlice name="examples" scale={scale}>
        <DesktopExamples language={language} />
        <ExamplesLayer />
        {renderAnchors(sectionTop.demo - 108, sectionTop.pricing - 55)}
      </CanvasSlice>
      <CanvasSlice name="pricing" scale={scale}>
        <DesktopPricing />
        <PricingLayer />
        {renderAnchors(sectionTop.pricing - 55)}
        <div className="absolute inset-x-0" style={{ top: footerTop, bottom: 0 }}>
          <InteractiveFooter language={language} onNavigate={navigateToSection} />
        </div>
      </CanvasSlice>
    </main>
  );
}
