"use client";

import { useLayoutEffect, useRef } from "react";
import { isSectionNavigationActive } from "./section-navigation";

// Match the same content across the artboard and the responsive layout.
// A document-wide scroll percentage would drift when a pin is added/removed.
const sections = [
  "#capabilities", "#how", "#journey", ".character-section, [data-block=character]",
  "#control", "#automation", "#demo", ".benefits-section, [data-block=benefits]",
  ".channels-section, [data-block=channels]", "#pricing", "#custom", "#team",
  "#faq", ".final-cta-section, [data-block=final]", "footer",
];

function readStops() {
  const offset = document.querySelector(".sticky-site-header") ? 68 : document.querySelector(".responsive-header")?.clientHeight ?? 76;
  const stops = [{ y: 0, pin: 0 }];
  for (const selector of sections) {
    const node = document.querySelector(selector);
    const track = node?.querySelector<HTMLElement>(".pinned-track[data-pinned]");
    const pin = parseFloat(track?.style.getPropertyValue("--stack-travel") || "0");
    const y = track ? track.getBoundingClientRect().top + scrollY - parseFloat(track.style.getPropertyValue("--stack-top"))
      : node ? node.getBoundingClientRect().top + scrollY - offset : stops.at(-1)!.y;
    stops.push({ y, pin });
  }
  return stops;
}

type Position = { index: number; inPin: boolean; fraction: number };

export function useLandingPosition(desktop: boolean) {
  const cursor = useRef<Position | null>(null);
  useLayoutEffect(() => {
    const wide = matchMedia("(min-width: 1360px)");
    let width = innerWidth;
    let pending = 0;
    let restoredAt: number | null = null;
    let stops = readStops();

    function remember() {
      if (pending || width !== innerWidth || wide.matches !== desktop) return;
      const y = scrollY;
      // Zooming out can collapse the pin or clamp the view to the page end.
      // Keep the original step until the visitor actually scrolls again.
      if (restoredAt !== null && Math.abs(y - restoredAt) < 1) return;
      restoredAt = null;
      let index = 0;
      while (index + 1 < stops.length && stops[index + 1].y <= y + 1) index++;
      const stop = stops[index];
      const inPin = stop.pin > 0 && y <= stop.y + stop.pin;
      const start = stop.y + (inPin ? 0 : stop.pin);
      const end = inPin ? stop.y + stop.pin : stops[index + 1]?.y ?? document.documentElement.scrollHeight;
      cursor.current = { index, inPin, fraction: Math.max(0, (y - start) / Math.max(1, end - start)) };
    }

    function restore() {
      pending = 0;
      if (wide.matches !== desktop) return;
      width = innerWidth;
      stops = readStops();
      if (cursor.current && !isSectionNavigationActive()) {
        const { index, inPin, fraction } = cursor.current;
        const stop = stops[index];
        const from = stop.y + (inPin ? 0 : stop.pin);
        const to = inPin ? stop.y + stop.pin : stops[index + 1]?.y ?? document.documentElement.scrollHeight;
        window.scrollTo({ top: from + (to - from) * fraction, behavior: "instant" });
        restoredAt = window.scrollY;
      } else {
        remember();
      }
    }

    function onResize() {
      if (pending) cancelAnimationFrame(pending);
      if (innerWidth === width) {
        pending = 0;
        stops = readStops();
        return;
      }
      // Allow the canvas scale and the sticky stages to finish measuring first.
      pending = requestAnimationFrame(() => { pending = requestAnimationFrame(restore); });
    }

    restore();
    const observer = new ResizeObserver(() => {
      if (!pending && innerWidth === width) stops = readStops();
    });
    observer.observe(document.body);
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", remember);
      window.removeEventListener("resize", onResize);
    };
  }, [desktop]);
}
