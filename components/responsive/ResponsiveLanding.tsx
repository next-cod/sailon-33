"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Header, type HeaderPanel } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { AutomationSection } from "@/components/sections/AutomationSection";
import { SetupSection } from "@/components/sections/SetupSection";
import { CustomSection } from "@/components/sections/CustomSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteLinks } from "@/config/links";
import { TrialBanner } from "@/components/sections/TrialBanner";

const SavingsCalculatorPopup = dynamic(
  () => import("@/components/marketing/SavingsCalculatorPopup").then((module) => module.SavingsCalculatorPopup),
  { ssr: false },
);

export function ResponsiveLanding() {
  const content = useRef<HTMLElement>(null);
  const [calculatorPlan, setCalculatorPlan] = useState<number | null>(null);
  const [panel, setPanel] = useState<HeaderPanel>(null);

  useEffect(() => {
    const root = content.current;
    if (!root || !window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Animate only on first entry. The server HTML, deep links and fast menu
    // travel stay fully readable, even without JS or observer support.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (reduced.matches || document.documentElement.hasAttribute("data-section-travel")) continue;
        const delay = Math.min(110, Number(element.dataset.delay ?? 0) * 1000);
        element.animate(
          [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 360, delay, easing: "cubic-bezier(.2,.72,.26,1)", fill: "backwards" },
        );
      }
    }, { rootMargin: "0px 0px -24px" });
    root.querySelectorAll(
      ".reveal-lite, .guide-heading, #demo, #setup .container-shell > div, .launch-path li, .handoff__flow, .plan-heading, .pricing-plan, .pricing-notes",
    ).forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="responsive-landing" data-panel={panel}>
      <Header panel={panel} setPanel={setPanel} />
      <main ref={content}>
        <HeroSection />
        <TrialBanner />
        <HowItWorksSection />
        <SetupSection />
        <AutomationSection />
        <PricingSection onChoose={setCalculatorPlan} />
        <CustomSection />
        <TeamSection />
        <FaqSection onCalculate={() => setCalculatorPlan(0)} />
        <FinalCtaSection />
      </main>
      <Footer />
      {calculatorPlan !== null && (
        <SavingsCalculatorPopup
          initialPlan={calculatorPlan}
          onDismiss={() => setCalculatorPlan(null)}
          onCreateBot={() => window.location.assign(siteLinks.signup)}
        />
      )}
    </div>
  );
}
