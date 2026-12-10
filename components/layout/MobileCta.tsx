"use client";

import { useEffect, useState } from "react";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function MobileCta() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const heroCta = document.querySelector("[data-mobile-cta-source]");
    if (!heroCta) return;

    const header = document.querySelector(".responsive-header");
    const update = () => setVisible(heroCta.getBoundingClientRect().bottom <= (header?.getBoundingClientRect().bottom ?? 0));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <TrackedLink href={siteLinks.signup} event="hero_signup_click" className="responsive-action-dock__cta">
      Попробовать бесплатно
    </TrackedLink>
  );
}
