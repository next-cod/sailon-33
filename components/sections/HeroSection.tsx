"use client";

import { CornerDownRight, Globe2 } from "lucide-react";
import { ChatAction } from "@/components/ui/ChatAction";
import { SignalLines } from "@/components/ui/SignalLines";
import { useEffect, useRef } from "react";
import { HeroConsole } from "@/components/product/HeroConsole";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";
import Image from "next/image";

const channels = [
  ["VK", "/figma-exact/channel-vk.png"],
  ["Telegram", "/figma-exact/channel-telegram.png"],
  ["WhatsApp", "/figma-exact/channel-whatsapp.png"],
  ["Сайт", null],
] as const;

export function HeroSection() {
  const heroCopy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroCopy.current;
    const dock = document.querySelector<HTMLElement>(".responsive-action-dock");
    if (!hero || !dock || !("IntersectionObserver" in window)) return;
    // The full intro stays in view even when its buttons start below the fold.
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      dock.dataset.trial = !entry.isIntersecting && entry.boundingClientRect.bottom <= 78 ? "show" : "hero";
    }, { rootMargin: "-78px 0px 0px" });
    observer.observe(hero);
    return () => {
      observer.disconnect();
      delete dock.dataset.trial;
    };
  }, []);

  return (
    <section id="top" className="hero-intro relative overflow-hidden max-md:bg-[#fafaf7]">
      <div className="hero-glow pointer-events-none absolute right-[7%] top-20 size-72 rounded-full bg-[var(--signal)]/20 blur-[68px]" />
      <div className="container-shell relative grid items-center">
        <div ref={heroCopy} className="hero-copy">
          <h1 className="display max-w-[780px]">
            <span className="block">AI-бот для продаж, </span>
            <span className="hero-title-tail">
              от первого сообщения <span className="whitespace-nowrap">до <span className="text-[var(--leaf)]">заявки</span></span>
            </span>
          </h1>
          <p className="mt-8 max-w-[570px] text-xl leading-[1.45] text-[var(--muted)] max-md:mt-5">Отвечает клиентам 24/7 по базе вашего бизнеса, помогает разобраться и переводит к следующему шагу</p>
          <div className="responsive-channel-grid" role="group" aria-label="Каналы подключения">
            {channels.map(([label, src]) => (
              <span key={label} title={label}>
                {src
                  ? <Image src={src} alt={label} width={42} height={42} sizes="42px" quality={90} loading="eager" />
                  : <Globe2 aria-label={label} role="img" />}
              </span>
            ))}
          </div>
          <div className="hero-actions mt-10 flex flex-wrap items-center gap-4 max-md:mt-6 max-md:gap-2.5">
            <TrackedLink href={siteLinks.signup} event="hero_signup_click" arrow>Попробовать бесплатно</TrackedLink>
            <ChatAction />
          </div>
        </div>
        <div className="hero-preview relative">
          <SignalLines />
          <HeroConsole />
          <div className="hero-caption hidden lg:flex">
            <CornerDownRight aria-hidden="true" size={20} />
            Нешаблонные ответы на основе вашего бизнеса
          </div>
        </div>
      </div>
    </section>
  );
}
