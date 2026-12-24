import { CharacterSwitcher } from "@/components/product/CharacterSwitcher";
import { Reveal } from "@/components/ui/Reveal";

export function CharacterSection() {
  return (
    <section className="character-section section-space bg-white">
      <div className="container-shell">
        <Reveal>
          <h2 className="section-title max-w-[730px]">Один вопрос. Четыре стиля ответа</h2>
          <p className="mt-6 max-w-[790px] text-xl leading-relaxed text-[var(--muted)]">Вы задаёте тон общения. Выберите бизнес и сравните ответы Сэйлона.</p>
        </Reveal>
        <Reveal delay={.08}><CharacterSwitcher /></Reveal>
      </div>
    </section>
  );
}
