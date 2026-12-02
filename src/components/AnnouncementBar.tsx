import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const { announcement, contact } = siteConfig;
  return (
    <div className="on-dark bg-forest-deep text-ivory">
      <div className="container-x flex flex-col items-center justify-between gap-1 py-2 text-center text-[0.72rem] sm:flex-row sm:text-xs">
        <p className="tracking-wide">
          <span className="text-gold">{announcement.message}</span>
          <span className="text-gold">{announcement.offerFrom}</span> {announcement.suffix}
        </p>
        <p className="flex items-center gap-4 tracking-wide">
          <a href={`tel:${contact.phoneHref}`} className="hidden items-center gap-1.5 hover:text-gold sm:inline-flex">
            <Phone className="h-3 w-3" aria-hidden="true" />
            <span>{contact.phone} (demo)</span>
          </a>
          <Link href="/booking" className="font-bold uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline">
            Booking enquiry
          </Link>
        </p>
      </div>
    </div>
  );
}
