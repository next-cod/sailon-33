import { FeatureArt } from "@/components/product/FeatureArt";

const items = [
  ["tone", "Отвечает с характером", "Общается с клиентами так, как принято у вас."],
  ["business", "Знает ваш бизнес", "Использует ваши цены, условия и описания услуг."],
  ["context", "Учитывает контекст", "Помнит, что клиент уже рассказал."],
  ["reminder", "Напоминает о себе", "Если клиент взял паузу, возвращается к разговору в нужный момент."],
] as const;

export function ProblemSection() {
  return (
    <section className="section-space capabilities" id="capabilities" aria-labelledby="feature-title">
      <div className="container-shell">
        <div className="section-lead">
          <h2 className="section-title" id="feature-title">Понимает, что нужно клиенту</h2>
        </div>
        <div className="capabilities-grid">
          {items.map(([name, title, copy]) => (
            <article key={name}>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <FeatureArt name={name} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
