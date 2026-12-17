"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSaleonChat } from "@/components/layout/SaleonChat";
import { Header, type HeaderPanel } from "@/components/layout/Header";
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
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteLinks } from "@/config/links";
import { useLandingPosition } from "@/lib/use-landing-position";

const SavingsCalculatorPopup = dynamic(
  () => import("@/components/marketing/SavingsCalculatorPopup").then((module) => module.SavingsCalculatorPopup),
  { ssr: false },
);

export function ResponsiveLanding() {
  const [Desktop, setDesktop] = useState<typeof import("../figma/ExactFigmaCanvas").ExactFigmaCanvas | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [panel, setPanel] = useState<HeaderPanel>(null);
  const { chatOpen } = useSaleonChat();
  useLandingPosition(Desktop !== null);

  useEffect(() => {
    // Keep the full server-rendered page available until the wide layout is ready.
    const query = window.matchMedia("(min-width: 1360px)");
    let mounted = true;
    const update = () => {
      if (!query.matches) {
        setDesktop(null);
        return;
      }
      void import("../figma/ExactFigmaCanvas").then(({ ExactFigmaCanvas }) => {
        if (!mounted || !query.matches) return;
        setProfileOpen(false);
        setPanel(null);
        setDesktop(() => ExactFigmaCanvas);
      }).catch(() => {
        // A failed chunk download leaves the working responsive version in place.
      });
    };
    update();
    query.addEventListener("change", update);
    return () => {
      mounted = false;
      query.removeEventListener("change", update);
    };
  }, []);

  if (Desktop) return <Desktop />;

  return (
    <div className="responsive-landing" data-panel={panel}>
      <Header panel={panel} setPanel={setPanel} />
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
        <SetupSection />
        <ChannelsSection />
        <PricingSection />
        <CustomSection />
        <TeamSection onProfileToggle={setProfileOpen} />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <SavingsCalculatorPopup deferPresentation={panel !== null || profileOpen || chatOpen} onCreateBot={() => window.location.assign(siteLinks.signup)} />
    </div>
  );
}
