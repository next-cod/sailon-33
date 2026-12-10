import type { CSSProperties } from "react";
import { BookOpenCheck, GitBranch, ShieldCheck, Sparkles } from "lucide-react";

const inputs = [
  [BookOpenCheck, "Знания компании", "условия, цены, правила"],
  [GitBranch, "Этап клиента", "сейчас сомневается"],
  [ShieldCheck, "Инструкция", "не обещать лишнего"],
  [Sparkles, "Характер", "спокойно и по делу"],
] as const;

export function KnowledgeContext() {
  return (
    <div className="mt-12 grid gap-8 max-md:mt-6 max-md:gap-3 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
      <div className="grid gap-3 max-md:grid-cols-2 max-md:gap-2">
        {inputs.map(([Icon, title, copy], index) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-xl bg-[var(--leaf)] px-5 py-4 text-white max-md:flex-col max-md:items-start max-md:gap-2 max-md:p-3 md:ml-[var(--knowledge-indent)] md:max-w-[calc(100%-var(--knowledge-indent))]"
            style={{ "--knowledge-indent": `${index * 7}%` } as CSSProperties}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 max-md:size-8"><Icon size={19} aria-hidden="true" /></span>
            <div>
              <p className="font-extrabold max-md:text-sm max-md:leading-tight">{title}</p>
              <p className="text-sm text-white/60 max-md:mt-1 max-md:text-xs max-md:leading-snug max-md:text-white/90">{copy}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-[24px] bg-white p-8 max-md:rounded-2xl max-md:border max-md:border-[var(--line)] max-md:p-4 lg:p-12">
        <p className="text-[clamp(30px,3.2vw,48px)] font-extrabold leading-[1.05] tracking-[-.045em] max-md:text-[22px] max-md:leading-tight">Вы сами задаёте,<br className="max-md:hidden" />{" "}в каких ситуациях бот<br className="max-md:hidden" />{" "}<span className="text-[var(--leaf)]">подключает человека,</span><br className="max-md:hidden" />{" "}если это нужно</p>
      </div>
    </div>
  );
}
