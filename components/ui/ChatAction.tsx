import { SaleonChatIcon } from "./SaleonChatIcon";
import { useSaleonChat } from "@/components/layout/SaleonChat";

export function ChatAction({ className }: { className?: string }) {
  const { openChat } = useSaleonChat();
  return (
    <button className={className} type="button" aria-haspopup="dialog" onClick={openChat}>
      <span className="chat-action-avatar" aria-hidden="true"><SaleonChatIcon /></span>
      <span>Поговорить<br /> с ботом</span>
    </button>
  );
}
