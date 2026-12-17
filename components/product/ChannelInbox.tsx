import { Clock3, MessagesSquare, UserRound } from "lucide-react";

const threads = [
  { channel: "Telegram", name: "Мария", text: "Спасибо большое за быструю запись! Завтра в 19 буду", time: "сейчас", reminder: false, tint: "bg-[#dcece3] text-[#21604e]" },
  { channel: "VK", name: "Иван", text: "Хорошо, я подумаю", time: "сейчас", reminder: true, tint: "bg-[#e2ecf6] text-[#315575]" },
  { channel: "Сайт", name: "Новый посетитель", text: "Спасибо, посоветуюсь с коллегами", time: "2 мин", reminder: true, tint: "bg-[#edf2eb] text-[#52635a]" },
  { channel: "MAX", name: "Олег", text: "Понял, в субботу буду", time: "5 мин", reminder: false, tint: "bg-[#f5ecda] text-[#795128]" },
] as const;

export function ChannelInbox() {
  return (
    <div className="channel-inbox mt-8 overflow-hidden rounded-[22px] bg-white shadow-[0_6px_26px_rgb(10_36_29_/_0.06)] sm:mt-12">
      <div className="flex items-center gap-2.5 px-4 pt-4 pb-1 text-lg font-bold text-[var(--forest-deep)] sm:px-6 sm:pt-5 sm:text-xl">
        <MessagesSquare size={20} aria-hidden="true" />
        Все чаты
      </div>
      <ul className="px-4 sm:px-6" role="list" aria-label="Примеры диалогов">
        {threads.map(({ channel, name, text, time, reminder, tint }) => (
          <li key={channel} className="group flex items-start gap-2.5 sm:gap-4">
            <span className={`mt-3.5 grid size-8 shrink-0 place-items-center rounded-full font-bold sm:mt-4 sm:size-10 ${tint}`} aria-hidden="true">
              {channel === "Сайт" ? <UserRound size={17} /> : name[0]}
            </span>
            <div className="min-w-0 flex-1 border-b border-[#e4eae4] py-3.5 group-last:border-0 sm:py-4">
              <div className="flex items-baseline justify-between gap-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <strong className="text-[15px] leading-5 sm:text-base">{name}</strong>
                  <span className="text-xs text-[#52635a] sm:text-sm">{channel}</span>
                </div>
                <span className="shrink-0 text-xs text-[var(--muted)]">{time}</span>
              </div>
              <p className="mt-1 text-sm leading-5 text-[#3f5048] sm:text-base">{text}</p>
              {reminder && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs leading-4 font-semibold text-[var(--leaf)] sm:text-sm">
                  <Clock3 size={14} className="shrink-0" aria-hidden="true" />
                  Бот напомнит через 12 часов
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="channel-handoff flex items-center gap-2.5 bg-[var(--forest)] px-4 py-3.5 text-sm leading-snug font-semibold text-white sm:gap-4 sm:px-6 sm:py-4 sm:text-base">
        <UserRound size={20} className="mx-1.5 shrink-0 text-[var(--signal)] sm:mx-2.5" aria-hidden="true" />
        <span>Сотрудник может подключиться к диалогу в любой момент</span>
      </div>
    </div>
  );
}
