import { LiveDemo } from "@/components/product/LiveDemo";

export function HowItWorksSection() {
  return (
    <section id="how" className="section-space bot-guide" aria-labelledby="process-title">
      <div className="container-shell">
        <header className="guide-heading">
          <h2 className="section-title" id="process-title">Как работает AI-бот</h2>
          <p>Вы добавляете цены и правила. Бот сверяется с ними, учитывает переписку и задаёт вопросы, чтобы собрать заявку.</p>
        </header>
        <LiveDemo />
      </div>
    </section>
  );
}
