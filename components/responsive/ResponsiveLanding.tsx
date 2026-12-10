"use client";

import dynamic from "next/dynamic";
import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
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

type ChatMessage = { author: "bot" | "visitor"; text: string };

export function ResponsiveLanding() {
  const [compactMode, setCompactMode] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1359px)");
    const mobileQuery = window.matchMedia("(width < 768px)");
    const update = () => {
      setCompactMode(query.matches);
      setMobile(mobileQuery.matches);
      if (!query.matches) setChatOpen(false);
    };
    update();
    query.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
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
        <TeamSection />
        <TrustSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <ResponsiveChat open={chatOpen} setOpen={setChatOpen} mobile={mobile} />
      <SavingsCalculatorPopup deferPresentation={mobile && chatOpen} onCreateBot={() => window.location.assign(siteLinks.signup)} />
    </div>
  );
}

function ResponsiveChat({ open, setOpen, mobile }: { open: boolean; setOpen: (open: boolean) => void; mobile: boolean }) {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { author: "bot", text: "Привет! Я Сэйлон. Расскажу, как AI-бот может работать с обращениями вашего бизнеса." },
  ]);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) triggerRef.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const panel = panelRef.current;
    const closeButton = closeRef.current;
    const sendButton = sendRef.current;
    const viewport = mobile ? window.visualViewport : null;
    const updateViewport = () => {
      if (!panel || !viewport) return;
      panel.style.setProperty("--chat-viewport-top", `${viewport.offsetTop}px`);
      panel.style.setProperty("--chat-viewport-bottom", `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mobile) {
          event.preventDefault();
          event.stopPropagation();
        }
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !mobile || !panel || !closeButton || !sendButton) return;
      const active = document.activeElement;
      if (!panel.contains(active) || active === (event.shiftKey ? closeButton : sendButton)) {
        event.preventDefault();
        (event.shiftKey ? sendButton : closeButton).focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown, mobile);
    if (mobile) {
      restoreFocus.current = true;
      closeButton?.focus({ preventScroll: true });
      updateViewport();
      viewport?.addEventListener("resize", updateViewport);
      viewport?.addEventListener("scroll", updateViewport);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, mobile);
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
    };
  }, [mobile, open, setOpen]);

  useEffect(() => {
    const messageList = messagesRef.current;
    if (mobile && open && messageList) messageList.scrollTop = messageList.scrollHeight;
  }, [messages, mobile, open]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    setMessages((items) => [...items, { author: "visitor", text }]);
    setValue("");
    window.setTimeout(() => setMessages((items) => [...items, {
      author: "bot",
      text: "Я отвечаю по знаниям и правилам компании, уточняю задачу и подключаю сотрудника в нужный момент.",
    }]), 420);
  };

  return (
    <>
      {!open && (
        <div className="responsive-action-dock">
          <MobileCta />
          <button ref={triggerRef} type="button" className="responsive-chat-trigger is-visible" aria-label="Поразговаривать с ботом" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            <MessageCircle className="responsive-chat-trigger__glyph" size={22} aria-hidden="true" />
            <Image className="responsive-chat-trigger__logo" src="/figma/logo-header.png" alt="" width={52} height={52} />
          </button>
        </div>
      )}
      {open && (
        <><div className="responsive-chat-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
        <aside ref={panelRef} className="responsive-chat-panel" role="dialog" aria-modal="true" aria-labelledby="responsive-chat-title">
          <header>
            <div><Image src="/figma/logo-header.png" alt="" width={34} height={34} /><span><strong id="responsive-chat-title">Сэйлон</strong><small>AI-продавец онлайн</small></span></div>
            <button ref={closeRef} type="button" aria-label="Закрыть чат" onClick={() => setOpen(false)}><X size={20} /></button>
          </header>
          <div ref={messagesRef} className="responsive-chat-messages" aria-live="polite">
            {messages.map((message, index) => <p key={`${message.author}-${index}`} className={message.author}>{message.text}</p>)}
          </div>
          <form onSubmit={submit}>
            <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Напишите вопрос" aria-label="Сообщение для Сэйлона" />
            <button ref={sendRef} type="submit" aria-label="Отправить сообщение"><ArrowUp size={19} /></button>
          </form>
        </aside></>
      )}
    </>
  );
}
