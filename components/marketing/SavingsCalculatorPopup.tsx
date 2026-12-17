"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, ChevronDown, Sparkles, X } from "lucide-react";
import { siteLinks } from "@/config/links";

const CALCULATOR_AFTER_MS = 60 * 1000;
const START_AFTER_MS = 5 * 60 * 1000;
const CALCULATOR_SESSION_KEY = "saleon-marketing-calculator-shown-v3";
const TRIAL_SESSION_KEY = "saleon-marketing-trial-shown-v2";
const START_SESSION_KEY = "saleon-marketing-start-shown-v2";
const WORK_HOURS_PER_MONTH = 160;
const ANSWERS_PER_DIALOG = 5;
const DISMISS_MS = 200;

type PopupKind = "calculator" | "trial" | "start";

const money = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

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

function getPlan(monthlyRequests: number) {
  const answers = monthlyRequests * ANSWERS_PER_DIALOG;
  if (answers <= 1_500) return { name: "Старт", price: 5_900 };
  if (answers <= 4_000) return { name: "Продажи", price: 11_900 };
  if (answers <= 10_000) return { name: "Команда", price: 24_900 };
  return null;
}

type SavingsCalculatorPopupProps = { onCreateBot: () => void; deferPresentation?: boolean };

export function SavingsCalculatorPopup({ onCreateBot, deferPresentation = false }: SavingsCalculatorPopupProps) {
  const [queue, setQueue] = useState<PopupKind[]>([]);
  const [closing, setClosing] = useState(false);
  const displayedPopup = deferPresentation ? null : queue[0];
  const dialogRef = useRef<HTMLDivElement>(null);

  const showPopup = useCallback((kind: PopupKind) => {
    setQueue((current) => current.includes(kind) ? current : [...current, kind]);
  }, []);

  const close = useCallback(() => setClosing(true), []);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => {
      setQueue((current) => current.slice(1));
      setClosing(false);
    }, DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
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
  }, [showPopup]);

  useEffect(() => {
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
  }, [showPopup]);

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
      onMouseDown={(event) => event.target === event.currentTarget && close()}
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
        {isCalculator && <h2 id="marketing-popup-title">Оцените стоимость ручных переписок</h2>}
        <div className="savings-popup__body">
          {isCalculator ? <Calculator onCreateBot={createBot} /> : (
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

function Calculator({ onCreateBot }: { onCreateBot: () => void }) {
  const [monthlyRequests, setMonthlyRequests] = useState(900);
  const [minutesPerRequest, setMinutesPerRequest] = useState(12);
  const [managerSalary, setManagerSalary] = useState(60_000);
  const [expanded, setExpanded] = useState(false);
  const plan = getPlan(monthlyRequests);
  const hours = monthlyRequests * minutesPerRequest / 60;
  const managerCost = Math.round(hours / WORK_HOURS_PER_MONTH * managerSalary);
  const difference = plan ? managerCost - plan.price : null;

  return (
    <>
      <div className="savings-popup__layout">
        <div className="savings-popup__controls">
          <Slider label="Диалогов в месяц" value={monthlyRequests} onChange={setMonthlyRequests} min={100} max={3000} step={50} />
          <Slider label="Время на диалог" value={minutesPerRequest} onChange={setMinutesPerRequest} min={3} max={30} step={1} unit=" мин" />
          <Slider label="Зарплата в месяц" value={managerSalary} onChange={setManagerSalary} min={35_000} max={150_000} step={5000} unit=" ₽" />
        </div>
        <div className="savings-popup__result" aria-live="polite" aria-atomic="true">
          {plan && difference !== null ? (
            <>
              <div className="savings-popup__total">
                <span>{difference > 0 ? "Возможная экономия за год" : difference < 0 ? "Доплата за бота за год" : "Разница за год"}</span>
                <strong>{money.format(Math.abs(difference) * 12)} ₽</strong>
              </div>
              <div className="savings-popup__row"><span>Вручную</span><strong>≈ {money.format(managerCost)} ₽/мес.</strong></div>
              <div className="savings-popup__row"><span>Сэйлон «{plan.name}»</span><strong>{money.format(plan.price)} ₽/мес.</strong></div>
            </>
          ) : (
            <>
              <strong className="savings-popup__custom">Индивидуальный тариф</strong>
              <p>При таком объёме может понадобиться больше 10 000 ответов бота в месяц. Команда уточнит цену.</p>
              <div className="savings-popup__row"><span>Вручную</span><strong>≈ {money.format(managerCost)} ₽/мес.</strong></div>
            </>
          )}
        </div>
      </div>
      <button
        type="button"
        className="savings-popup__method"
        aria-expanded={expanded}
        aria-controls="savings-method"
        onClick={() => setExpanded(!expanded)}
      >
        Как мы считаем <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div className="savings-popup__note" id="savings-method" aria-hidden={!expanded}>
        <div>
          <p>На переписку уходит около {money.format(hours)} ч в месяц. Чтобы оценить стоимость часа, делим зарплату на {WORK_HOURS_PER_MONTH} рабочих часов.</p>
          <p>Тариф подбираем из расчёта {ANSWERS_PER_DIALOG} ответов бота на диалог. Разницу за месяц умножаем на 12. Платную настройку и время менеджера после подключения к диалогу не учитываем.</p>
        </div>
      </div>
      {plan ? (
        <button className="savings-popup__cta" type="button" onClick={onCreateBot}>
          Создать AI-бота <ArrowRight size={18} aria-hidden="true" />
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
  min: number;
  max: number;
  step: number;
  unit?: string;
};

function Slider({ label, value, onChange, min, max, step, unit = "" }: SliderProps) {
  const text = money.format(value) + unit;
  return (
    <label className="savings-popup__control">
      <span>{label}<strong aria-hidden="true">{text}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={text} style={rangeStyle(value, min, max)}
        onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}
