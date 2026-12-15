"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { legalDetails } from "@/config/legal-details";

type CopyTarget = "email" | "phone";

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Older browsers and restrictive permissions can still use the fallback below.
    }
  }

  const activeElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // The caller will display an error if copying is unavailable.
  } finally {
    textarea.remove();
    activeElement?.focus({ preventScroll: true });
  }
  return copied;
}

type ContactPopoverProps = {
  variant?: "desktop" | "responsive";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ContactPopover({ variant = "responsive", open: controlledOpen, onOpenChange }: ContactPopoverProps) {
  const [localOpen, setLocalOpen] = useState(false);
  const open = controlledOpen ?? localOpen;
  const setOpen = useCallback((next: boolean) => {
    if (onOpenChange) onOpenChange(next);
    else setLocalOpen(next);
  }, [onOpenChange]);
  const [copied, setCopied] = useState<CopyTarget | null>(null);
  const [copyError, setCopyError] = useState<CopyTarget | null>(null);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
  }, []);

  const copyContact = async (target: CopyTarget, value: string) => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    const success = await copyToClipboard(value);
    setCopied(success ? target : null);
    setCopyError(success ? null : target);
    resetTimerRef.current = setTimeout(() => {
      setCopied(null);
      setCopyError(null);
    }, 2400);
  };

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, setOpen]);

  return (
    <div className={`contact-popover contact-popover--${variant}`} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={variant === "desktop" ? "sticky-site-header__cta contact-popover__trigger" : "contact-popover__trigger contact-popover__trigger--responsive"}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => {
          if (!open) {
            if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
            setCopied(null);
            setCopyError(null);
          }
          setOpen(!open);
        }}
      >
        Написать нам
      </button>
      {open && (
        <div className="contact-popover__panel" id={id}>
          <strong className="contact-popover__title">Написать команде</strong>
          <a href={legalDetails.telegramHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Send size={19} aria-hidden="true" />
            <span><small>Написать в Telegram</small><strong>{legalDetails.telegram}</strong></span>
          </a>
          {(["email", "phone"] as const).map((target) => {
            const email = target === "email";
            const Icon = email ? Mail : Phone;
            const value = legalDetails[target];
            const label = email ? "Написать на почту" : "Позвонить";
            return (
              <div className="contact-popover__row" key={target}>
                <a href={email ? legalDetails.emailHref : legalDetails.phoneHref} onClick={() => setOpen(false)}>
                  <Icon size={19} aria-hidden="true" />
                  <span>
                    <small role="status" className={copied === target ? "is-copied" : copyError === target ? "is-error" : ""}>
                      {copied === target ? "Скопировано" : copyError === target ? "Не удалось скопировать" : label}
                    </small>
                    <strong>{value}</strong>
                  </span>
                </a>
                <button type="button" className="contact-popover__item" onClick={() => void copyContact(target, value)}
                  aria-label={`Скопировать ${email ? "почту" : "телефон"} ${value}`}>
                  {copied === target ? <Check size={18} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
