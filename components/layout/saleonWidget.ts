import { widgetEmbedId, widgetOrigin } from "@/config/widget";
import { preconnect } from "react-dom";

type SaleonWidgetApi = {
  init(options: { apiKey: string }): void;
  open(): void;
  close(): void;
};

type SaleonWidgetWindow = Window & { SaleonWidget?: SaleonWidgetApi };

const widgetScriptUrl = `${widgetOrigin}/widget.js?v=20261016-controls`;
const widgetRootId = "saleon-widget-root";
const launcherStyleId = "saleon-custom-launcher-style";

let attempt = 0;

function getWidgetApi() {
  const api = (window as SaleonWidgetWindow).SaleonWidget;
  return api && typeof api.init === "function" && typeof api.open === "function" && typeof api.close === "function"
    ? api : null;
}

function loadWidget(signal: AbortSignal) {
  const api = getWidgetApi();
  if (api) return Promise.resolve(api);

  // SaleonChat owns one loading attempt at a time. A retry must not wait on a stalled request.
  return new Promise<SaleonWidgetApi | null>((resolve) => {
    const script = document.createElement("script");
    const finish = (loaded: SaleonWidgetApi | null) => {
      signal.removeEventListener("abort", cancel);
      script.onload = script.onerror = null;
      if (!loaded) script.remove();
      resolve(loaded);
    };
    const cancel = () => finish(null);
    signal.addEventListener("abort", cancel, { once: true });
    script.async = true;
    script.fetchPriority = "high";
    script.src = attempt ? `${widgetScriptUrl}&retry=${attempt}` : widgetScriptUrl;
    attempt++;
    script.onload = () => finish(getWidgetApi());
    script.onerror = cancel;
    document.head.appendChild(script);
  });
}

