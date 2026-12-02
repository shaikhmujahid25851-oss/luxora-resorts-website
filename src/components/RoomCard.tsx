import Link from "next/link";
import { Maximize2, Users } from "lucide-react";
import { DemoBadge, Photo } from "@/components/ui";
import { formatPrice } from "@/config/site";
import { roomAlt, type Room } from "@/data/rooms";

export function RoomCard({ room, priority = false, preview = 3 }: { room: Room; priority?: boolean; preview?: number }) {
  return (
    <article className="group flex h-full flex-col border border-sand bg-white transition-shadow duration-500 hover:shadow-xl">
      <Link href={`/rooms/${room.slug}`} className="relative block" aria-label={`${room.name} — view details`}>
        <Photo
          image={room.images[0]}
          alt={roomAlt(room, 0)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="aspect-[4/3]"
        />
        <DemoBadge className="absolute left-3 top-3">Demo price</DemoBadge>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{room.category === "Rooms" ? "Room" : room.category.slice(0, -1)}</p>
        <h3 className="h-card mt-2">
          <Link href={`/rooms/${room.slug}`} className="hover:text-gold-deep">
            {room.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{room.short}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-charcoal/80">
          <li className="flex items-center gap-2">
            <Maximize2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            {room.size} m²
          </li>
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            Up to {room.maxGuests} guests
          </li>
        </ul>
        {preview > 0 && (
          <p className="mb-6 mt-4 text-xs leading-relaxed text-charcoal/65">
            {room.amenities.slice(0, preview).join(" · ")}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-sand pt-5">
          <p>
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">From (demo)</span>
            <span className="font-serif text-3xl text-forest">{formatPrice(room.price)}</span>
            <span className="text-xs text-charcoal/65"> / night</span>
          </p>
          <Link href={`/rooms/${room.slug}`} className="btn btn-outline px-4 py-3">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
