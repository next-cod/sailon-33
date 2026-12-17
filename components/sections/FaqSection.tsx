"use client";

import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqItems } from "@/content/site-content";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const answerId = useId();

  return (
    <div className="border-b border-[var(--line)] max-md:border-[#ccdacc]">
      <h3>
        <button
          type="button"
          className="faq-question"
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen(!open)}
        >
          <span>{question}</span>
          <span className="faq-toggle" aria-hidden="true" />
        </button>
      </h3>
      <div id={answerId} className="faq-panel" aria-hidden={!open}>
        <div className="min-h-0 overflow-hidden">
          <p className="muted max-w-2xl pr-6 pb-5 text-base leading-snug md:pr-8 md:pb-6 md:text-lg">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="section-space bg-white">
      <div className="container-shell grid gap-12 lg:grid-cols-[.62fr_1.38fr]">
        <Reveal><h2 className="section-title max-w-[370px]">Что обычно важно уточнить до теста</h2></Reveal>
        <div className="border-t border-[var(--line)] max-md:border-[#ccdacc]">
          {faqItems.map(([question, answer], index) => (
            <Reveal key={question} delay={index * .025}>
              <FaqItem question={question} answer={answer} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
