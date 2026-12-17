"use client";

import { useEffect, useRef, useState } from "react";

const messages = [
  "Хочу попробовать, но немного переживаю — вдруг бот будет отвечать клиентам как-то не так",
  "Понимаю ваше переживание. Я общаюсь по вашей базе и подстраиваюсь под стиль вашего бизнеса",
  "А если вопрос будет какой-то нестандартный?",
  "Разберусь в смысле и контексте, чтобы ответ был уместным и понятным. Если нужно, передам менеджеру",
];

// Each pair is typing time and reading time. Hold the full exchange, then fade it out.
const timings = [1050, 650, 1250, 850, 950, 650, 1300, 5600, 380];

export function HeroConversation({ desktop = false }: { desktop?: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let step = 0;
    let timer: number | undefined;

    function advance() {
      step = (step + 1) % timings.length;
      setPhase(step);
      timer = window.setTimeout(advance, timings[step]);
    }

    function sync() {
      window.clearTimeout(timer);
      if (motion.matches || document.hidden || !visible) return;
      timer = window.setTimeout(advance, timings[step]);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  const reset = phase === timings.length - 1;
  const typing = !reset && phase % 2 === 0;
  const count = reset ? 0 : Math.ceil(phase / 2);

  return (
    <div ref={container} className={`hero-conversation ${desktop ? "chat-live-stack" : "hero-messages text-sm leading-snug"}`}>
      {messages.map((text, index) => {
        const bot = index % 2 === 1;
        const time = index < 2 ? "12:42" : "12:45";
        const bubble = desktop
          ? `chat-live-message ${bot ? "bot" : "client"} ${["", "", "compact", "wide"][index]}`
          : `rounded-2xl ${bot ? "ml-auto rounded-br-md bg-[#e1ffd8]" : "mr-auto rounded-bl-md bg-[#eef0eb]"}`;
        return (
          <div key={text} className={bubble} style={{ gridRow: index + 1 }} data-pending={index >= count || undefined}>
            <p>{text}</p>
            {desktop ? <small>{time}</small> : <span className="mt-1 block text-right text-[10px] text-[var(--muted)]">{time}</span>}
          </div>
        );
      })}
      {typing && (
        <span aria-hidden="true" className={`chat-live-typing ${count % 2 ? "bot" : "client"}`} style={{ gridRow: count + 1 }}>
          <i /><i /><i />
        </span>
      )}
    </div>
  );
}
