import { ArrowRight, BookOpen, BrainCircuit, Flag, MessageCircle, UserRoundCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const flow = [
  [BookOpen, "Знает бизнес", "Берёт факты из вашей базы знаний"],
  [BrainCircuit, "Понимает ситуацию", "Учитывает этап и контекст диалога"],
  [MessageCircle, "Отвечает уместно", "Следует правилам и характеру бренда"],
  [Flag, "Ведёт дальше", "Работает ради цели текущего этапа"],
  [UserRoundCheck, "Передаёт человеку", "Если сработало заданное условие"],
] as const;

export function HowItWorksSection() {
  return (
    <section id="how" className="how-section section-space bg-[var(--leaf)] text-white">
      <div className="container-shell">
        <Reveal>
          <h2 className="section-title max-w-[760px]">От первого сообщения<br className="max-md:hidden" />{" "}к конкретному шагу</h2>
          <p className="mt-7 max-w-[910px] text-xl leading-[1.45] text-white/80 max-md:mt-3 max-md:text-base! max-md:leading-snug">Наш бот не выдаёт случайные заготовки, он учитывает знания компании, контекст разговора и цель этапа, чтобы каждый ответ двигал клиента</p>
        </Reveal>
        <div className="process-steps mt-14 grid gap-3 max-md:mt-6 max-md:gap-2 lg:grid-cols-5">
          {flow.map(([Icon, title, copy], index) => (
            <Reveal key={title} delay={index * .05} className="relative max-md:grid max-md:grid-cols-[38px_minmax(0,1fr)] max-md:gap-x-3 max-md:gap-y-1 max-md:pr-3.5 max-md:py-3 md:min-h-[192px] md:rounded-2xl md:bg-white md:p-5 md:text-[var(--ink)]">
              <div className="flex items-center justify-between max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:self-center">
                <span className="process-icon grid size-10 place-items-center rounded-xl bg-[var(--cream)] text-[var(--leaf)] max-md:size-9 max-md:rounded-full"><Icon size={19} aria-hidden="true" /></span>
                {index < flow.length - 1 && <ArrowRight className="hidden text-[var(--muted)] lg:block" size={18} aria-hidden="true" />}
              </div>
              <h3 className="mt-6 text-xl font-extrabold max-md:col-start-2 max-md:row-start-1 max-md:mt-0 max-md:text-lg max-md:leading-tight">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] max-md:col-start-2 max-md:row-start-2 max-md:mt-0 max-md:leading-snug">{copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
