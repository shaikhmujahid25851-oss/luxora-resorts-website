import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/data/content";
import { rooms } from "@/data/rooms";

const experienceLinks = [
  { label: "Infinity Pool", href: "/experiences#swimming-pool" },
  { label: "Spa & Wellness", href: "/spa" },
  { label: "Dining", href: "/dining" },
  { label: "Private Celebrations", href: "/experiences#private-celebrations" },
  { label: "Offers", href: "/offers" },
  { label: "FAQs", href: "/faqs" },
];

const headingCls = "mb-5 text-[0.7rem] font-bold uppercase tracking-[0.24em] text-gold";
const linkCls = "text-sm text-ivory/75 transition-colors hover:text-gold";

export function Footer() {
  const { contact, social } = siteConfig;
  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className="container-x grid gap-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/75">
            {siteConfig.tagline} A premium hospitality experience combining exceptional comfort, beautiful surroundings and thoughtful service.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media (placeholders)">
            {social.map((s) => (
              <li key={s.name}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block border border-ivory/30 px-3 py-1.5 text-xs tracking-wider hover:border-gold hover:text-gold">
                    {s.name}
                  </a>
                ) : (
                  <span
                    title={`${s.name} link placeholder — not configured`}
                    className="inline-block cursor-default border border-ivory/15 px-3 py-1.5 text-xs tracking-wider text-ivory/55"
                  >
                    {s.name} <span className="sr-only">(placeholder, not linked)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <h2 className={headingCls}>Explore</h2>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Rooms and experiences" className="lg:col-span-3">
          <h2 className={headingCls}>Rooms</h2>
          <ul className="mb-8 space-y-3">
            {rooms.map((r) => (
              <li key={r.slug}>
                <Link href={`/rooms/${r.slug}`} className={linkCls}>
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className={headingCls}>Experiences</h2>
          <ul className="space-y-3">
            {experienceLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-3">
          <h2 className={headingCls}>Contact (demo)</h2>
          <ul className="space-y-4 text-sm text-ivory/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {contact.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="block text-xs text-ivory/55">{contact.address.note}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${contact.phoneHref}`} className="hover:text-gold">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
                {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {contact.hours.map((h) => (
                  <span key={h.label} className="block">
                    {h.label}: {h.value}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <div className="mt-6">
            <WhatsAppButton variant="light" subject="a stay" className="px-5 py-3" />
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="container-x space-y-4 py-6 text-xs leading-relaxed text-ivory/65">
          <p>
            <strong className="text-gold">Demo notice:</strong> {siteConfig.notices.demo} {siteConfig.notices.photography}
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. Website No. 08 — portfolio demonstration.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link href="/privacy" className="hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-gold">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
