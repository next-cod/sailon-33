import { widgetEmbedId, widgetOrigin } from "@/config/widget";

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
      .sw-root { font-family: "Tilda Sans", Arial, sans-serif; }
      @media (width < 768px) {
        .sw-root .sw-window {
          position: fixed;
          top: max(12px, env(safe-area-inset-top)) !important;
          inset-inline: 12px !important;
          min-width: 0 !important;
          min-height: 0 !important;
          width: auto !important;
          max-width: calc(100vw - 24px) !important;
          height: min(543px, calc(var(--sw-vvh, 100dvh) - max(12px, env(safe-area-inset-top)) - max(12px, env(safe-area-inset-bottom))));
          max-height: none;
          border-radius: 20px;
          --sw-chat-bg: #edf2eb;
          --sw-bot-bubble: white;
          --sw-user-bubble: #184538;
          --sw-user-text: white;
          --sw-input-area-bg: #fafaf7;
          --sw-input-bg: white;
        }
        .sw-header { background: #fafaf7; color: #151917; }
        .sw-header-text, .sw-header-close { color: #151917; }
        .sw-header-close { width: 44px; height: 44px; background: #edf2eb; border-radius: 50%; }
        .sw-header-name, .sw-input, .sw-msg-content { font-size: 16px; }
        .sw-input { min-width: 0; border: 1px solid #cbd7ce; }
        .sw-window button { font-family: inherit; }
        .sw-send-btn { background: #77d65b; color: #0a241d; border-radius: 12px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .sw-window { animation: none; }
      }
    `;
    shadow.appendChild(style);
  }

  return { api, shadow };
}

// Only the embedded bot's legacy welcome notice links to the VK group policy.
// Keep links in user messages, later replies and future CRM notices intact.
export function syncChatLegalLinks(shadow: ShadowRoot) {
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
    note.replaceChildren("Подробнее об обработке данных — в ", privacy, " и ", consent, ".");
  }
}
