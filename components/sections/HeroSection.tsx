"use client";

import { Globe2 } from "lucide-react";
import { ChatAction } from "@/components/ui/ChatAction";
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
    // Let in-page actions take priority over the floating signup on phones.
    const visibleActions = new Set<Element>();
    const footerDetails = document.querySelector(".responsive-footer-bottom");
    let atContacts = false;
    let pastHero = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 78;
        else if (entry.target === footerDetails) atContacts = entry.isIntersecting;
        else if (entry.intersectionRatio >= 0.6) visibleActions.add(entry.target);
        else visibleActions.delete(entry.target);
      }
      dock.dataset.trial = !pastHero ? "hero" : atContacts ? "contacts" : visibleActions.size ? "inline" : "show";
    }, { rootMargin: "-78px 0px 0px", threshold: [0, 0.6] });
    observer.observe(hero);
    if (footerDetails) observer.observe(footerDetails);
    document.querySelectorAll(
      ".trial-band, .plan-trial, .choose-plan, .final-cta-shell a",
    ).forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      delete dock.dataset.trial;
    };
  }, []);

  return (
    <section id="top" className="hero-intro">
      <div className="container-shell">
        <div ref={heroCopy} className="hero-copy">
          <h1>AI-бот для продаж<br /> в мессенджерах<br /> и на сайте</h1>
          <p>В Сэйлоне вы создаёте бота для своего бизнеса. Он отвечает на вопросы по вашему прайсу и принимает заявки, пока вы заняты.</p>
          <div className="hero-channels" role="group" aria-label="Каналы подключения">
            {channels.map(([label, src]) => (
              <span key={label}>
                <span aria-hidden="true">{src
                  ? <Image src={src} alt="" width={24} height={24} quality={90} loading="eager" />
                  : <Globe2 size={21} />}</span>
                {label}
              </span>
            ))}
          </div>
          <div className="hero-actions">
            <TrackedLink href={siteLinks.signup} event="hero_signup_click" arrow>Попробовать бесплатно</TrackedLink>
            <ChatAction />
          </div>
        </div>
        <HeroConsole />
      </div>
    </section>
  );
}
