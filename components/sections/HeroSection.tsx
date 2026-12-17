"use client";

import { ArrowRight, Globe2 } from "lucide-react";
import { SaleonChatIcon } from "@/components/ui/SaleonChatIcon";
import { useEffect, useRef } from "react";
import { HeroConsole } from "@/components/product/HeroConsole";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { useSaleonChat } from "@/components/layout/SaleonChat";
import { siteLinks } from "@/config/links";
import Image from "next/image";

const channels = [
  ["VK", "/figma-exact/channel-vk.png"],
  ["Telegram", "/figma-exact/channel-telegram.png"],
  ["WhatsApp", "/figma-exact/channel-whatsapp.png"],
  ["Сайт", null],
] as const;

export function HeroSection() {
  const { openChat } = useSaleonChat();
  const actions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trial = actions.current?.querySelector("a");
    if (!trial || !("IntersectionObserver" in window)) return;
    // On short screens, only pin the duplicate action once it leaves the usable area.
    const observer = new IntersectionObserver(([entry]) => {
      trial.classList.toggle("trial-in-view", entry.intersectionRatio >= .95);
    }, { rootMargin: "-78px 0px 0px", threshold: .95 });
    observer.observe(trial);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-20 max-md:bg-[#fafaf7] max-md:py-10 lg:min-h-[840px] lg:pb-36 lg:pt-28">
      <div className="pointer-events-none absolute right-[7%] top-20 size-72 rounded-full bg-[var(--signal)]/20 blur-[68px] max-md:hidden" />
      <div className="container-shell relative grid items-center gap-14 max-md:gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h1 className="display max-w-[780px]">
            <span className="block">AI-бот для продаж, </span>
            <span>от первого сообщения до </span>
            <span className="text-[var(--leaf)]">заявки</span>
          </h1>
          <p className="mt-8 max-w-[570px] text-xl leading-[1.45] text-[var(--muted)] max-md:mt-5">Отвечает клиентам 24/7 по базе вашего бизнеса, помогает разобраться и переводит к следующему шагу</p>
          <div ref={actions} className="hero-actions mt-10 flex flex-wrap items-center gap-4 max-md:mt-6 max-md:gap-2.5">
            <TrackedLink href={siteLinks.signup} event="hero_signup_click" arrow>Попробовать бесплатно</TrackedLink>
            <button type="button" onClick={openChat} aria-haspopup="dialog">
              <SaleonChatIcon />
              Поговорить с ботом
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="responsive-channel-grid" aria-label="Каналы подключения">
            {channels.map(([label, src]) => (
              <span key={label} title={label}>
                {src
                  ? <Image src={src} alt={label} width={42} height={42} sizes="42px" quality={90} loading="eager" />
                  : <Globe2 aria-label={label} role="img" />}
              </span>
            ))}
          </div>
          <HeroConsole />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[url('/figma/hero-transition.svg')] bg-cover bg-bottom bg-no-repeat max-md:hidden" aria-hidden="true" />
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-bold text-[var(--leaf)] lg:flex"><ArrowRight size={16}/>Нешаблонные ответы на основе вашего бизнеса</div>
    </section>
  );
}
