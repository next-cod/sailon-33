import type { MouseEvent } from "react";

let cancelTravel: (() => void) | undefined;

// Mounting a different layout must not treat a menu click as a new deep link.
export function isSectionNavigationActive() {
  return cancelTravel !== undefined;
}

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
  const id = hash.slice(1);
  const target = document.getElementById(id);
  if (!target) return;

  event.preventDefault();
  cancelTravel?.();
  window.history.replaceState(window.history.state, "", hash);
  let start = window.scrollY;
  let end = destination(target);
  if (Math.abs(end - start) < 2) {
    window.scrollTo({ top: end, behavior: "instant" });
    return;
  }

  // Keep the direction visible for explicit link clicks, including on Windows
  // with animation effects disabled. Other motion preferences stay untouched.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const screens = Math.abs(end - start) / Math.max(1, window.innerHeight);
  let duration = reduced
    ? Math.min(800, 340 + 130 * Math.sqrt(screens))
    : Math.min(1050, 420 + 185 * Math.sqrt(screens));
  const controller = new AbortController();
  let anchor = target;
  let remeasure = false;
  let frame = 0;
  let previous: number | undefined;
  let elapsed = 0;
  function stop() {
    cancelAnimationFrame(frame);
    controller.abort();
    document.documentElement.removeAttribute("data-section-travel");
    cancelTravel = undefined;
  }
  cancelTravel = stop;
  document.documentElement.setAttribute("data-section-travel", "");
  window.addEventListener("resize", () => { remeasure = true; }, { signal: controller.signal });
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange", "pagehide"]) {
    window.addEventListener(type, stop, { passive: true, signal: controller.signal });
  }

  const tick = (now: number) => {
    // A slow paint should not skip half the page on the following frame.
    elapsed += Math.min(duration * .085, now - (previous ?? now));
    previous = now;
    if (remeasure || !anchor.isConnected || elapsed >= duration) {
      const current = document.getElementById(id);
      if (!current) return stop();
      const nextEnd = destination(current);
      if (Math.abs(nextEnd - end) > 2) {
        // Continue from the visible position after a canvas swap or reflow.
        start = window.scrollY;
        duration = Math.max(360, duration - elapsed);
        elapsed = 0;
      }
      anchor = current;
      end = nextEnd;
      remeasure = false;
    }
    const t = Math.min(1, elapsed / duration);
    const eased = t * t * (3 - 2 * t);
    const top = start + (end - start) * eased;
    window.scrollTo({ top, behavior: "instant" });
    if (t === 1) stop();
    else frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}
