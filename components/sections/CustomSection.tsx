import { Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { siteLinks } from "@/config/links";

export function CustomSection() {
  return (
    <section id="custom" className="custom-section section-angle-top relative -my-10 overflow-hidden bg-[var(--forest-deep)] py-32 text-white">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_12%_60%,#77d65b_0,transparent_22%),radial-gradient(circle_at_88%_30%,#26775e_0,transparent_20%)] max-md:hidden" aria-hidden="true" />
      <div className="container-shell relative max-md:[max-width:calc(100%-clamp(44px,12vw,80px))]">
        <Reveal className="grid gap-10 max-md:gap-6 lg:grid-cols-[1.05fr_.65fr] lg:items-end">
          <div>
            <h2 className="section-title max-w-[850px]">
              Не нашли нужную функцию?<br />{" "}<span>Добавим под ваш бизнес</span>
            </h2>
            <p className="mt-7 max-w-[650px] text-xl leading-relaxed text-white/65 max-md:mt-4 max-md:text-base! max-md:leading-snug">Расскажите о задаче, обсудим решение и разработаем нужный сценарий, интеграцию или отдельную функцию</p>
          </div>
          <TrackedLink href={siteLinks.contact} event="custom_solution_click" variant="light" arrow className="justify-self-start lg:justify-self-end">
            Обсудить доработку
          </TrackedLink>
        </Reveal>
      </div>
    </section>
  );
}
