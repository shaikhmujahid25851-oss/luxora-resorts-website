"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, whatsappDemoNotice } from "@/lib/whatsapp";
import { enquiryMessage } from "@/lib/whatsapp";

interface Props {
  /** Prefilled message (plain text — it is URL-encoded automatically). */
  message?: string;
  subject?: string;
  label?: string;
  variant?: "outline" | "light" | "gold" | "icon";
  className?: string;
  align?: "left" | "right";
}

const styles: Record<NonNullable<Props["variant"]>, string> = {
  outline: "btn btn-outline",
  light: "btn btn-outline-light",
  gold: "btn btn-gold",
  icon: "inline-flex h-11 w-11 items-center justify-center border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-ivory",
};

export function WhatsAppButton({
  message,
  subject,
  label = "WhatsApp Enquiry",
  variant = "outline",
  className = "",
  align = "left",
}: Props) {
  const [showNotice, setShowNotice] = useState(false);
  const noticeId = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const text = message ?? enquiryMessage(subject);
  const url = buildWhatsAppUrl(text);
  const cls = `${styles[variant]} ${className}`;

  useEffect(() => {
    if (!showNotice) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowNotice(false);
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setShowNotice(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [showNotice]);

  const inner = (
    <>
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {variant === "icon" ? <span className="sr-only">{label}</span> : <span>{label}</span>}
    </>
  );

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </a>
    );
  }

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        className={cls}
        aria-expanded={showNotice}
        aria-controls={noticeId}
        onClick={() => setShowNotice((s) => !s)}
      >
        {inner}
      </button>
      {showNotice && (
        <span
          id={noticeId}
          role="status"
          className={`fade-in absolute top-full z-50 mt-2 w-64 border border-gold-deep/40 bg-ivory p-3 text-left text-xs font-medium normal-case leading-relaxed tracking-normal text-charcoal shadow-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {whatsappDemoNotice}
        </span>
      )}
    </span>
  );
}
