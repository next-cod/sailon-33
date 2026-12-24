"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { SaleonChatIcon } from "@/components/ui/SaleonChatIcon";
import { MobileCta } from "./MobileCta";
import { siteLinks } from "@/config/links";
import { trackMarketingEvent } from "@/lib/analytics";
import { loadSaleonWidget, syncChatLegalLinks } from "./saleonWidget";
import "./chat-dialog.css";

const ChatContext = createContext({ openChat: () => {}, chatOpen: false });

export function useSaleonChat() {
  return useContext(ChatContext);
}

export function SaleonChat({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"closed" | "consent" | "loading" | "open" | "unavailable">("closed");
  const consentDialog = useRef<HTMLDialogElement>(null);
  const consentGranted = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const errorDialog = useRef<HTMLDialogElement>(null);
  const widget = useRef<Awaited<ReturnType<typeof loadSaleonWidget>>>(null);

  const openChat = useCallback(() => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState(consentGranted.current ? "loading" : "consent");
  }, []);

  const finishClose = useCallback(() => {
    setState("closed");
    requestAnimationFrame(() => {
      if (document.querySelector('[aria-modal="true"], dialog[open]')) return;
      const target = opener.current?.isConnected ? opener.current : launcher.current;
      target?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => () => {
    widget.current?.api.close();
  }, []);

  useEffect(() => {
    if (state === "consent" && consentDialog.current) {
      consentDialog.current.returnValue = "";
      consentDialog.current.showModal();
    }
    if (state === "unavailable") errorDialog.current?.showModal();
    if (state !== "loading") return;
    const controller = new AbortController();
    const { signal } = controller;
    let observer: MutationObserver | undefined;
    const fail = () => {
      if (signal.aborted) return;
      controller.abort();
      observer?.disconnect();
      widget.current?.api.close();
      setState("unavailable");
    };
    const timer = window.setTimeout(fail, 10000);
    // Keep using the API that owns this window even if an older script finishes late.
    const loading = widget.current?.shadow.host.isConnected
      ? Promise.resolve(widget.current)
      : loadSaleonWidget(signal);
    void loading.then((result) => {
      if (signal.aborted) return;
      if (!result) return fail();
      widget.current = result;
      const { api, shadow } = result;
      const show = () => {
        const panel = shadow.querySelector<HTMLElement>(".sw-window");
        if (panel) {
          panel.setAttribute("role", "dialog");
          panel.setAttribute("aria-label", "Сэйлон");
          shadow.querySelector<HTMLButtonElement>(".sw-header-close")?.focus({ preventScroll: true });
          setState("open");
        } else if (shadow.querySelector(".sw-bubble")) {
          api.open();
        }
      };
      observer = new MutationObserver(show);
      observer.observe(shadow, { childList: true, subtree: true });
      show();
    }).catch(fail);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [state]);

  useEffect(() => {
    const shadow = widget.current?.shadow;
    if (state !== "open" || !shadow) return;
    trackMarketingEvent("chat_open");
    let closeFrame = 0;
    const detectClose = () => {
      if (shadow.querySelector(".sw-window")) {
        syncChatLegalLinks(shadow);
        return;
      }
      if (closeFrame) return;
      // The widget restores the page scroll position just after removing its window.
      closeFrame = requestAnimationFrame(() => {
        closeFrame = requestAnimationFrame(finishClose);
      });
    };
    const observer = new MutationObserver(detectClose);
    observer.observe(shadow, { childList: true, subtree: true });
    detectClose();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !shadow.querySelector(".sw-lightbox")) widget.current?.api.close();
    };
    document.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(closeFrame);
      observer.disconnect();
      document.removeEventListener("keydown", escape);
    };
  }, [state, finishClose]);

  return (
    <ChatContext.Provider value={{ openChat, chatOpen: state !== "closed" }}>
      {children}
      {state === "open" && <div className="responsive-chat-backdrop" onClick={() => widget.current?.api.close()} aria-hidden="true" />}
      <div className="responsive-action-dock" hidden={state === "open" || state === "unavailable"}>
        <MobileCta />
        <button ref={launcher} type="button" className="saleon-chat-launcher" aria-haspopup="dialog"
          aria-label="Поразговаривать с ботом" aria-busy={state === "loading"} onClick={openChat}>
          <SaleonChatIcon />
        </button>
      </div>
      <dialog
        ref={consentDialog}
        className="chat-consent"
        aria-labelledby="chat-consent-title"
        aria-describedby="chat-consent-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={(event) => {
          if (event.currentTarget.returnValue !== "allow") return finishClose();
          consentGranted.current = true;
          setState("loading");
        }}
      >
        <form method="dialog">
          <button type="button" className="chat-consent__close" aria-label="Закрыть" onClick={() => consentDialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
          <h2 id="chat-consent-title">Чат с Сэйлоном</h2>
          <p id="chat-consent-description">
            Для чата нужно ваше{" "}
            <a href="/legal/consent" target="_blank" rel="noopener noreferrer">согласие на обработку персональных данных</a>.
          </p>
          <div className="chat-consent__links">
            <a href={siteLinks.privacy} target="_blank" rel="noopener noreferrer">Политика обработки</a>
            <a href="/legal/cookies" target="_blank" rel="noopener noreferrer">Файлы cookie</a>
          </div>
          <button className="chat-consent__accept" value="allow" type="submit">Дать согласие и открыть чат</button>
          <a className="chat-consent__other" href={siteLinks.contact}>Другие способы связи</a>
        </form>
      </dialog>
      <dialog ref={errorDialog} className="chat-unavailable" onClose={finishClose} aria-labelledby="chat-error">
        <button type="button" aria-label="Закрыть" onClick={() => errorDialog.current?.close()}><X size={20} /></button>
        <strong id="chat-error">Чат временно недоступен</strong>
        <a href={siteLinks.contact}>Связаться с командой</a>
      </dialog>
    </ChatContext.Provider>
  );
}
