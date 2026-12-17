"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HeroConversation } from "@/components/product/HeroConversation";
import { ChatAction } from "@/components/ui/ChatAction";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { FaqSection } from "@/components/sections/FaqSection";
import { siteLinks } from "@/config/links";
import { CanvasGroup, sectionTop } from "./CanvasLayout";
import { DesktopTeam } from "./DesktopTeam";
import { trackMarketingEvent } from "@/lib/analytics";

const journeyStages = [
  {
    name: "Интерес",
    goal: "Понять задачу",
    description: "Разобраться, что человек ищет и насколько срочно.",
    instruction: "Задать один точный вопрос — без длинной анкеты",
    knowledge: "Услуги / форматы / базовые условия",
    action: "Предложить подходящий следующий шаг",
    client: "Хочу попробовать, но пока не понимаю, какой формат выбрать",
    answer: "Расскажите, что для вас важнее: начать спокойно или быстро увидеть результат? Подберу вариант под вашу задачу",
  },
  {
    name: "Выбор",
    goal: "Помочь сравнить",
    description: "Понять критерии выбора и предложить подходящий вариант.",
    instruction: "Уточнить бюджет, формат и главное ограничение",
    knowledge: "Тарифы / отличия / доступные варианты",
    action: "Сузить выбор до двух решений",
    client: "Сравниваю два варианта и не понимаю, какой мне подойдёт",
    answer: "Сравню их по вашей задаче. Что важнее: быстрее запуститься или получить больше возможностей?",
  },
  {
    name: "Сомнение",
    goal: "Снять сомнение",
    description: "Понять причину паузы и ответить без давления.",
    instruction: "Разобрать одно сомнение конкретными фактами",
    knowledge: "Гарантии / ограничения / реальные условия",
    action: "Вернуть человека к решению",
    client: "Переживаю, что это не сработает именно в нашем случае",
    answer: "Понимаю. Давайте проверим на ваших обращениях: покажу, что бот сможет закрыть, а где подключится менеджер",
  },
  {
    name: "Действие",
    goal: "Довести до шага",
    description: "Помочь оформить запись, заявку, заказ или встречу.",
    instruction: "Предложить конкретное действие и удобное время",
    knowledge: "Свободные слоты / условия / контакты",
    action: "Зафиксировать заявку",
    client: "Хорошо, готов попробовать. Что нужно сделать?",
    answer: "Создам тестовый доступ и помогу подключить первый канал. На какой номер отправить данные?",
  },
];

const characters = [
  { name: "Цветочный магазин", tone: "мягкий / заботливый", answer: "Конечно. Подскажите, для кого букет и какое настроение хочется передать? Соберу 2–3 спокойных варианта в вашем бюджете" },
  { name: "Фитнес-зал", tone: "энергичный / поддерживающий", answer: "Отличный старт! Какая цель сейчас важнее: набрать форму, стать сильнее или вернуть регулярность? Подберу подходящий формат" },
  { name: "Автосервис", tone: "прямой / спокойный", answer: "Понял. Напишите марку, модель и что именно происходит с машиной. Сориентирую по диагностике и ближайшему времени" },
  { name: "Агентство недвижимости", tone: "сдержанный / тактичный", answer: "Подскажите район, бюджет и цель покупки. Отберу подходящие варианты и уточню важные условия до просмотра" },
];

const controlCardGroups = [
  ["2013:57", "2013:58", "2007:105", "2007:106"],
  ["2013:59", "2013:60", "2007:107", "2007:108"],
  ["2013:61", "2013:62", "2007:109", "2007:110"],
  ["2013:63", "2013:64", "2007:111", "2007:112"],
] as const;

const scenarios = [
  {
    name: "Компьютерный клуб", stage: "Выбор времени", tone: "быстрый / свой человек", goal: "Довести до брони",
    messages: ["Есть места сегодня после десяти?", "Да. Вас сколько и хотите общий зал или буткемп? Проверю подходящие места", "Нас четверо, лучше рядом", "Есть 4 места рядом с 22:30. Зафиксировать бронь на два часа?"],
    note: "Для каждого сценария свои правила разговора. Меняются цель, характер и следующий шаг",
  },
  {
    name: "Салон красоты", stage: "Подбор услуги", tone: "заботливый / уверенный", goal: "Довести до записи",
    messages: ["Хочу освежить цвет, но не знаю, что выбрать", "Подскажите длину волос и желаемый результат. Помогу подобрать услугу", "Волосы до плеч, хочется натурально", "Подойдёт мягкое тонирование. Есть окно завтра в 18:00, записать вас?"],
    note: "Бот уточняет пожелания, помогает выбрать услугу и предлагает свободное время",
  },
  {
    name: "Падел", stage: "Сбор команды", tone: "живой / спортивный", goal: "Забронировать корт",
    messages: ["Можно поиграть в субботу утром?", "Да. Сколько вас будет и нужен ли тренер?", "Нас четверо, тренер не нужен", "Есть свободный корт в 10:30. Забронировать на полтора часа?"],
    note: "Сценарий учитывает состав игроков, инвентарь, тренера и доступные слоты",
  },
  {
    name: "Сложная продажа", stage: "Квалификация", tone: "спокойный / экспертный", goal: "Подготовить встречу",
    messages: ["Нужна интеграция с нашей CRM", "Уточню задачу: какая CRM и какие данные должны передаваться?", "Bitrix24, сделки и история диалогов", "Понял. Подготовлю контекст и предложу время разговора с техническим специалистом"],
    note: "AI собирает вводные и передаёт менеджеру подготовленный диалог без лишних повторов",
  },
];

