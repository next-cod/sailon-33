"use client";

import { CheckCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const messages = [
  "Здравствуйте! Сколько стоит химчистка дивана?",
  "Чистка двухместного дивана стоит 2 500 ₽, трёхместного – 3 200 ₽. Какой у вас диван?",
  "Двухместный. Можно в субботу утром?",
  "Передам мастеру заявку на субботу до 12:00. Он напишет сюда и уточнит время.",
];

// Alternate typing and reading time. The last bubble takes 320 ms to settle.
const phases = [950, 640, 1300, 780, 850, 620, 1300, 320 + 7000, 260];

export function HeroConversation({ desktop = false }: { desktop?: boolean }) {
  const thread = useRef<HTMLOListElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const list = thread.current;
    if (!list || desktop) return;
    const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    let timer: number | undefined;
    let current = 0;
    let remaining = phases[0];
    let deadline = 0;

    // At most one timer, including during the seven-second hold. Preserve the
    // remaining time if the visitor scrolls away or switches tabs.
    function sync() {
      const playing = visible && motion.matches && !document.hidden;
      if (!playing && timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
        remaining = Math.max(0, deadline - performance.now());
      }
      if (!playing || timer !== undefined) return;
      deadline = performance.now() + remaining;
      timer = window.setTimeout(() => {
        timer = undefined;
        current = (current + 1) % phases.length;
        remaining = phases[current];
        setPhase(current);
        sync();
      }, remaining);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      list.toggleAttribute("data-in-view", visible);
      sync();
    });
    observer.observe(list);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [desktop]);

  return (
    <ol ref={thread} className={desktop ? "chat-live-stack" : "sample-thread"} aria-label="Пример диалога">
      {messages.map((text, index) => {
        const bot = index % 2 === 1;
        const side = bot ? "from-saleon" : "from-client";
        const content = (
          <>
            <span className="sr-only">{bot ? "AI-бот" : "Клиент"}</span>
            {text}
            <small>{index < 2 ? "12:42" : "12:45"}{bot && <CheckCheck size={14} aria-hidden="true" />}</small>
          </>
        );
        if (desktop) return <li key={text} className={side}>{content}</li>;
        const sent = phase > index * 2 && phase < phases.length - 1;
        return (
          <li key={text} data-sent={sent}>
            <span className={`sample-message ${side}`}>{content}</span>
            {phase === index * 2 && (
              <span aria-hidden="true" className={`sample-typing ${side}`}><i /><i /><i /></span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
