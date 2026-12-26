import { CheckCheck } from "lucide-react";

const messages = [
  "Здравствуйте! Сколько стоит химчистка дивана?",
  "Чистка двухместного дивана стоит 2 500 ₽, трёхместного – 3 200 ₽. Какой у вас диван?",
  "Двухместный. Можно в субботу утром?",
  "Передам мастеру заявку на субботу до 12:00. Он напишет сюда и уточнит время.",
];

export function HeroConversation({ desktop = false }: { desktop?: boolean }) {
  return (
    <ol className={desktop ? "chat-live-stack" : "sample-thread"} aria-label="Пример диалога">
      {messages.map((text, index) => {
        const bot = index % 2 === 1;
        return (
          <li key={text} className={bot ? "from-saleon" : "from-client"}>
            <span className="sr-only">{bot ? "AI-бот" : "Клиент"}</span>
            {text}
            <small>{index < 2 ? "12:42" : "12:45"}{bot && <CheckCheck size={14} aria-hidden="true" />}</small>
          </li>
        );
      })}
    </ol>
  );
}
