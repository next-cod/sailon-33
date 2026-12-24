"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqItems, faqTitle } from "@/content/site-content";

type QuestionId = (typeof faqItems)[number]["id"];

// Before hydration, questions and answers form an expanded, readable list.
const subscribe = () => () => {};
const browser = () => true;
const server = () => false;

export function FaqSection({ desktop = false, onCalculate }: { desktop?: boolean; onCalculate?: () => void }) {
  const interactive = useSyncExternalStore(subscribe, browser, server);
  const [openIds, setOpenIds] = useState<QuestionId[]>([]);

  useEffect(() => {
    // The desktop canvas mounts after hydration, too late for native fragment scrolling.
    const followQuestion = () => {
      const match = faqItems.find(({ id }) => window.location.hash === `#${id}`);
      if (!match) return;
      const item = document.getElementById(match.id);
      if (!item?.getClientRects().length) return;
      setOpenIds([match.id]);
      item.scrollIntoView({ block: "center", behavior: "instant" });
    };
    const frame = requestAnimationFrame(followQuestion);
    window.addEventListener("hashchange", followQuestion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followQuestion);
    };
  }, []);

  function toggle(id: QuestionId) {
    const next = openIds.includes(id)
      ? openIds.filter((openId) => openId !== id)
      : desktop ? [id] : [...openIds, id];
    setOpenIds(next);
    window.history.replaceState(window.history.state, "", `#${next.at(-1) ?? "faq"}`);
  }

  const questions = faqItems.map(({ id, question, answer }, index) => {
    const open = openIds.includes(id);
    const item = (
      <div key={id} id={id} className={desktop ? `faq-live-item${open ? " open" : ""}` : undefined}>
        <h3>
          <button
            type="button"
            className={desktop ? undefined : "faq-question"}
            disabled={!interactive}
            aria-expanded={!interactive || open}
            aria-controls={`${id}-answer`}
            onClick={() => toggle(id)}
          >
            <span>{question}</span>
            {interactive && <span className="faq-plus" aria-hidden="true" />}
          </button>
        </h3>
        <div id={`${id}-answer`} className={desktop ? "faq-answer" : "faq-panel faq-answer"} aria-hidden={interactive ? !open : undefined}>
          <div>
            <p className={desktop ? undefined : "muted max-w-2xl pr-6 pb-5 text-base leading-snug md:pr-8 md:pb-6 md:text-lg"}>
              {answer}
              {id === "faq-volume" && onCalculate && open && (
                <button type="button" className="faq-calculator block" aria-haspopup="dialog" onClick={onCalculate}>
                  Подобрать тариф
                </button>
              )}
            </p>
          </div>
        </div>
      </div>
    );
    return desktop ? item : <Reveal key={id} delay={index * .025}>{item}</Reveal>;
  });

  if (desktop) {
    return (
      <section className="faq-live" aria-labelledby="faq-title">
        <h2 id="faq-title" className="sr-only">{faqTitle}</h2>
        {questions}
      </section>
    );
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-space bg-white">
      <div className="container-shell grid gap-12 lg:grid-cols-[.62fr_1.38fr]">
        <Reveal>
          <h2 id="faq-title" className="section-title max-w-[370px]">{faqTitle}</h2>
          <div className="faq-marks hidden lg:block" aria-hidden="true">
            <span>?</span><span>?</span><span>?</span>
          </div>
        </Reveal>
        <div className="faq-list">
          {questions}
        </div>
      </div>
    </section>
  );
}
