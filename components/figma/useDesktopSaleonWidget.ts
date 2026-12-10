"use client";

import { useCallback, useEffect } from "react";

type SaleonWidgetApi = {
  init(options: { apiKey: string }): void;
  open(): void;
  close(): void;
};

type SaleonWidgetWindow = Window & { SaleonWidget?: SaleonWidgetApi };

const widgetScriptUrl = "https://widget.saleonbot.ru/widget.js?v=20261016-controls";
// The public embed identifier from saleonbot.ru.
const widgetEmbedId = "7cfda9a9-6ac9-454a-b68f-b414065c2032";
const widgetRootId = "saleon-widget-root";
const launcherStyleId = "saleon-custom-launcher-style";

let widgetLoad: Promise<SaleonWidgetApi | null> | undefined;

function getWidgetApi() {
  return (window as SaleonWidgetWindow).SaleonWidget;
}

function loadWidget() {
  const api = getWidgetApi();
  if (api) return Promise.resolve(api);

  if (!widgetLoad) {
    widgetLoad = new Promise((resolve) => {
      const script = document.createElement("script");
      const onUnavailable = () => {
        script.remove();
        widgetLoad = undefined;
        resolve(null);
      };

      script.async = true;
      script.src = widgetScriptUrl;
      script.addEventListener("load", () => {
        const loadedApi = getWidgetApi();
        if (loadedApi) resolve(loadedApi);
        else onUnavailable();
      }, { once: true });
      script.addEventListener("error", onUnavailable, { once: true });
      document.head.appendChild(script);
    });
  }

  return widgetLoad;
}

function showWidget(api: SaleonWidgetApi) {
  api.init({ apiKey: widgetEmbedId });
  const host = document.getElementById(widgetRootId);
  const shadow = host?.shadowRoot;
  if (!host || !shadow) return;

  if (!shadow.getElementById(launcherStyleId)) {
    const style = document.createElement("style");
    style.id = launcherStyleId;
    style.textContent = ".sw-bubble { display: none !important; }";
    shadow.appendChild(style);
  }

  host.hidden = false;
}

export function useDesktopSaleonWidget(active: boolean) {
  useEffect(() => {
    if (!active) return;
    let activeEffect = true;

    void loadWidget().then((api) => {
      if (activeEffect && api) showWidget(api);
    }).catch(() => {
      const host = document.getElementById(widgetRootId);
      if (activeEffect && host) host.hidden = true;
    });

    return () => {
      activeEffect = false;
      const host = document.getElementById(widgetRootId);
      if (host) {
        host.hidden = true;
        getWidgetApi()?.close();
      }
    };
  }, [active]);

  return useCallback(() => {
    if (!active) return false;
    const api = getWidgetApi();
    const host = document.getElementById(widgetRootId);
    if (!api || !host?.shadowRoot || host.hidden) return false;

    try {
      api.open();
      return true;
    } catch {
      return false;
    }
  }, [active]);
}
