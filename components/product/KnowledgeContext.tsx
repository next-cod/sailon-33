import { ProductIcon } from "@/components/ui/ProductIcon";

const inputs = [
  ["book", "Знания компании", "условия, цены, правила"],
  ["route", "Этап клиента", "сейчас сомневается"],
  ["rules", "Инструкция", "не обещать лишнего"],
  ["voice", "Характер", "спокойно и по делу"],
] as const;

export function KnowledgeContext() {
  return (
    <div className="knowledge-context mt-12 grid gap-8 max-md:mt-6 max-md:gap-3 md:grid-cols-[.95fr_1.05fr]">
      <div className="knowledge-inputs grid gap-3 max-md:grid-cols-2 max-md:gap-2">
        {inputs.map(([icon, title, copy]) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-xl bg-[var(--leaf)] px-5 py-4 text-white max-md:flex-col max-md:items-start max-md:gap-2 max-md:p-3"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 max-md:size-8"><ProductIcon name={icon} size={24} /></span>
            <div>
              <p className="font-extrabold max-md:text-sm max-md:leading-tight">{title}</p>
              <p className="text-sm text-white/90 max-md:mt-1 max-md:text-xs max-md:leading-snug">{copy}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="knowledge-takeaway md:grid md:items-center md:rounded-[24px] md:bg-white md:p-6 max-md:p-4 lg:p-12">
        <p className="text-[clamp(30px,3.2vw,48px)] font-extrabold leading-[1.05] tracking-[-.045em] max-md:text-[22px] max-md:leading-tight">Вы сами задаёте,<br className="max-md:hidden" />{" "}в каких ситуациях бот<br className="max-md:hidden" />{" "}<span className="text-[var(--leaf)]">подключает человека,</span><br className="max-md:hidden" />{" "}если это нужно</p>
      </div>
    </div>
  );
}
