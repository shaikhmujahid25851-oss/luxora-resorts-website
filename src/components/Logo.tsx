import Link from "next/link";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M14.5 32V23a9.5 9.5 0 0 1 19 0v9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19.5 32v-8.2a4.5 4.5 0 0 1 9 0V32" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10.5 32h27" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M15 36.5h18M19 40.5h10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
  asLink?: boolean;
}

export function Logo({ tone = "dark", className = "", asLink = true }: LogoProps) {
  const text = tone === "dark" ? "text-forest" : "text-ivory";
  const accent = tone === "dark" ? "text-gold-deep" : "text-gold";
  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={`h-10 w-10 shrink-0 ${accent}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.7rem] font-medium tracking-[0.3em] ${text}`}>LUXORA</span>
        <span className={`mt-1.5 text-[0.58rem] font-semibold tracking-[0.55em] ${accent}`}>RESORTS</span>
      </span>
    </span>
  );
  if (!asLink) return content;
  return (
    <Link href="/" aria-label="LUXORA RESORTS — home" className="inline-block">
      {content}
    </Link>
  );
}
