"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSaleonChat } from "@/components/layout/SaleonChat";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { CharacterSection } from "@/components/sections/CharacterSection";
import { ControlSection } from "@/components/sections/ControlSection";
import { AutomationSection } from "@/components/sections/AutomationSection";
import { DemoSection } from "@/components/sections/DemoSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ChannelsSection } from "@/components/sections/ChannelsSection";
import { SetupSection } from "@/components/sections/SetupSection";
import { CustomSection } from "@/components/sections/CustomSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteLinks } from "@/config/links";

const SavingsCalculatorPopup = dynamic(
  () => import("@/components/marketing/SavingsCalculatorPopup").then((module) => module.SavingsCalculatorPopup),
  { ssr: false },
);

export function ResponsiveLanding() {
  const [compactMode, setCompactMode] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const { chatOpen } = useSaleonChat();

  useEffect(() => {
    const query = window.matchMedia("(width < 1360px)");
    const update = () => {
      setCompactMode(query.matches);
      if (!query.matches) setProfileOpen(false);
    };
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  if (!compactMode) return null;

  return (
    <div className="responsive-landing">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <JourneySection />
        <CharacterSection />
        <ControlSection />
        <AutomationSection />
        <DemoSection />
        <BenefitsSection />
        <ChannelsSection />
        <SetupSection />
        <CustomSection />
        <TeamSection onProfileToggle={setProfileOpen} />
        <TrustSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <SavingsCalculatorPopup deferPresentation={profileOpen || chatOpen} onCreateBot={() => window.location.assign(siteLinks.signup)} />
    </div>
  );
}
