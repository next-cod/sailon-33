import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import "./responsive-hero.css";
import "./responsive-middle.css";
import "./landing.css";
import "./desktop-home.css";
import "./landing-polish.css";
import { siteConfig } from "@/config/links";
import { InputModality } from "@/components/ui/InputModality";
import { SiteAnalytics } from "@/components/layout/SiteAnalytics";
import { metrikaId } from "@/config/metrika";
import { pageIds, pageInfo } from "@/config/pages";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalUrl),
  applicationName: siteConfig.name,
  icons: {
    icon: { url: "/saleon-mark.svg", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/icon.png", type: "image/png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#163d35",
};

// Reload only. Strip the old fragment before the browser and the FAQ can follow it.
// Mobile browsers may restore the old offset during layout or just after pageshow.
const resetHomeOnReload = `
  if (location.pathname === "/" && ["reload", 1].includes(
    performance.getEntriesByType("navigation")[0]?.type ?? performance.navigation?.type
  )) {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    const guard = new AbortController();
    const options = { signal: guard.signal, passive: true };
    const release = () => {
      if (guard.signal.aborted) return;
      guard.abort();
      history.scrollRestoration = previous;
    };
    const reset = () => {
      if (!guard.signal.aborted) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    for (const event of ["pointerdown", "touchstart", "keydown", "wheel", "hashchange", "pagehide"]) {
      window.addEventListener(event, release, options);
    }
    window.addEventListener("scroll", reset, options);
    document.addEventListener("DOMContentLoaded", reset, options);
    window.addEventListener("pageshow", () => requestAnimationFrame(() => requestAnimationFrame(release)), options);
  }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  preload("/fonts/tilda/TildaSans-VF_TTF_Web/TildaSans-VF.woff2", {
    as: "font", type: "font/woff2", crossOrigin: "anonymous",
  });
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: resetHomeOnReload }} />
        <InputModality />
        {children}
        {metrikaId > 0 && <SiteAnalytics paths={pageIds.map(id => pageInfo(id).path)} />}
      </body>
    </html>
  );
}
