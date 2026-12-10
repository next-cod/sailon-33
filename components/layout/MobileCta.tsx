import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function MobileCta() {
  return (
    <TrackedLink href={siteLinks.signup} event="hero_signup_click" className="responsive-action-dock__cta">
      Попробовать бесплатно
    </TrackedLink>
  );
}
