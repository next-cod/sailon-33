import { BookOpen, MessagesSquare, SlidersHorizontal } from "lucide-react";

const stages = [
  { icon: BookOpen, title: "Добавьте услуги и цены", text: "Создайте компанию в личном кабинете. Укажите, что вы продаёте, сколько это стоит и как оформить заказ." },
  { icon: SlidersHorizontal, title: "Задайте правила общения", text: "Выберите тон ответов. Укажите, когда напомнить о заказе, а когда позвать менеджера." },
  { icon: MessagesSquare, title: "Подключите один канал", text: "Создайте бота и подключите его к сайту или мессенджеру. Проверьте ответы на вопросах ваших клиентов." },
] as const;

export function SetupSection() {
  return (
    <section id="setup" className="setup-section section-space" aria-labelledby="setup-title">
      <div className="container-shell">
        <div>
          <h2 className="section-title" id="setup-title">Как запустить своего AI-бота</h2>
          <p className="launch-intro">Настройте бота самостоятельно без кода или поручите запуск нашей команде.</p>
        </div>
        <ol className="launch-path">
          {stages.map(({ title, text, icon: Icon }, index) => (
            <li key={title}>
              <div aria-hidden="true">
                <span><Icon size={28} strokeWidth={1.8} /></span>
                <b>0{index + 1}</b>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
