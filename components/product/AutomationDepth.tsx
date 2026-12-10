import { Check, UserRound } from "lucide-react";

const steps = ["Ответить", "Квалифицировать", "Собрать данные", "Передать сотруднику"];

export function AutomationDepth() {
  return (
    <div className="mt-12 rounded-[22px] border border-[var(--line)] bg-[var(--canvas)] p-6 max-md:mt-7 max-md:p-4 md:p-8">
      <div className="grid gap-8 max-md:gap-4 lg:grid-cols-[.34fr_.66fr] lg:items-center">
        <div><h3 className="sub-title">AI-бот + сотрудник</h3><p className="mt-4 text-lg leading-relaxed text-[var(--muted)] max-md:mt-2 max-md:text-base max-md:leading-snug">AI квалифицирует, снимает типовые сомнения и подключает сотрудника в заранее выбранной точке</p></div>
        <div className="grid gap-3 max-md:gap-2 min-[560px]:grid-cols-2 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="relative min-h-[132px] rounded-2xl border border-[var(--line)] bg-white p-4 max-md:grid max-md:min-h-0 max-md:grid-cols-[32px_minmax(0,1fr)_auto] max-md:items-center max-md:gap-2.5 max-md:rounded-xl max-md:p-2.5">
              <span className={`grid size-8 place-items-center rounded-full max-md:col-start-1 max-md:row-start-1 ${index === steps.length - 1 ? "bg-[var(--signal)] text-[var(--forest-deep)]" : "bg-[var(--cream)] text-[var(--leaf)]"}`}>
                {index === steps.length - 1 ? <UserRound size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
              </span>
              <span className="absolute right-3 top-3 text-[10px] text-[var(--muted)] max-md:static max-md:col-start-3 max-md:row-start-1">0{index + 1}</span>
              <p className="mt-6 text-sm font-extrabold leading-snug max-md:col-start-2 max-md:row-start-1 max-md:mt-0">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
