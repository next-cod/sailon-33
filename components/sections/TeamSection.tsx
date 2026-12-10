"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";

function showDescriptionAboveDock(panel: HTMLDivElement, behavior: ScrollBehavior) {
  const bounds = panel.getBoundingClientRect();
  if (!bounds.height) return;

  const viewport = window.visualViewport;
  const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
  const dock = panel.closest(".responsive-landing")?.querySelector(".responsive-action-dock")?.getBoundingClientRect();
  const visibleBottom = dock?.height ? Math.min(viewportBottom, dock.top) : viewportBottom;
  const overlap = bounds.bottom - visibleBottom;

  if (overlap > 0) window.scrollBy({ top: overlap + 12, behavior });
}

function TeamCard({ member }: { member: (typeof teamMembers)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const nameId = `team-${member.id}-name`;
  const descriptionId = `team-${member.id}-description`;

  useEffect(() => {
    if (expanded && descriptionRef.current && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showDescriptionAboveDock(descriptionRef.current, "instant");
    }
  }, [expanded]);

  return (
    <article className="group overflow-hidden rounded-2xl bg-[var(--leaf)] text-white">
      <div className="relative">
        <div className="relative aspect-[.8] overflow-hidden">
          <Image
            src={member.image}
            alt={`Портрет: ${member.name}`}
            fill
            quality={90}
            loading="lazy"
            sizes="(max-width:639px) calc(100vw - 28px), (max-width:1023px) 50vw, 25vw"
            className="object-cover transition duration-500 md:group-hover:scale-[1.03]"
            style={{ objectPosition: member.imagePosition }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--forest-deep)]/70 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-md bg-[var(--forest-deep)]/75 px-3 py-2 text-xs font-bold text-[var(--signal)] backdrop-blur">
            {member.role}
          </span>
        </div>
        <div className="flex items-center justify-between px-6 py-5">
          <h3 id={nameId} className="text-2xl font-extrabold">{member.name}</h3>
          <ArrowDownRight size={19} aria-hidden="true" className="hidden md:block" />
        </div>
        <button
          type="button"
          aria-labelledby={nameId}
          aria-expanded={expanded}
          aria-controls={descriptionId}
          onClick={() => setExpanded((wasExpanded) => !wasExpanded)}
          className="group/team-toggle absolute inset-0 w-full cursor-pointer focus-visible:outline-none md:hidden"
        >
          <span className="absolute right-6 bottom-5 grid size-8 place-items-center rounded-full group-focus-visible/team-toggle:outline-2 group-focus-visible/team-toggle:outline-offset-2 group-focus-visible/team-toggle:outline-white/80">
            <ChevronDown
              size={21}
              aria-hidden="true"
              className={`motion-safe:transition-transform motion-safe:duration-200${expanded ? " rotate-180" : ""}`}
            />
          </span>
        </button>
      </div>
      <div
        id={descriptionId}
        ref={descriptionRef}
        inert={!expanded}
        onTransitionEnd={(event) => {
          if (expanded && event.target === event.currentTarget && event.propertyName === "grid-template-rows") {
            showDescriptionAboveDock(event.currentTarget, "smooth");
          }
        }}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 motion-safe:ease-out md:hidden ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="border-t border-white/15 px-6 pt-4 pb-5 text-base leading-relaxed text-white/90">
            {member.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="section-space bg-[var(--cream)] pt-36">
      <div className="container-shell">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_.55fr] lg:items-end">
          <h2 className="section-title text-[var(--leaf)]">Кто стоит<br />{" "}за Сэйлоном?</h2>
          <p className="text-xl font-semibold text-[var(--muted)]">Четыре разных взгляда, один Сэйлон</p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Reveal key={member.id} delay={index * .05}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
