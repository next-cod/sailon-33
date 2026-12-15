import { BookOpen, MessageCircleMore, RefreshCcw, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  [Sparkles, "Отвечает с характером!", "Общается с клиентами так, как принято у вас, может быть добрым, энергичным, да вообще любым"],
  [BookOpen, "Знает ваш бизнес", "Отвечает на основе ваших услуг, условий, цен и другой информации"],
  [MessageCircleMore, "Учитывает контекст", "Помнит, о чём шёл разговор, и не начинает каждый ответ с нуля"],
  [RefreshCcw, "Напоминает о себе", "Если клиент пропал, бот напомнит о себе в нужный момент"],
] as const;

export function ProblemSection() {
  return (
    <section className="problem-section section-space bg-white">
      <div className="container-shell">
        <div className="grid gap-8 max-md:gap-3 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
          <Reveal><h2 className="section-title max-w-[520px]">Понимает что нужно клиенту</h2></Reveal>
          <Reveal><p className="max-w-[520px] text-[22px] leading-[1.35] text-[var(--muted)] max-md:text-base max-md:leading-snug">Отвечает не шаблонно, понимает запрос, контекст и следующий шаг в разговоре</p></Reveal>
        </div>
        <div className="problem-list relative mt-14 grid max-md:mt-6 md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-[26px] md:border md:border-[var(--line)] md:bg-[var(--line)]">
          {items.map(([Icon, title, copy], index) => (
            <Reveal key={title} delay={index * .04} className="max-md:grid max-md:grid-cols-[34px_minmax(0,1fr)] max-md:gap-x-2.5 max-md:gap-y-1 max-md:pr-3.5 max-md:py-3.5 md:min-h-[204px] md:bg-white md:p-8">
              <Icon size={28} aria-hidden="true" className="text-[var(--signal-strong)] max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:size-8 max-md:rounded-full max-md:bg-[var(--cream)] max-md:p-1.5 max-md:text-[var(--leaf)]" />
              <h3 className="mt-5 text-[26px] font-extrabold max-md:col-start-2 max-md:row-start-1 max-md:mt-0 max-md:text-lg max-md:leading-tight">{title}</h3>
              <p className="mt-3 max-w-[510px] text-lg leading-relaxed text-[var(--muted)] max-md:col-start-2 max-md:row-start-2 max-md:mt-0 max-md:text-sm max-md:leading-snug">{copy}</p>
            </Reveal>
          ))}
          <span className="absolute right-4 top-0 hidden rotate-2 rounded-xl bg-[var(--leaf)] px-8 py-5 text-xl font-extrabold text-white shadow-md lg:block">Настройте характер своего бота сами</span>
        </div>
      </div>
    </section>
  );
}
