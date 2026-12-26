"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { SaleonChatIcon } from "@/components/ui/SaleonChatIcon";
import { MobileCta } from "./MobileCta";
import { siteLinks } from "@/config/links";
import { trackMarketingEvent } from "@/lib/analytics";
import { loadSaleonWidget, syncChatWelcome } from "./saleonWidget";
import "./chat-dialog.css";

const ChatContext = createContext({ openChat: () => {}, chatOpen: false });

export function useSaleonChat() {
  return useContext(ChatContext);
}

export function SaleonChat({ children }: { children: ReactNode }) {
  const [pastHero, setPastHero] = useState(false);
  const [state, setState] = useState<"closed" | "consent" | "loading" | "open" | "unavailable">("closed");
  const consentDialog = useRef<HTMLDialogElement>(null);
  const consentGranted = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const returnY = useRef(0);
  const launcher = useRef<HTMLButtonElement>(null);
  const errorDialog = useRef<HTMLDialogElement>(null);
  const widget = useRef<Awaited<ReturnType<typeof loadSaleonWidget>>>(null);

  useEffect(() => {
    const hero = document.querySelector(".hero-copy");
    const header = document.querySelector(".responsive-header");
    if (!hero || !header) return;

    // Only the phone layout waits for the main actions to pass behind the header.
    let observer: IntersectionObserver;
    const observeHero = () => {
      observer?.disconnect();
      const top = header.getBoundingClientRect().height;
      observer = new IntersectionObserver(([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= top);
      }, { rootMargin: `-${top}px 0px 0px` });
      observer.observe(hero);
    };
    const resize = new ResizeObserver(observeHero);
    resize.observe(header);
    return () => {
      resize.disconnect();
      observer?.disconnect();
    };
  }, []);

  const openChat = useCallback(() => {
    returnY.current = window.scrollY;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState(consentGranted.current ? "loading" : "consent");
  }, []);

  const finishClose = useCallback(() => {
    setState("closed");
    requestAnimationFrame(() => {
      if (document.querySelector('[aria-modal="true"], dialog[open]')) return;
      // Releasing the scrollbar gutter can shift an anchored section on desktop.
      if (window.scrollY !== returnY.current) {
        window.scrollTo({ top: returnY.current, behavior: "instant" });
      }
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
    const dialog = consentDialog.current;
    const cached = widget.current?.shadow.host.isConnected ? widget.current : null;
    if (dialog && !dialog.open && !cached?.shadow.querySelector(".sw-bubble")) {
      dialog.returnValue = "";
      dialog.showModal();
    }
    const controller = new AbortController();
    const { signal } = controller;
    // A native dialog closes before its close event reaches React.
    const withDialog = dialog?.open;
    const cancelled = () => signal.aborted || (withDialog && !dialog?.open);
    let observer: MutationObserver | undefined;
    const fail = () => {
      if (cancelled()) return;
      controller.abort();
      observer?.disconnect();
      widget.current?.api.close();
      dialog?.close("done");
      setState("unavailable");
    };
    const timer = window.setTimeout(fail, 10000);
    // Keep using the API that owns this window even if an older script finishes late.
    const loading = cached ? Promise.resolve(cached) : loadSaleonWidget(signal);
    void loading.then((result) => {
      if (cancelled()) return;
      if (!result) return fail();
      widget.current = result;
      const { api, shadow } = result;
      const show = () => {
        if (cancelled()) return;
        const panel = shadow.querySelector<HTMLElement>(".sw-window");
        if (panel) {
          window.clearTimeout(timer);
          observer?.disconnect();
          dialog?.close("done");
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
        syncChatWelcome(shadow);
        return;
      }
      // On phones the widget fixes the body, which resets scrollY to zero.
      // Wait for the widget to release it, then restore before the next paint.
      if (closeFrame || document.body.style.position === "fixed") return;
      if (window.scrollY !== returnY.current) {
        window.scrollTo({ top: returnY.current, behavior: "instant" });
      }
      closeFrame = requestAnimationFrame(finishClose);
    };
    const observer = new MutationObserver(detectClose);
    observer.observe(shadow, { childList: true, subtree: true });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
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
      <div className="responsive-action-dock" data-past-hero={pastHero ? "" : undefined}
        hidden={state === "open" || state === "unavailable"}>
        <MobileCta />
        <button ref={launcher} type="button" className="saleon-chat-launcher" aria-haspopup="dialog"
          aria-label="Поговорить с ботом" aria-busy={state === "loading"} onClick={openChat}>
          <span className="saleon-chat-launcher__label">Поговорить с ботом</span>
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
          if (event.currentTarget.returnValue === "done") return;
          if (state === "loading") widget.current?.api.close();
          finishClose();
        }}
      >
        <form onSubmit={(event) => {
          event.preventDefault();
          consentGranted.current = true;
          setState("loading");
        }}>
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
          <button className="chat-consent__accept" type="submit" disabled={state === "loading"}>
            <span role="status">{state === "loading" ? "Открываем чат…" : "Дать согласие и открыть чат"}</span>
          </button>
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
