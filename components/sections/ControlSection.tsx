import { KnowledgeContext } from "@/components/product/KnowledgeContext";
import { Reveal } from "@/components/ui/Reveal";

export function ControlSection() {
  return (
    <>
      <span id="features" aria-hidden="true" className="block scroll-mt-24" />
      <section className="compact-only section-space bg-[var(--canvas)]">
        <div className="container-shell">
          <Reveal>
            <h2 className="section-title max-w-[900px]">Не верь AI на слово —<br />{" "}настрой, за что он отвечает</h2>
            <p className="mt-6 max-w-[980px] text-xl leading-relaxed text-[var(--muted)]">Укажите, какие данные использовать в ответах и что нельзя обещать клиенту.</p>
          </Reveal>
          <KnowledgeContext />
        </div>
      </section>
    </>
  );
}
