"use client";

import { useSiteLanguage } from "@/lib/use-site-language";
import "./automation-depth.css";

const copy = {
  ru: {
    title: "AI-бот + сотрудник",
    description: "AI квалифицирует, снимает типовые сомнения и подключает сотрудника в заранее выбранной точке",
    steps: ["Ответить", "Квалифицировать", "Собрать данные", "Передать сотруднику"],
  },
  en: {
    title: "AI bot + team member",
    description: "AI qualifies leads, handles common concerns, and brings in a team member at a predefined point",
    steps: ["Reply", "Qualify", "Collect details", "Hand off to the team"],
  },
} as const;

export function AutomationDepth() {
  const { language } = useSiteLanguage();
  const { title, description, steps } = copy[language];
  return (
    <div className="handoff__flow">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <ol role="list">
        {steps.map((step, index) => (
          <li key={step}>
            <span aria-hidden="true">0{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
