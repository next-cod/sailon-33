"use client";

import { Globe2 } from "lucide-react";
import { ChatAction } from "@/components/ui/ChatAction";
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
  return (
    <section id="top" className="hero-intro">
      <div className="container-shell">
        <div className="hero-copy">
          <h1>AI-бот для продаж<br /> в мессенджерах<br /> и на сайте</h1>
          <p>В Сэйлоне вы создаёте бота для своего бизнеса. Он отвечает на вопросы по вашему прайсу и принимает заявки, пока вы заняты.</p>
          <div className="hero-channels" role="group" aria-label="Каналы подключения">
            {channels.map(([label, src]) => (
              <span key={label}>
                <span aria-hidden="true" data-channel={label}>{src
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
