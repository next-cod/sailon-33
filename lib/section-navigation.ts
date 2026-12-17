import type { MouseEvent } from "react";

let cancelTravel: (() => void) | undefined;

// Use the same header clearance as direct fragment links, including anchors
// inside the scaled desktop canvas. The logo always returns to the page origin.
function destination(target: HTMLElement) {
  if (target.id === "top") return 0;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const y = window.scrollY + target.getBoundingClientRect().top - margin;
  return Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
}

export function navigateToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = event.currentTarget.hash;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  event.preventDefault();
  cancelTravel?.();
  window.history.replaceState(window.history.state, "", hash);
  const start = window.scrollY;
  const distance = destination(target) - start;
  if (Math.abs(distance) < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: start + distance, behavior: "instant" });
    return;
  }

  // Use consistent timing for the menu in every browser. Manual input wins.
  const duration = Math.min(720, 280 + 4 * Math.sqrt(Math.abs(distance)));
  const width = window.innerWidth;
  const controller = new AbortController();
  let frame = 0;
  let previous: number | undefined;
  let elapsed = 0;
  function stop() {
    cancelAnimationFrame(frame);
    controller.abort();
    cancelTravel = undefined;
  }
  cancelTravel = stop;
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange", "pagehide"]) {
    window.addEventListener(type, stop, { passive: true, signal: controller.signal });
  }

  const tick = (now: number) => {
    if (!target.isConnected || window.innerWidth !== width) return stop();
    // A slow paint should not skip half the page on the following frame.
    elapsed += Math.min(60, now - (previous ?? now));
    previous = now;
    const t = Math.min(1, elapsed / duration);
    const eased = t * t * (3 - 2 * t);
    const top = t === 1 ? destination(target) : start + distance * eased;
    window.scrollTo({ top, behavior: "instant" });
    if (t === 1) stop();
    else frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}
