"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import { formatAmount, formatPlanPrice, plans } from "@/content/plans";
import { siteLinks } from "@/config/links";

const CALCULATOR_AFTER_MS = 60 * 1000;
const START_AFTER_MS = 5 * 60 * 1000;
const CALCULATOR_SESSION_KEY = "saleon-marketing-calculator-shown-v3";
const TRIAL_SESSION_KEY = "saleon-marketing-trial-shown-v2";
const START_SESSION_KEY = "saleon-marketing-start-shown-v2";
const MAX_ANSWERS = Math.max(...plans.map((plan) => plan.volume));
const MAX_CHANNELS = Math.max(...plans.map((plan) => plan.channels));
const DISMISS_MS = 200;

type PopupKind = "calculator" | "trial" | "start";

// Browsers can deny access to sessionStorage in private or restricted contexts.
const shownOnPage = new Set<string>();

function wasShown(key: string) {
  if (shownOnPage.has(key)) return true;
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function markShown(key: string) {
  shownOnPage.add(key);
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // The in-memory flag still prevents repeats on this page.
  }
}

function rangeStyle(value: number, min: number, max: number): CSSProperties {
  return { "--slider-progress": `${((value - min) / (max - min)) * 100}%` } as CSSProperties;
}

type SavingsCalculatorPopupProps = { initialPlan?: number; onCreateBot: () => void; deferPresentation?: boolean; onDismiss?: () => void };