export async function loadSaleonWidget(signal: AbortSignal) {
  if (signal.aborted) return null;
  // The embedded script needs persistent storage to initialize its session.
  try {
    window.localStorage.getItem(`saleon_session_${widgetEmbedId}`);
  } catch {
    return null;
  }
  // Only after consent, overlap the API handshake with the widget download.
  preconnect("https://webapi.saleonbot.ru", { crossOrigin: "anonymous" });
  const api = await loadWidget(signal);
  if (!api || signal.aborted) return null;
  if (!document.getElementById(widgetRootId)) {
    try {
      api.init({ apiKey: widgetEmbedId });
    } catch {
      return null;
    }
  }
  const host = document.getElementById(widgetRootId);
  const shadow = host?.shadowRoot;
  if (!host || !shadow) return null;

  if (!shadow.getElementById(launcherStyleId)) {
    const style = document.createElement("style");
    style.id = launcherStyleId;
    style.textContent = `
      .sw-bubble { display: none !important; }
      .sw-root {
        font-family: "Tilda Sans", Arial, sans-serif;
        color: var(--forest-deep, #0c3027);
      }
      .sw-root .sw-window {
        --sw-chat-bg: var(--cream, #edf4ef);
        --sw-input-area-bg: var(--sw-chat-bg);
        --sw-input-bg: white;
        --sw-input-text: var(--forest-deep, #0c3027);
        --sw-placeholder: var(--muted, #4a6058);
        --sw-bot-bubble: white;
        --sw-bot-text: var(--forest-deep, #0c3027);
        --sw-user-bubble: var(--forest-deep, #0c3027);
        --sw-user-text: white;
        --sw-admin-bubble: white;
        --sw-admin-text: var(--forest-deep, #0c3027);
        --sw-link-bot: var(--leaf, #167556);
        --sw-link-user: var(--signal, #adf274);
        --sw-secondary-text: var(--muted, #4a6058);
        border-radius: 24px;
        box-shadow: var(--overlay-shadow, 0 20px 72px rgb(10 36 29 / 18%));
      }
      .sw-window .sw-header { background: var(--sw-chat-bg); }
      .sw-header-text { color: var(--sw-bot-text); }
      .sw-header-info, .sw-header-text { min-width: 0; overflow-wrap: anywhere; }
      .sw-header-status { color: var(--sw-secondary-text); opacity: 1; font-size: 13px; }
      .sw-header-avatar-placeholder {
        background: center / contain no-repeat url("/saleon-mark.svg");
        border-radius: 0;
      }
      .sw-header-avatar-placeholder svg { display: none; }
      .sw-header-close {
        width: 44px;
        height: 44px;
        flex-shrink: 0;
        color: var(--sw-bot-text);
        background: white;
      }
      .sw-header-name, .sw-input, .sw-msg-content { font-size: 16px; }
      .sw-msg-bubble:not(.sw-msg-bubble--media) { padding: 10px; }
      .sw-msg-user .sw-msg-bubble { --sw-secondary-text: #edf4ef; border: 0; }
      .sw-messages { min-height: 0; overscroll-behavior: contain; }
      .sw-input-area, .sw-input { border: 0; }
      .sw-input-wrap { padding: 12px; gap: 8px; }
      .sw-input { min-width: 0; height: 44px; border-radius: 12px; }
      .sw-window button { font-family: inherit; }
      .sw-window .sw-header-close:hover { background: var(--line, #d7e3db); }
      .sw-attach-btn, .sw-send-btn { width: 44px; height: 44px; border-radius: var(--control-radius, 14px); }
      .sw-attach-btn { background: white; color: var(--sw-bot-text); }
      .sw-send-btn { background: var(--signal, #adf274); color: var(--sw-bot-text); }
      .sw-send-btn svg { stroke: currentColor; }
      .sw-root :is(a, button, [role="link"], [role="button"]),
      .sw-root :is(a, button, [role="link"], [role="button"]) * {
        text-decoration: none !important;
      }
      .sw-root .sw-msg-content a { font-weight: 600; transition: opacity 180ms ease; }
      .sw-root .sw-msg-content a:is(:hover, :active) { opacity: .84; }
      .sw-window :is(button, input, a):focus-visible {
        outline: 2px solid var(--leaf, #167556);
        outline-offset: 2px;
      }
      @media (width < 768px) {
        .sw-root .sw-window {
          --edge: var(--mobile-gutter, clamp(20px, 6.15vw, 32px));
          --top: max(16px, env(safe-area-inset-top));
          --bottom: max(16px, env(safe-area-inset-bottom));
          position: fixed;
          top: var(--top) !important;
          left: max(var(--edge), env(safe-area-inset-left)) !important;
          right: max(var(--edge), env(safe-area-inset-right)) !important;
          bottom: auto !important;
          min-width: 0 !important;
          min-height: 0 !important;
          width: auto !important;
          max-width: none !important;
          /* The widget updates --sw-vvh as the phone keyboard opens and closes. */
          height: calc(var(--sw-vvh, 100dvh) - var(--top) - var(--bottom));
          max-height: none;
        }
      }
      @media (width < 360px), (height < 450px) {
        .sw-header { padding: 8px 12px; }
        .sw-input-wrap { padding: 8px; gap: 6px; }
        .sw-input { padding-inline: 8px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .sw-window { animation: none; }
      }
    `;
    shadow.appendChild(style);
  }

  return { api, shadow };
}

export function syncChatWelcome(shadow: ShadowRoot) {
  // The greeting comes from the widget after it opens. Keep messages and HTML intact.
  const greeting = shadow.querySelector(".sw-messages .sw-msg-content--html");
  if (greeting && !greeting.closest(".sw-msg-user") && greeting.textContent?.trimStart().startsWith("Привет! Я Сэйлон")) {
    for (const node of greeting.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue) continue;
      const text = node.nodeValue.replaceAll("\u2014", "–").replace(/\s*\u00b7\s*/g, ", ");
      if (text !== node.nodeValue) node.nodeValue = text;
    }
  }

  // Only the embedded bot's legacy welcome notice links to the VK group policy.
  const legacy = "https://crm.saleonbot.ru/legal/";
  const id = "24063c09-2ba8-4436-a30e-f635f689dde1";
  for (const note of shadow.querySelectorAll(".sw-msg-content--html > i")) {
    if (!note.textContent?.trim().startsWith("Продолжая общение с ботом")) continue;
    const privacy = note.querySelector<HTMLAnchorElement>(`a[href="${legacy}privacy-policy/${id}"]`);
    const consent = note.querySelector<HTMLAnchorElement>(`a[href="${legacy}consent/${id}"]`);
    if (!privacy || !consent) continue;
    privacy.href = "/legal/privacy";
    consent.href = "/legal/consent";
    for (const link of [privacy, consent]) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    privacy.textContent = "политике";
    consent.textContent = "согласии";
    note.replaceChildren("Подробнее об обработке данных – в ", privacy, " и ", consent, ".");
  }
}
