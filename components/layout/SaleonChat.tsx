"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, X } from "lucide-react";
import { MobileCta } from "./MobileCta";
import { siteLinks } from "@/config/links";
import { loadSaleonWidget } from "./saleonWidget";

const ChatContext = createContext({ openChat: () => {}, chatOpen: false });

export function useSaleonChat() {
  return useContext(ChatContext);
}

export function SaleonChat({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"closed" | "loading" | "open" | "unavailable">("closed");
  const opener = useRef<HTMLElement | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const errorDialog = useRef<HTMLDialogElement>(null);
  const widget = useRef<Awaited<ReturnType<typeof loadSaleonWidget>>>(null);

  const openChat = useCallback(() => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState("loading");
  }, []);

  const finishClose = useCallback(() => {
    setState("closed");
    requestAnimationFrame(() => {
      if (document.querySelector('[aria-modal="true"], dialog[open]')) return;
      const target = opener.current?.isConnected ? opener.current : launcher.current;
      target?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    let active = true;
    void loadSaleonWidget().then((result) => {
      if (active) widget.current = result;
    });
    return () => {
      active = false;
      widget.current?.api.close();
    };
  }, []);

  useEffect(() => {
    if (state === "unavailable") errorDialog.current?.showModal();
    if (state !== "loading") return;
    let cancelled = false;
    let observer: MutationObserver | undefined;
    const fail = () => {
      if (cancelled) return;
      widget.current?.api.close();
      setState("unavailable");
    };
    const timer = window.setTimeout(fail, 10000);
    void loadSaleonWidget().then((result) => {
      if (cancelled) return;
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
      cancelled = true;
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [state]);

  useEffect(() => {
    const shadow = widget.current?.shadow;
    if (state !== "open" || !shadow) return;
    let closeFrame = 0;
    const detectClose = () => {
      if (shadow.querySelector(".sw-window") || closeFrame) return;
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
          <MessageCircle strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={errorDialog} className="chat-unavailable" onClose={finishClose} aria-labelledby="chat-error">
        <button type="button" aria-label="Закрыть" onClick={() => errorDialog.current?.close()}><X size={20} /></button>
        <strong id="chat-error">Чат временно недоступен</strong>
        <a href={siteLinks.contact}>Связаться с командой</a>
      </dialog>
    </ChatContext.Provider>
  );
}
