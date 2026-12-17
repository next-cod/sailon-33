"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { legalDetails } from "@/config/legal-details";
import { siteLinks } from "@/config/links";
import "./copy-notice.css";

type CopyTarget = "email" | "phone";
type CopyResult = { id: number; target: CopyTarget; success: boolean };
const noticeDuration = 2700;

const iconPaths = {
  telegram: "M21.98 4.93 18.9 19.55c-.24 1.15-.95 1.43-1.91.8l-5.4-3.99c-.58-.43-.64-.84-.13-1.31l6.03-5.77c.53-.51.21-.79-.42-.37l-7.66 4.84c-.55.35-1.04.45-1.72.24l-4.9-1.53c-1.03-.32-1.06-1.04.18-1.54L20.38 3.8c1-.39 1.83.03 1.6 1.13Z",
  email: "M5 4.5h14A3 3 0 0 1 22 7v.18l-9.08 6.05a1.65 1.65 0 0 1-1.84 0L2 7.18V7a3 3 0 0 1 3-2.5ZM2 9.24l8.1 5.41a3.4 3.4 0 0 0 3.8 0L22 9.24v7.26a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z",
  phone: "M6.95 2.4c.83-.17 1.59.19 1.95.99l1.77 3.98c.29.65.14 1.44-.39 1.94L8.7 10.83a14.6 14.6 0 0 0 4.47 4.47l1.52-1.58c.5-.53 1.29-.68 1.94-.39l3.98 1.77c.8.36 1.16 1.12.99 1.95l-.53 2.6c-.24 1.17-1.31 2.01-2.51 1.94A17.2 17.2 0 0 1 2.41 5.44c-.07-1.2.77-2.27 1.94-2.51Z",
};

function ContactIcon({ kind }: { kind: keyof typeof iconPaths }) {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
      <path d={iconPaths[kind]} />
    </svg>
  );
}

async function copyToClipboard(value: string, panel: HTMLElement) {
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
  // Safari doesn't focus a button tapped by pointer. Always keep the fallback
  // inside the panel so the outside-focus handler won't dismiss it.
  panel.appendChild(textarea);
  textarea.focus({ preventScroll: true });
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // The caller will display an error if copying is unavailable.
  } finally {
    textarea.remove();
    if (activeElement && panel.contains(activeElement)) activeElement.focus({ preventScroll: true });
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
  const [result, setResult] = useState<CopyResult | null>(null);
  const copyId = useRef(0);
  const id = useId();
  const rootRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), noticeDuration);
    return () => window.clearTimeout(timer);
  }, [result]);

  const copyContact = async (target: CopyTarget, value: string) => {
    if (!rootRef.current) return;
    const request = ++copyId.current;
    const success = await copyToClipboard(value, rootRef.current);
    // An older clipboard permission request may finish after a subsequent copy.
    if (request === copyId.current) setResult({ id: request, target, success });
  };

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, setOpen]);

  return (
    // The form still reaches the contact page if tapped before hydration.
    <form
      className={`contact-popover contact-popover--${variant}`}
      ref={rootRef}
      action={siteLinks.contact}
      method="get"
      onSubmit={(event) => {
        event.preventDefault();
        if (!open) {
          copyId.current++;
          setResult(null);
        }
        setOpen(!open);
      }}
    >
      <button
        ref={buttonRef}
        type="submit"
        className={variant === "desktop" ? "sticky-site-header__cta contact-popover__trigger" : "contact-popover__trigger contact-popover__trigger--responsive"}
        aria-expanded={open}
        aria-controls={id}
      >
        Написать нам
      </button>
      <div className="contact-popover__panel" id={id} inert={!open}>
        <strong className="contact-popover__title">Написать команде</strong>
        <div className="contact-popover__links">
          <a href={legalDetails.telegramHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <ContactIcon kind="telegram" />
            <span><small>Написать в Telegram</small><strong>{legalDetails.telegram}</strong></span>
          </a>
          {(["email", "phone"] as const).map((target) => {
            const email = target === "email";
            const value = legalDetails[target];
            const label = email ? "Написать на почту" : "Позвонить";
            const feedback = result?.target === target ? result : null;
            return (
              <div className="contact-popover__row" key={target}>
                <a href={email ? legalDetails.emailHref : legalDetails.phoneHref} onClick={() => setOpen(false)}>
                  <ContactIcon kind={target} />
                  <span>
                    <small className={feedback ? feedback.success ? "is-copied" : "is-error" : undefined}>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </a>
                <button type="button" className="contact-popover__item" onClick={() => void copyContact(target, value)}
                  aria-label={`Скопировать ${email ? "почту" : "телефон"} ${value}`}>
                  {feedback?.success ? <Check size={18} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                </button>
              </div>
            );
          })}
        </div>
        <div className="contact-copy-status" role="status" aria-atomic="true">
          {result && (
            <div key={result.id} className="contact-copy-notice" data-success={result.success}
              style={{ animationDuration: `${noticeDuration}ms` }}>
              {result.success ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
              <div>
                <strong>
                  {result.success
                    ? result.target === "email" ? "Почта скопирована" : "Телефон скопирован"
                    : "Не удалось скопировать"}
                </strong>
                <span>{result.success ? legalDetails[result.target] : "Выделите и скопируйте вручную"}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
