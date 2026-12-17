import { Check } from "lucide-react";
import { ProductIcon } from "@/components/ui/ProductIcon";

const steps = [
  ["office", "Создайте компанию", "Базовые данные и контекст"],
  ["knowledge", "Добавьте знания", "Услуги, цены, правила"],
  ["voice", "Задайте характер", "Тон и манера общения"],
  ["route", "Настройте путь", "Этапы, цели и handoff"],
  ["assistant", "Создайте ассистента", "Объедините настройки"],
  ["plug", "Подключите канал", "Проверьте реальные диалоги"],
] as const;

export function SetupTimeline() {
  return (
    <ol className="setup-timeline mt-12 grid gap-3 max-md:mt-6 max-md:gap-2 md:grid-cols-2 lg:grid-cols-3">
      {steps.map(([icon, title, copy], index) => (
        <li key={title} className="surface relative min-h-48 rounded-[24px] p-5 max-md:grid max-md:min-h-0 max-md:grid-cols-[40px_minmax(0,1fr)_26px] max-md:items-center max-md:gap-x-3 max-md:rounded-2xl max-md:p-3">
          <span className="absolute right-5 top-5 text-xs text-[var(--muted)] max-md:static max-md:col-start-3 max-md:row-start-1 max-md:self-start max-md:justify-self-center" aria-hidden="true">0{index + 1}</span>
          <span className="setup-icon grid size-11 place-items-center rounded-xl bg-[var(--cream)] text-[var(--forest)] max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:size-10"><ProductIcon name={icon} size={24} /></span>
          <h3 className="mt-8 text-xl font-bold tracking-tight max-md:col-start-2 max-md:row-start-1 max-md:mt-0 max-md:text-base max-md:leading-tight">{title}</h3>
          <p className="muted mt-2 text-sm max-md:col-start-2 max-md:row-start-2 max-md:mt-0.5 max-md:leading-snug">{copy}</p>
          {index === steps.length - 1 && <span className="absolute bottom-5 right-5 grid size-8 place-items-center rounded-full bg-[var(--success)] text-white max-md:static max-md:col-start-3 max-md:row-start-2 max-md:size-6 max-md:justify-self-center"><Check size={16} aria-hidden="true" /></span>}
        </li>
      ))}
    </ol>
  );
}
