"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";

type TeamSectionProps = {
  onProfileToggle?: (open: boolean) => void;
};

function TeamCard({ member, onProfileToggle }: TeamSectionProps & { member: (typeof teamMembers)[number] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const profileId = `team-profile-${member.id}`;

  function showProfile() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    onProfileToggle?.(true);
  }

  async function dismissProfile() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) return;
    // Keep the dialog modal until the exit fade finishes, including on Escape.
    dialog.setAttribute("data-closing", "");
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    dialog.close();
    dialog.removeAttribute("data-closing");
  }

  return (
    <article className="team-card relative flex h-full flex-col">
      <div className="relative aspect-[170/218] overflow-hidden rounded-[22px]">
        <Image
          src={member.image}
          alt={`Портрет: ${member.name}`}
          fill
          quality={90}
          sizes="(max-width:767px) calc(50vw - 25px), (max-width:1023px) 46vw, 23vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-2.5 text-[22px] leading-6 font-bold tracking-[-.015em]">{member.name}</h3>
      <p className="mt-0.5 mb-[9px] text-sm leading-[19px] text-[#4b6256]">{member.role}</p>
      <button
        type="button"
        aria-label={`Подробнее — ${member.name}`}
        aria-haspopup="dialog"
        aria-controls={profileId}
        onClick={showProfile}
        className="team-profile-link"
      >
        Подробнее
      </button>
      <dialog
        id={profileId}
        ref={dialogRef}
        aria-labelledby={`${profileId}-title`}
        aria-describedby={`${profileId}-bio`}
        className="team-profile"
        onCancel={(event) => {
          event.preventDefault();
          void dismissProfile();
        }}
        onClose={() => onProfileToggle?.(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) void dismissProfile();
        }}
      >
        <div className="relative grid gap-4 p-5">
          <button type="button" className="team-profile-close" aria-label="Закрыть" onClick={dismissProfile}>
            <X size={20} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-3.5">
            <Image
              src={member.image}
              alt=""
              width={96}
              height={123}
              quality={90}
              className="aspect-[170/218] h-auto w-[clamp(72px,22vw,88px)] shrink-0 rounded-2xl object-cover"
              style={{ objectPosition: member.imagePosition }}
            />
            <div className="min-w-0">
              <h3 id={`${profileId}-title`} className="pr-10 text-[clamp(24px,7vw,28px)] leading-[1.1] font-bold">{member.name}</h3>
              <p className="mt-1 text-[15px] leading-5 text-[#4b6256]">{member.role}</p>
            </div>
          </div>
          <p id={`${profileId}-bio`} className="text-base leading-[22px] text-pretty">{member.description}</p>
        </div>
      </dialog>
    </article>
  );
}

export function TeamSection({ onProfileToggle }: TeamSectionProps) {
  return (
    <section id="team" className="section-space bg-[#edf2eb] text-[var(--forest-deep)]">
      <div className="container-shell">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_.55fr] lg:items-end">
          <h2 className="section-title">Кто стоит<br />за Сэйлоном?</h2>
          <p className="text-xl leading-[1.4] font-semibold text-[#4b6256]">Четыре разных взгляда, один Сэйлон</p>
        </Reveal>
        <div className="mt-[30px] grid grid-cols-2 gap-x-3.5 gap-y-[26px] md:mt-12 md:gap-6 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Reveal key={member.id} delay={index * .05}>
              <TeamCard member={member} onProfileToggle={onProfileToggle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
