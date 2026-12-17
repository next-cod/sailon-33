"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { teamMembers } from "@/content/team";
import "@/app/desktop-team.css";

// Preserve the canvas entrance sequence for the four portraits.
const portraitNodes = ["2016:994", "2016:1005", "2016:1016", "2016:1027"];

export function DesktopTeam() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const preview = useRef<number | undefined>(undefined);

  function cancelPreview() {
    window.clearTimeout(preview.current);
  }

  useEffect(() => cancelPreview, []);

  return (
    <section className="desktop-team" aria-label="Команда Сэйлона">
      {teamMembers.map((member, index) => {
        const open = member.id === expanded;
        const descriptionId = `desktop-team-${member.id}`;

        return (
          <button
            key={member.id}
            className="team-hover-card"
            data-node-id={portraitNodes[index]}
            type="button"
            aria-expanded={open}
            aria-controls={descriptionId}
            aria-label={`${member.name}, ${member.role}`}
            aria-describedby={open ? descriptionId : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              // Passing through a row of portraits should not open every biography.
              preview.current = window.setTimeout(() => setExpanded(member.id), 220);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse") return;
              cancelPreview();
              if (open) setExpanded(null);
            }}
            onClick={() => {
              cancelPreview();
              setExpanded(open ? null : member.id);
            }}
            onBlur={() => {
              if (open) setExpanded(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                cancelPreview();
                setExpanded(null);
              }
            }}
          >
            <span className="desktop-team__portrait">
              <Image
                src={member.image}
                data-portrait={member.id}
                alt=""
                fill
                quality={92}
                sizes="18vw"
                style={{ objectPosition: member.imagePosition }}
              />
              <span className="desktop-team__bio" id={descriptionId} aria-hidden={!open}>
                {member.description}
              </span>
            </span>
            <span className="desktop-team__caption">
              <strong>{member.name}</strong>
              <span>{member.role}</span>
              <span className="desktop-team__toggle" aria-hidden="true"><Plus size={22} /></span>
            </span>
          </button>
        );
      })}
    </section>
  );
}
