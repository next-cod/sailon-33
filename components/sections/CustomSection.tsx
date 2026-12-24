import { Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";
import { BrandLines } from "@/components/ui/BrandLines";

export function CustomSection() {
  return (
    <section id="custom" className="custom-section section-space relative overflow-hidden bg-[var(--forest-deep)] text-white">
      <div className="container-shell relative max-md:[max-width:calc(100%-clamp(44px,12vw,80px))]">
        <Reveal className="grid gap-10 max-md:gap-6 lg:grid-cols-[1.05fr_.65fr] lg:items-end">
          <BrandLines />
          <div>
            <h2 className="section-title max-w-[850px]">
              Не нашли нужную функцию?<br />{" "}<span>Добавим под ваш бизнес</span>
            </h2>
            <p>Опишите задачу. Обсудим, как связать бота с вашей CRM, подключить расписание или настроить особый сценарий.</p>
          </div>
          <TrackedLink href={siteLinks.contact} event="custom_solution_click" arrow className="justify-self-start lg:justify-self-end">
            Обсудить доработку
          </TrackedLink>
        </Reveal>
      </div>
    </section>
  );
}