const pricingAreas = [
  { left: 242, top: sectionTop.pricing + 472, width: 350, height: 48, radius: 999, tone: "pricing-green-left" },
  { left: 674, top: sectionTop.pricing + 461, width: 350, height: 48, radius: 999, tone: "pricing-light" },
  { left: 1106, top: sectionTop.pricing + 472, width: 350, height: 48, radius: 999, tone: "pricing-green-right" },
];

type TabsProps = {
  kind: "journey" | "character" | "scenario";
  label: string;
  items: { name: string; tone?: string }[];
  active: number;
  onSelect: (index: number) => void;
};

function DesktopTabs({ kind, label, items, active, onSelect }: TabsProps) {
  const vertical = kind === "character";
  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={vertical ? "vertical" : "horizontal"}
      className={`interaction-tabs ${kind}-tabs`}
      onKeyDown={(event) => {
        const last = items.length - 1;
        const next = {
          [vertical ? "ArrowDown" : "ArrowRight"]: active === last ? 0 : active + 1,
          [vertical ? "ArrowUp" : "ArrowLeft"]: active === 0 ? last : active - 1,
          Home: 0,
          End: last,
        }[event.key];
        if (typeof next !== "number") return;
        event.preventDefault();
        onSelect(next);
        event.currentTarget.querySelectorAll("button")[next]?.focus({ preventScroll: true });
      }}
    >
      {items.map((item, index) => (
        <button key={item.name} type="button" role="tab" id={`desktop-${kind}-tab-${index}`}
          aria-controls={`desktop-${kind}`} aria-selected={active === index}
          tabIndex={active === index ? 0 : -1} onClick={() => onSelect(index)}>
          {item.name}
          {vertical && <small>{item.tone}</small>}
        </button>
      ))}
    </div>
  );
}

export function HeroLayer() {
  return (
    <>
      <div className="desktop-hero-actions">
        <a
          href={siteLinks.signup}
          className="desktop-hero-actions__trial"
          onClick={() => trackMarketingEvent("hero_signup_click")}
        >
          Попробовать бесплатно
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <ChatAction className="desktop-hero-actions__chat" />
      </div>

      <section className="hero-chat-live" aria-label="Пример диалога с AI-ботом">
        <HeroConversation desktop />
      </section>
    </>
  );
}

