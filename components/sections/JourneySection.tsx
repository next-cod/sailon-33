import { JourneyDemo } from "@/components/product/JourneyDemo";
import { Reveal } from "@/components/ui/Reveal";

export function JourneySection() {
  return (
    <section id="journey" className="journey-section section-space bg-[var(--canvas)]">
      <div className="container-shell">
        <Reveal>
          <h2 className="section-title max-w-5xl">На каждом этапе своя цель разговора</h2>
          <p className="mt-6 max-w-[930px] text-xl leading-relaxed text-[var(--muted)]">Выберите этап и посмотрите, как меняются задача бота и его ответ клиенту.</p>
        </Reveal>
        <JourneyDemo />
      </div>
    </section>
  );
}
