import { AutomationDepth } from "@/components/product/AutomationDepth";

export function AutomationSection() {
  return (
    <section id="control" className="section-space handoff" aria-labelledby="automation-title">
      <div className="container-shell" id="automation">
        <header className="guide-heading">
          <h2 className="section-title" id="automation-title">Как AI-бот и менеджер работают вместе</h2>
          <p>AI-бот может полностью обработать заявку без менеджера. Вы сами решаете, в каких случаях бот передаст диалог человеку.</p>
        </header>
        <AutomationDepth />
      </div>
    </section>
  );
}