export function SetupLayer({ rootRef }: { rootRef: React.RefObject<HTMLDivElement | null> }) {
  const t = (value: string) => value;
  const [journey, setJourney] = useState(0);
  const [character, setCharacter] = useState(0);
  const [controlCard, setControlCard] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const applyMotionClasses = () => {
      let found = 0;
      controlCardGroups.forEach((group, groupIndex) => group.forEach((id) => {
        const node = root.querySelector<HTMLElement>(`[data-node-id="${id}"]`);
        if (!node) return;
        found += 1;
        node.classList.add("control-card-motion");
        node.classList.toggle("control-card-fourth", groupIndex === 3);
      }));
      return found;
    };
    const expectedNodes = controlCardGroups.reduce((total, group) => total + group.length, 0);
    if (applyMotionClasses() === expectedNodes) return;
    const observer = new MutationObserver(() => {
      if (applyMotionClasses() === expectedNodes) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [rootRef]);

  useEffect(() => {
    controlCardGroups.forEach((group, groupIndex) => group.forEach((id) => {
      rootRef.current
        ?.querySelector<HTMLElement>(`[data-node-id="${id}"]`)
        ?.classList.toggle("control-card-active", controlCard === groupIndex);
    }));
  }, [controlCard, rootRef]);

  return (
    <>
      <CanvasGroup name="journey">
        <DesktopTabs kind="journey" label="Этапы пути клиента" items={journeyStages} active={journey} onSelect={setJourney} />
        <section id="desktop-journey" role="tabpanel" aria-labelledby={`desktop-journey-tab-${journey}`} key={journey} className="journey-live-detail content-swap" aria-live="polite">
          <ProductIcon name="flag" size={32} />
          <h3>{t(journeyStages[journey].goal)}</h3>
          <span>{t(journeyStages[journey].description)}</span>
          <div className="journey-live-row instruction"><ProductIcon name="instruction" /><strong>{t("Инструкция")}</strong><span>{t(journeyStages[journey].instruction)}</span></div>
          <div className="journey-live-row knowledge"><ProductIcon name="knowledge" /><strong>{t("Нужные знания")}</strong><span>{t(journeyStages[journey].knowledge)}</span></div>
          <div className="journey-live-row action"><ProductIcon name="action" /><strong>{t("Действие")}</strong><span>{t(journeyStages[journey].action)}</span></div>
        </section>

        <div key={`dialog-${journey}`} className="journey-example content-swap">
          <p>{journeyStages[journey].client}</p>
          <p>{journeyStages[journey].answer}</p>
        </div>
      </CanvasGroup>

      <CanvasGroup name="character">
        <DesktopTabs kind="character" label="Характер ассистента" items={characters} active={character} onSelect={index => {
          setCharacter(index);
          if (index !== character) trackMarketingEvent("character_switch");
        }} />
        <div id="desktop-character" role="tabpanel" aria-labelledby={`desktop-character-tab-${character}`} className="character-example" aria-live="polite">
          <div key={character} className="content-swap">
            <p>{characters[character].answer}</p>
            <span>{characters[character].tone}</span>
          </div>
        </div>
      </CanvasGroup>

      {[
        { left: 210, top: sectionTop.control + 305, width: 609, height: 90 },
        { left: 298, top: sectionTop.control + 405, width: 608, height: 90 },
        { left: 387, top: sectionTop.control + 506, width: 608, height: 89 },
        { left: 474, top: sectionTop.control + 607, width: 609, height: 90 },
      ].map((area, index) => (
        <div key={index} className="control-hover-zone" style={area} onMouseEnter={() => setControlCard(index)} onMouseLeave={() => setControlCard(null)} aria-hidden="true" />
      ))}

    </>
  );
}

export function ExamplesLayer() {
  const [scenario, setScenario] = useState(0);
  const t = (value: string) => value;
  return (
    <>
      <CanvasGroup name="demo">
        <DesktopTabs kind="scenario" label="Сценарии бизнеса" items={scenarios} active={scenario} onSelect={index => {
          setScenario(index);
          if (index !== scenario) trackMarketingEvent("demo_scenario_switch");
        }} />
        <section id="desktop-scenario" role="tabpanel" aria-labelledby={`desktop-scenario-tab-${scenario}`} key={`scenario-${scenario}`} className="scenario-live scenario-live-enter" aria-live="polite">
          <div className="scenario-live-chat">
            <header><strong>{t("Диалог в работе")}</strong><span><i />{t("Онлайн")}</span></header>
            <div className="scenario-live-messages">
              {scenarios[scenario].messages.map((message, index) => (
                <div key={`${scenario}-${index}`} className={`scenario-message ${index % 2 ? "bot" : "client"}`}>{t(message)}</div>
              ))}
            </div>
          </div>
          <aside className="scenario-live-meta">
            <div><span>{t("Этап")}</span><strong>{t(scenarios[scenario].stage)}</strong></div>
            <div><span>{t("Характер")}</span><strong>{t(scenarios[scenario].tone)}</strong></div>
            <div><span>{t("Цель")}</span><strong>{t(scenarios[scenario].goal)}</strong></div>
            <p>{t(scenarios[scenario].note)}</p>
          </aside>
        </section>
      </CanvasGroup>
    </>
  );
}

export function PricingLayer() {
  return (
    <>
      {pricingAreas.map(({ radius, tone, ...area }) => (
        <a key={tone} href={siteLinks.signup} className={`cta-hit cta-hit--${tone}`} style={{ ...area, borderRadius: radius }} aria-label="Начать бесплатный тест"
          onClick={() => trackMarketingEvent("pricing_signup_click")} />
      ))}
      <a className="cta-hit cta-hit--light cta-hit--custom" style={{ left: 864, top: sectionTop.custom + 159, width: 256, height: 50, borderRadius: 999 }} href="/contacts" aria-label="Обсудить доработку" onClick={() => trackMarketingEvent("custom_solution_click")} />
      <CanvasGroup name="team"><DesktopTeam /></CanvasGroup>
      <CanvasGroup name="faq"><FaqSection desktop /></CanvasGroup>
      <a className="cta-hit cta-hit--final" style={{ left: 212, top: sectionTop.final + 328, width: 290, height: 54, borderRadius: 999 }}
        href={siteLinks.signup} aria-label="Попробовать бесплатно" onClick={() => trackMarketingEvent("final_signup_click")} />
    </>
  );
}
