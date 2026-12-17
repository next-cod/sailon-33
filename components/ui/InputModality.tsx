"use client";

import { useEffect } from "react";

// Screenshot shortcuts can make :focus-visible match the last tapped control.
// Only an actual navigation key should restore the keyboard indicator.
const navigationKeys = new Set([
  "Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
  "Home", "End", "PageUp", "PageDown",
]);

export function InputModality() {
  useEffect(() => {
    const root = document.documentElement;
    const pointer = () => root.setAttribute("data-pointer", "");
    const keyboard = (event: KeyboardEvent) => {
      if (navigationKeys.has(event.key) && !event.altKey && !event.metaKey && !event.ctrlKey) {
        root.removeAttribute("data-pointer");
      }
    };
    document.addEventListener("pointerdown", pointer, true);
    document.addEventListener("keydown", keyboard, true);
    return () => {
      document.removeEventListener("pointerdown", pointer, true);
      document.removeEventListener("keydown", keyboard, true);
      root.removeAttribute("data-pointer");
    };
  }, []);

  return null;
}
