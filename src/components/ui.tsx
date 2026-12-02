import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Img } from "@/data/images";

type Variant = "gold" | "forest" | "outline" | "outline-light";

export function ButtonLink({
  href,
  children,
  variant = "forest",
  className = "",
  arrow = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className="h-section">{title}</Tag>
      <span
        aria-hidden="true"
        className={`mt-6 block h-px w-16 bg-gold ${align === "center" ? "mx-auto" : ""}`}
      />
      {text && <p className="mt-6 text-lg leading-relaxed text-charcoal/80">{text}</p>}
    </div>
  );
}

/** Responsive photo that fills its (relatively-positioned) container. */
export function Photo({
  image,
  sizes,
  className = "",
  priority = false,
  alt,
}: {
  image: Img;
  sizes: string;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <div className={`img-zoom relative overflow-hidden bg-sand ${className}`}>
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

export function DemoBadge({ children = "Demo content", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block border border-gold-deep/40 bg-ivory/90 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-deep ${className}`}
    >
      {children}
    </span>
  );
}

export function DemoNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`border-l-2 border-gold bg-sand/60 px-4 py-3 text-sm leading-relaxed text-charcoal/80 ${className}`}
    >
      <strong className="font-bold text-forest">Demo notice: </strong>
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  image: Img;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate flex min-h-[26rem] items-end overflow-hidden bg-forest-deep text-ivory sm:min-h-[32rem] lg:min-h-[36rem]">
      <div className="hero-zoom absolute inset-0 -z-10">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/90 via-forest-deep/45 to-forest-deep/25" />
      <div className="container-x pb-12 pt-32 sm:pb-16">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="h-display max-w-4xl text-ivory">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}
