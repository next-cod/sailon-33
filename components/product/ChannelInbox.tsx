import { MessageCircle, PanelsTopLeft, UserRound } from "lucide-react";

const threads = [
  ["Telegram", "Мария", "Спасибо большое за быструю запись! Завтра в 19 буду", "Только что", ""],
  ["VK", "Иван", "Хорошо, я подумаю", "Только что", "Бот напомнит клиенту через 12 часов"],
  ["Сайт", "Новый посетитель", "Спасибо, посоветуюсь с коллегами", "2 минуты назад", "Бот напомнит клиенту через 12 часов"],
  ["MAX", "Олег", "Понял, в субботу буду", "5 минут назад", ""],
] as const;

export function ChannelInbox() {
  return (
    <div className="channel-inbox mt-8 overflow-hidden rounded-[24px] border border-[var(--line)] bg-white shadow-soft sm:mt-12">
      <div className="flex items-center gap-2.5 border-b border-[var(--line)] px-4 py-3.5 text-base font-extrabold sm:gap-3 sm:px-6 sm:py-5 sm:text-lg">
        <PanelsTopLeft size={20} aria-hidden="true" />
        Чаты
      </div>
      <ul className="divide-y divide-[var(--line)]" role="list" aria-label="Примеры диалогов">
        {threads.map(([channel, name, text, time, status]) => (
          <li key={name} className="grid grid-cols-[32px_minmax(0,1fr)_auto] gap-x-2.5 gap-y-1 px-3 py-3 sm:grid-cols-[42px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-6 sm:py-4">
            <span className="col-start-1 row-span-2 row-start-1 grid size-8 place-items-center self-start rounded-full bg-[var(--cream)] text-[var(--leaf)] sm:row-span-1 sm:size-10 sm:self-center" aria-hidden="true">
              <MessageCircle size={17} />
            </span>
            <div className="contents sm:block sm:min-w-0">
              <div className="col-start-2 row-start-1 flex min-w-0 flex-wrap items-baseline gap-x-2">
                <strong className="text-sm leading-5 sm:text-base sm:leading-6">{name}</strong>
                <span className="text-xs text-[var(--muted)]">{channel}</span>
              </div>
              <p className="col-span-2 col-start-2 row-start-2 text-sm leading-5 wrap-anywhere text-[var(--muted)] sm:truncate">{text}</p>
            </div>
            <div className="contents sm:block sm:text-right">
              <span className="col-start-3 row-start-1 whitespace-nowrap text-right text-xs leading-5 text-[var(--muted)] sm:leading-4">{time}</span>
              {status && <p className="col-span-2 col-start-2 row-start-3 mt-0.5 justify-self-start rounded-full bg-[var(--cream)] px-2 py-1 text-xs leading-4 text-[var(--leaf)] sm:mt-2 sm:px-3">{status}</p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="channel-handoff flex items-center gap-3 bg-[var(--leaf)] px-4 py-3.5 text-sm font-semibold text-white sm:gap-4 sm:px-7 sm:py-4 sm:text-base">
        <UserRound size={20} className="shrink-0" aria-hidden="true" />
        <span><b>Сотрудник может подключиться</b> к диалогу в нужный момент</span>
      </div>
    </div>
  );
}
