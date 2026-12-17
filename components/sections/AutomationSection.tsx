import { AutomationDepth } from "@/components/product/AutomationDepth";
import { Reveal } from "@/components/ui/Reveal";

export function AutomationSection() {
  return (
    <section id="automation" aria-labelledby="automation-title" className="automation-section handoff section-space">
      <div className="container-shell">
        <Reveal className="handoff__intro">
          <h2 className="section-title" id="automation-title">Решите сами, сколько общения отдать боту</h2>
          <p>Простой диалог можно автоматизировать почти целиком. В&nbsp;сложной продаже AI заберёт первую линию и подготовит контекст для эксперта</p>
        </Reveal>
        <Reveal delay={0.08}><AutomationDepth /></Reveal>
      </div>
    </section>
  );
}
