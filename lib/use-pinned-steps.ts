"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { isSectionNavigationActive } from "./section-navigation";

// Same breakpoint as feature-mobile.css. Phones always use document flow.
const compactLayout = "(width < 768px), (width < 960px) and (height <= 500px)";

export function usePinnedSteps(count: number) {
  const stageRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const track = stage?.closest<HTMLElement>(".pinned-track");
    if (!stage || !track) return;

    const compact = window.matchMedia(compactLayout);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const last = count - 1;
    let top = 0;
    let stride = 0;
    let rest = 0;
    let frame = 0;
    let current = 0;

    function select(index: number) {
      if (current === index) return;
      current = index;
      setActive(index);
    }

    // Native scrolling chooses the destination. CSS finishes each transition
    // even after a single wheel impulse. A narrow dead band prevents flicker
    // when a trackpad reverses direction near a boundary.
    const update = () => {
      frame = 0;
      if (!stride) return;
      const progress = (top - track.getBoundingClientRect().top - rest) / stride;
      if (Math.abs(progress - current) > .54) {
        select(Math.max(0, Math.min(last, Math.round(progress))));
      }
    };
    const onScroll = () => {
      if (stride && !frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      if (compact.matches) return;
      const height = window.innerHeight;
      // Use the compact header's resting height. Animating the header or
      // scrolling a child panel must never move a pinned stage.
      const desktop = stage.closest(".desktop-landing");
      const headroom = desktop ? 68 : document.querySelector(".responsive-header")?.clientHeight ?? 76;
      const free = height - headroom - stage.offsetHeight;
      const center = headroom + Math.round(free / 2);
      // On short tablets the chat launcher shares the content column.
      // Lift the controls if there is room above, otherwise inset them.
      const avoidChat = !desktop;
      top = avoidChat ? Math.max(headroom + 12, Math.min(center, height - stage.offsetHeight - 114)) : center;
      // In an overview (e.g. 25% zoom) several sections fit on the screen.
      // Let them coexist without adding empty scroll space between them.
      const fits = free >= 24 && free <= Math.max(650, stage.offsetHeight * 1.3);
      track.toggleAttribute("data-inset", avoidChat && free < 126);
      stride = fits ? Math.round(Math.min(320, Math.max(195, height * .31))) : 0;
      // Leave room to see the first and last states before releasing the pin.
      rest = Math.round(stride * .38);
      track.style.setProperty("--stack-travel", stride * last + 2 * rest + "px");
      track.style.setProperty("--stack-top", top + "px");
      track.toggleAttribute("data-pinned", !!stride);
      update();
    };

    seekRef.current = (index) => {
      if (index < 0 || index > last || index === current) return;
      if (!stride) return select(index);
      const offset = top - track.getBoundingClientRect().top;
      // Inside the pinned span the page looks identical at every stop.
      // Moving the native cursor immediately keeps clicks and the wheel in sync.
      const pinned = offset >= -1 && offset <= stride * last + 2 * rest + 1;
      if (pinned) select(index);
      window.scrollTo({
        top: window.scrollY - offset + rest + stride * index,
        behavior: pinned || reduced.matches ? "instant" : "smooth",
      });
    };

    // Applying the chat inset can resize the observed stage. Finish the
    // notification before updating its geometry, especially in WebKit.
    let measureFrame = 0;
    const observer = new ResizeObserver(() => {
      if (measureFrame) return;
      measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
      });
    });
    const configure = () => {
      if (compact.matches) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
        cancelAnimationFrame(frame);
        cancelAnimationFrame(measureFrame);
        frame = measureFrame = stride = 0;
        stage.removeAttribute("data-ready");
        track.removeAttribute("data-pinned");
        track.removeAttribute("data-inset");
        track.style.removeProperty("--stack-travel");
        track.style.removeProperty("--stack-top");
        select(0);
        return;
      }
      stage.setAttribute("data-ready", "");
      measure();
      observer.observe(stage);
      window.addEventListener("scroll", onScroll, { passive: true });
    };
    configure();

    // Pause the artwork off screen, also on phones where there is no pin.
    const visibility = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute("data-visible", entry.isIntersecting);
    });
    visibility.observe(stage);
    compact.addEventListener("change", configure);
    window.addEventListener("resize", measure);

    // Re-align links below the section after adding its scroll allowance.
    if (location.hash && stride && !isSectionNavigationActive()) {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.matches(".responsive-landing section") &&
          (target.contains(track) || (track.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING))) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      visibility.disconnect();
      observer.disconnect();
      compact.removeEventListener("change", configure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [count]);

  return { stageRef, active, seek: (index: number) => seekRef.current(index) };
}
