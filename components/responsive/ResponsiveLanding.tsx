"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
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
  const [calculatorPlan, setCalculatorPlan] = useState<number | null>(null);
  const [panel, setPanel] = useState<HeaderPanel>(null);

  return (
    <div className="responsive-landing" data-panel={panel}>
      <Header panel={panel} setPanel={setPanel} />
      <main>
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
