import { HeroConversation } from "./HeroConversation";
import { SaleonChatIcon } from "@/components/ui/SaleonChatIcon";

export function HeroConsole() {
  return (
    <div className="conversation-preview">
      <div className="sample-chat">
        <div className="sample-head">
          <span className="client-initial" aria-hidden="true">К</span>
          <strong>Клиент</strong>
          <span className="sample-status"><SaleonChatIcon />Отвечает AI-бот</span>
        </div>
        <HeroConversation />
      </div>
    </div>
  );
}
