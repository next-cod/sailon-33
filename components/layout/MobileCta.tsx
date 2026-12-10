"use client";

import { useEffect, useState } from "react";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function MobileCta() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const heroCta = document.querySelector('[data-mobile-cta-source=""]');
    if (!heroCta) return;

    const finalCta = document.querySelector('[data-mobile-cta-source="final"]');
    const header = document.querySelector(".responsive-header");
    const dock = document.querySelector(".responsive-action-dock");
    const viewport = window.visualViewport;
    const update = () => {
      const top = header?.getBoundingClientRect().bottom ?? 0;
      const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const bottom = Math.min(dock?.getBoundingClientRect().bottom || viewportBottom, viewportBottom);
      const final = finalCta?.getBoundingClientRect();
      const finalVisible = final && final.top >= top && final.bottom <= bottom;
      setVisible(!finalVisible && heroCta.getBoundingClientRect().bottom <= top);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    viewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      viewport?.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <TrackedLink href={siteLinks.signup} event="hero_signup_click" className="responsive-action-dock__cta">
      Попробовать бесплатно
    </TrackedLink>
  );
}
