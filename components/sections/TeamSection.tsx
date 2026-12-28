"use client";

import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";
import "./team-profile.css";

type TeamSectionProps = {
  onProfileToggle?: (open: boolean) => void;
};

type TeamMember = (typeof teamMembers)[number];
const cardSizes = "(max-width: 767px) min(283px, calc(44vw - 7px)), (pointer: coarse) and (max-height: 500px) 283px, min(426px, 30vw)";
const profileSizes = "(max-width: 559px) min(420px, calc(88vw - 28px)), min(390px, calc(44vw - 20px))";

function sources(member: TeamMember, format: "avif" | "webp") {
  return member.widths.map((width) => `/team/${member.id}-${width}.${format} ${width}w`).join(", ");
}

function TeamCard({ member, onProfileToggle }: TeamSectionProps & { member: TeamMember }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbnail = useRef<HTMLImageElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const profileId = `team-profile-${member.id}`;
  const avif = sources(member, "avif");
  const webp = sources(member, "webp");
  const fallback = `/team/${member.id}-${member.widths[0]}.webp`;

  // A modal must not keep the page inert if its card disappears on resize.
  useEffect(() => {
    if (member.showOnMobile || !preview || !thumbnail.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) dialogRef.current?.close();
    });
    observer.observe(thumbnail.current);
    return () => observer.disconnect();
  }, [member.showOnMobile, preview]);

  function showProfile(event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    // Safari doesn't focus a button on click. Give the dialog a return target.
    event.currentTarget.focus({ preventScroll: true });
    // Reuse the exact cached card while the selected portrait loads at full size.
    setPreview(thumbnail.current?.currentSrc || fallback);
    dialog.showModal();
    onProfileToggle?.(true);
  }

  function dismissProfile() {
    dialogRef.current?.close();
  }

  return (
    <article className="team-card relative flex h-full flex-col">
      <div className="relative aspect-[170/218] overflow-hidden rounded-[22px]">
        <picture>
          <source type="image/avif" srcSet={avif} sizes={cardSizes} />
          <img
            ref={thumbnail}
            srcSet={webp}
            sizes={cardSizes}
            src={fallback}
            alt={`Портрет: ${member.name}`}
            width={314}
            height={402}
            loading={member.showOnMobile ? "eager" : "lazy"}
            fetchPriority="low"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      </div>
      <div className="team-caption">
        <h3 className="text-[22px] leading-6 font-bold tracking-[-.015em]">{member.name}</h3>
        <p className="text-sm leading-[19px] text-[#4b6256]">{member.role}</p>
        <button
          type="button"
          aria-label={`Открыть профиль – ${member.name}`}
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
        onClose={() => {
          setPreview(null);
          onProfileToggle?.(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) void dismissProfile();
        }}
      >
        <button type="button" className="team-profile-close" aria-label="Закрыть" onClick={dismissProfile}>
          <X size={24} aria-hidden="true" />
        </button>
        <div className="team-profile-content">
          {preview && (
            <picture className="block min-w-0">
              <source type="image/avif" srcSet={avif} sizes={profileSizes} />
              <img
                srcSet={webp}
                sizes={profileSizes}
                src={fallback}
                alt=""
                width={390}
                height={500}
                decoding="async"
                className="team-profile-photo"
                style={{
                  objectPosition: member.imagePosition,
                  background: `url("${preview}") ${member.imagePosition} / cover`,
                }}
              />
            </picture>
          )}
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
        <div className="mt-[30px] grid grid-flow-col auto-cols-fr gap-3.5 md:mt-12">
          {teamMembers.map((member, index) => (
            <Reveal key={member.id} delay={index * .05} className={member.showOnMobile ? "" : "team-desktop-only"}>
              <TeamCard member={member} onProfileToggle={onProfileToggle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
