"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";

function TeamCard({ member }: { member: (typeof teamMembers)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const nameId = `team-${member.id}-name`;
  const descriptionId = `team-${member.id}-description`;

  useEffect(() => {
    if (expanded) descriptionRef.current?.scrollIntoView({ block: "nearest" });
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
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            style={{ objectPosition: member.imagePosition }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--forest-deep)]/70 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-md bg-[var(--forest-deep)]/75 px-3 py-2 text-xs font-bold text-[var(--signal)] backdrop-blur">
            {member.role}
          </span>
        </div>
        <div className="flex items-center justify-between px-6 py-5">
          <h3 id={nameId} className="text-2xl font-extrabold">{member.name}</h3>
          <ChevronDown
            size={21}
            aria-hidden="true"
            className={`motion-safe:transition-transform md:hidden${expanded ? " rotate-180" : ""}`}
          />
          <ArrowDownRight size={19} aria-hidden="true" className="hidden md:block" />
        </div>
        <button
          type="button"
          aria-labelledby={nameId}
          aria-expanded={expanded}
          aria-controls={descriptionId}
          onClick={() => setExpanded((wasExpanded) => !wasExpanded)}
          className="absolute inset-0 w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--signal)] md:hidden"
        />
      </div>
      <p
        id={descriptionId}
        ref={descriptionRef}
        hidden={!expanded}
        className="scroll-mt-24 scroll-mb-[calc(4.75rem_+_env(safe-area-inset-bottom,0px))] border-t border-white/15 px-6 pt-4 pb-5 text-base leading-relaxed text-white/90 md:hidden"
      >
        {member.description}
      </p>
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
