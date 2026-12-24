"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { type MouseEvent, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";
import "./team-profile.css";

type TeamSectionProps = {
  onProfileToggle?: (open: boolean) => void;
};

function TeamCard({ member, onProfileToggle }: TeamSectionProps & { member: (typeof teamMembers)[number] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const profileId = `team-profile-${member.id}`;

  function showProfile(event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    // Safari doesn't focus a button on click. Give the dialog a return target.
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
    onProfileToggle?.(true);
  }

  function dismissProfile() {
    dialogRef.current?.close();
  }

  return (
    <article className="team-card relative flex h-full flex-col">
      <div className="relative aspect-[170/218] overflow-hidden rounded-[22px]">
        <Image
          src={member.image}
          alt={`Портрет: ${member.name}`}
          fill
          quality={90}
          sizes="(max-width:767px) min(45.5vw - 7px, 283px), (max-width:1439px) 22vw, 314px"
          className="object-cover"
        />
      </div>
      <div className="team-caption">
        <h3 className="text-[22px] leading-6 font-bold tracking-[-.015em]">{member.name}</h3>
        <p className="text-sm leading-[19px] text-[#4b6256]">{member.role}</p>
        <button
          type="button"
          aria-label={`Открыть профиль — ${member.name}`}
          aria-haspopup="dialog"
          aria-controls={profileId}
          onClick={showProfile}
          className="team-profile-link"
        >
          <ArrowUpRight className="hidden md:block" size={32} strokeWidth={1.9} aria-hidden="true" />
          <ChevronRight className="md:hidden" size={18} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>
      <dialog
        id={profileId}
        ref={dialogRef}
        aria-labelledby={`${profileId}-title`}
        aria-describedby={`${profileId}-role ${profileId}-bio`}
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
        <button type="button" className="team-profile-close" aria-label="Закрыть" onClick={dismissProfile}>
          <X size={24} aria-hidden="true" />
        </button>
        <div className="team-profile-content">
          <Image
            src={member.image}
            alt=""
            width={390}
            height={500}
            quality={90}
            sizes="(max-width: 470px) 90vw, (max-width: 559px) 420px, (max-width: 899px) 44vw, 390px"
            className="team-profile-photo"
            style={{ objectPosition: member.imagePosition }}
          />
          <div className="team-profile-details">
            <h3 id={`${profileId}-title`}>{member.name}</h3>
            <p id={`${profileId}-role`} className="team-profile-role">{member.role}</p>
            <p id={`${profileId}-bio`} className="team-profile-bio">{member.description}</p>
          </div>
        </div>
      </dialog>
    </article>
  );
}

export function TeamSection({ onProfileToggle }: TeamSectionProps) {
  return (
    <section id="team" className="section-space bg-[#edf2eb] text-[var(--forest-deep)]">
      <div className="container-shell">
        <Reveal>
          <h2 className="section-title">Кто стоит<br className="lg:hidden" /> за Сэйлоном?</h2>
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
