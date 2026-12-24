import "./automation-depth.css";

const steps = ["Ответить клиенту", "Уточнить задачу", "Собрать данные", "Передать менеджеру"] as const;

export function AutomationDepth() {
  return (
    <div className="handoff__flow">
      <div>
        <h3>Если нужен менеджер</h3>
        <p>Бот передаст ему заявку и всю переписку. Клиенту не придётся повторять детали.</p>
      </div>
      <ol role="list" aria-label="Этапы передачи заявки менеджеру">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="handoff__number" aria-hidden="true">0{index + 1}</span>
            <span className="handoff__label">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
