"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = items.length;
  const item = items[index];

  const prev = () => onNavigate((index - 1 + count) % count);
  const next = () => onNavigate((index + 1) % count);

  // Keep latest handlers in a ref so the key listener never goes stale.
  const handlers = useRef({ prev, next, onClose });
  useEffect(() => {
    handlers.current = { prev, next, onClose };
  });

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handlers.current.onClose();
      } else if (e.key === "ArrowLeft") {
        handlers.current.prev();
      } else if (e.key === "ArrowRight") {
        handlers.current.next();
      } else if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, []);

  if (!item) return null;

  const iconBtn =
    "on-dark flex h-12 w-12 items-center justify-center border border-white/30 bg-black/40 text-white transition-colors hover:bg-gold hover:text-forest-deep";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fade-in fixed inset-0 z-[90] flex flex-col bg-black/95"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-8">
        <p className="text-sm tracking-widest" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={iconBtn} aria-label="Close image viewer">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative mx-4 min-h-0 flex-1 sm:mx-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" priority />
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-8">
        <button type="button" onClick={prev} className={iconBtn} aria-label="Previous image">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="max-w-xl text-center text-sm text-white/85">{item.caption ?? item.alt}</p>
        <button type="button" onClick={next} className={iconBtn} aria-label="Next image">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
