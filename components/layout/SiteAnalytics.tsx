"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { metrikaId } from "@/config/metrika";
import { marketingEvents } from "@/lib/analytics";
import "./site-analytics.css";

type Choice = "allow" | "deny";
type Metrika = {
  (id: number, command: string, ...args: unknown[]): void;
  a?: unknown[][];
  l?: number;
};
declare global {
  interface Window { ym?: Metrika }
}

const key = "saleon-metrika-v1-" + metrikaId;
const lifetime = 180 * 86400000;
let temporary: Choice | undefined;

function readChoice(): Choice | null {
  if (temporary) return temporary;
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    if (value && (value.choice === "allow" || value.choice === "deny") &&
        Number.isFinite(value.time) && value.time <= Date.now() && Date.now() - value.time < lifetime) {
      return value.choice;
    }
  } catch { /* No analytics if storage is unavailable or malformed. */ }
  return null;
}

function choose(choice: Choice) {
  try {
    localStorage.setItem(key, JSON.stringify({ choice, time: Date.now() }));
    temporary = undefined;
  } catch {
    // Respect the decision for this page even with blocked storage.
    temporary = choice;
    try { localStorage.removeItem(key); } catch { /* Storage is blocked. */ }
  }
  window.dispatchEvent(new Event(key));
}

function subscribe(update: () => void) {
  window.addEventListener(key, update);
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
  };
}

function useChoice() {
  return useSyncExternalStore(subscribe, readChoice, () => undefined);
}

let tag: Promise<void> | undefined;
function loadTag() {
  return tag ??= new Promise<void>((resolve, reject) => {
    // The standard tag discovers the ym command queue when it executes.
    // Wait for onload before init so a withdrawal can cancel a slow load.
    if (!window.ym) {
      const queue: Metrika = (...args) => { (queue.a ??= []).push(args); };
      queue.l = Date.now();
      window.ym = queue;
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    script.referrerPolicy = "no-referrer";
    script.onload = () => resolve();
    script.onerror = () => {
      tag = undefined;
      script.remove();
      reject();
    };
    document.head.append(script);
  });
}

function Counter({ path }: { path: string }) {
  useEffect(() => {
    let disposed = false;
    let active = false;
    const goal = (event: Event) => {
      const name = (event as CustomEvent).detail?.event;
      if (marketingEvents.includes(name) && readChoice() === "allow") {
        window.ym?.(metrikaId, "reachGoal", name);
      }
    };
    void loadTag().then(() => {
      if (disposed || !window.ym || readChoice() !== "allow") return;
      window.ym(metrikaId, "init", {
        defer: true, webvisor: false, clickmap: false, trackLinks: false, trackHash: false,
      });
      active = true;
      window.addEventListener("seylon:marketing", goal);
    }).catch(() => { /* An ad blocker must not break navigation. */ });
    return () => {
      disposed = true;
      window.removeEventListener("seylon:marketing", goal);
      if (active) window.ym?.(metrikaId, "destruct");
    };
  }, []);

  useEffect(() => {
    let current = true;
    // Ignore fragments, query strings, and pages left while the tag loaded.
    void loadTag().then(() => {
      if (current && readChoice() === "allow") {
        window.ym?.(metrikaId, "hit", location.origin + path, { referer: "" });
      }
    }).catch(() => {});
    return () => { current = false; };
  }, [path]);
  return null;
}

function Options({ choice }: { choice: Choice | null }) {
  return (
    <aside className="analytics-choice" aria-label="Настройки аналитики">
      <strong aria-live="polite">
        {choice === null ? "Разрешить аналитику?" : choice === "allow" ? "Аналитика включена" : "Аналитика отключена"}
      </strong>
      <p>Яндекс Метрика использует cookie и технические данные, чтобы мы видели, какие страницы и кнопки полезны.{" "}
        <Link href="/legal/cookies#analytics">Подробнее</Link>
      </p>
      <div>
        {choice !== "allow" && <button type="button" onClick={() => choose("allow")}>Разрешить</button>}
        {choice !== "deny" && <button type="button" onClick={() => choose("deny")}>{choice ? "Отключить" : "Отказаться"}</button>}
      </div>
    </aside>
  );
}

export function AnalyticsSettings() {
  const choice = useChoice();
  return choice === undefined ? null : <Options choice={choice} />;
}

export function SiteAnalytics({ paths }: { paths: string[] }) {
  const path = usePathname();
  const choice = useChoice();
  if (!paths.includes(path) || choice === undefined) return null;
  if (choice === "allow") return <Counter path={path} />;
  if (choice === "deny" || path === "/legal/cookies") return null;
  return <div className="analytics-prompt"><Options choice={null} /></div>;
}