export function SavingsCalculatorPopup({ initialPlan = 0, onCreateBot, deferPresentation = false, onDismiss }: SavingsCalculatorPopupProps) {
  const manual = Boolean(onDismiss);
  const [queue, setQueue] = useState<PopupKind[]>(manual ? ["calculator"] : []);
  const [closing, setClosing] = useState(false);
  const displayedPopup = deferPresentation ? null : queue[0];
  const dialogRef = useRef<HTMLDivElement>(null);

  const showPopup = useCallback((kind: PopupKind) => {
    setQueue((current) => current.includes(kind) ? current : [...current, kind]);
  }, []);

  const close = useCallback(() => {
    if (onDismiss) onDismiss();
    else setClosing(true);
  }, [onDismiss]);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => {
      setQueue((current) => current.slice(1));
      setClosing(false);
    }, DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
    if (manual) return;
    const params = new URLSearchParams(window.location.search);
    const preview = process.env.NODE_ENV === "development"
      ? params.get("popup") || (params.get("calculator") === "1" ? "calculator" : null)
      : null;

    if (preview === "calculator" || preview === "trial" || preview === "start") {
      const previewTimer = window.setTimeout(() => showPopup(preview), 0);
      return () => window.clearTimeout(previewTimer);
    }

    const cleanups: Array<() => void> = [];
    const scheduleVisibleTimer = (kind: PopupKind, delay: number, sessionKey: string) => {
      if (wasShown(sessionKey)) return;
      let remaining = delay;
      let startedAt = 0;
      let timer: number | undefined;

      const show = () => {
        timer = undefined;
        document.removeEventListener("visibilitychange", handleVisibility);
        markShown(sessionKey);
        showPopup(kind);
      };
      const start = () => {
        if (document.hidden || timer !== undefined) return;
        startedAt = performance.now();
        timer = window.setTimeout(show, remaining);
      };
      const pause = () => {
        if (timer === undefined) return;
        window.clearTimeout(timer);
        remaining = Math.max(0, remaining - (performance.now() - startedAt));
        timer = undefined;
      };
      const handleVisibility = () => {
        if (document.hidden) pause();
        else if (remaining <= 0) show();
        else start();
      };

      start();
      document.addEventListener("visibilitychange", handleVisibility);
      cleanups.push(() => {
        if (timer !== undefined) window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", handleVisibility);
      });
    };

    scheduleVisibleTimer("calculator", CALCULATOR_AFTER_MS, CALCULATOR_SESSION_KEY);
    scheduleVisibleTimer("start", START_AFTER_MS, START_SESSION_KEY);
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [manual, showPopup]);

  useEffect(() => {
    if (manual) return;
    const params = new URLSearchParams(window.location.search);
    if (process.env.NODE_ENV === "development" && (params.has("popup") || params.get("calculator") === "1")) return;
    if (wasShown(TRIAL_SESSION_KEY)) return;

    // Let visitors scroll past pricing on their way to the FAQ or footer.
    let trialTimer: number | undefined;
    const observer = new IntersectionObserver((entries) => {
      window.clearTimeout(trialTimer);
      const current = entries.at(-1);
      if (!current?.isIntersecting || current.intersectionRatio < 0.15) return;
      trialTimer = window.setTimeout(() => {
        markShown(TRIAL_SESSION_KEY);
        showPopup("trial");
        observer.disconnect();
      }, 750);
    }, { threshold: 0.15, rootMargin: "0px 0px -18% 0px" });

    // On a slow connection the desktop canvas may arrive after the popup bundle.
    const canvas = document.querySelector(".figma-page-canvas");
    const watch = new MutationObserver(observeSection);
    function observeSection() {
      const heading = document.querySelector('[data-node-id="2007:244"], .responsive-landing #pricing .container-shell > :first-child');
      if (!heading) return;
      watch.disconnect();
      observer.observe(heading);
    }
    if (canvas) watch.observe(canvas, { childList: true });
    observeSection();
    return () => {
      window.clearTimeout(trialTimer);
      watch.disconnect();
      observer.disconnect();
    };
  }, [manual, showPopup]);

  useEffect(() => {
    if (!displayedPopup) return;
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    dialogRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, input, a[href]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // A popup can appear while the visitor is reading any part of the page.
      // Returning focus must never pull that person to the element that had focus
      // before the popup appeared (for example, a header navigation item).
      previousFocus?.focus({ preventScroll: true });
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(scrollX, scrollY);
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, [displayedPopup, close]);

  if (!displayedPopup) return null;
  const isCalculator = displayedPopup === "calculator";
  const isTrial = displayedPopup === "trial";
  const createBot = () => {
    setQueue([]);
    onCreateBot();
  };

  return createPortal(
    <div
      key={displayedPopup}
      className="savings-popup-backdrop"
      data-closing={closing}
      style={{ "--dismiss-time": `${DISMISS_MS}ms` } as CSSProperties}
      onMouseDown={(event) => {
        if (event.target !== event.currentTarget) return;
        // Keep the browser from blurring the trigger after focus is restored.
        event.preventDefault();
        close();
      }}
    >
      <div
        className={`savings-popup${isCalculator ? "" : " savings-popup--promo"}`}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="marketing-popup-title"
      >
        <button className="savings-popup__close" type="button" aria-label="Закрыть окно" onClick={close}>
          <X size={21} aria-hidden="true" />
        </button>
        {isCalculator && <h2 id="marketing-popup-title">Подберите тариф</h2>}
        <div className="savings-popup__body">
          {isCalculator ? <Calculator initialPlan={initialPlan} onCreateBot={createBot} /> : (
            <div className="marketing-promo">
              <span className="marketing-promo__badge"><Sparkles size={18} aria-hidden="true" />14 дней бесплатно</span>
              <h2 id="marketing-popup-title">
                {isTrial ? "Проверьте Сэйлон на реальных диалогах" : "Настройте своего AI-бота"}
              </h2>
              <p>{isTrial
                ? "Подключите один канал и посмотрите, как бот отвечает вашим клиентам."
                : "Добавьте знания о компании, задайте стиль общения и выберите первый сценарий."}</p>
              <span className="marketing-promo__fact">
                <Check size={17} aria-hidden="true" />
                {isTrial ? "10 000 кредитов на тест" : "Настройка без кода"}
              </span>
              <button className="savings-popup__cta" type="button" onClick={createBot}>
                {isTrial ? "Начать бесплатный тест" : "Создать AI-бота"}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Calculator({ initialPlan, onCreateBot }: { initialPlan: number; onCreateBot: () => void }) {
  const selected = plans[initialPlan] ?? plans[0];
  const [answers, setAnswers] = useState(selected.volume);
  const [channels, setChannels] = useState(selected.channels);
  const plan = plans.find((item) => item.volume >= answers && item.channels >= channels);

  return (
    <>
      <div className="savings-popup__layout">
        <div className="savings-popup__controls">
          <Slider label="Ответов бота в месяц" value={answers} onChange={setAnswers} limit={MAX_ANSWERS} step={100} />
          <Slider label="Каналов" value={channels} onChange={setChannels} limit={MAX_CHANNELS} step={1} />
        </div>
        <div className="savings-popup__result" aria-live="polite" aria-atomic="true">
          {plan ? (
            <>
              <div className="savings-popup__total">
                <span>Тариф «{plan.name}»</span>
                <strong>{formatPlanPrice(plan.price)} <small>в месяц</small></strong>
              </div>
              <div className="savings-popup__row"><span>Ответов бота</span><strong>{formatAmount(plan.volume)}</strong></div>
              <div className="savings-popup__row"><span>Каналов</span><strong>{plan.channels > 1 ? "до " : ""}{plan.channels}</strong></div>
            </>
          ) : (
            <>
              <strong className="savings-popup__custom">Индивидуальные условия</strong>
              <p>Для такого объёма нет готового тарифа. Свяжитесь с нами, чтобы обсудить условия и стоимость.</p>
            </>
          )}
        </div>
      </div>
      {plan ? (
        <button className="savings-popup__cta" type="button" onClick={onCreateBot}>
          Попробовать бесплатно <ArrowRight size={18} aria-hidden="true" />
        </button>
      ) : (
        <a className="savings-popup__cta" href={siteLinks.contact}>Обсудить тариф <ArrowRight size={18} aria-hidden="true" /></a>
      )}
    </>
  );
}

type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  limit: number;
  step: number;
};

function Slider({ label, value, onChange, limit, step }: SliderProps) {
  // The final position covers all requests beyond the published plans.
  const min = step;
  const max = limit + step;
  const text = value > limit ? `Больше ${formatAmount(limit)}` : formatAmount(value);
  return (
    <label className="savings-popup__control">
      <span>{label}<strong aria-hidden="true">{text}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={text} style={rangeStyle(value, min, max)}
        onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}
