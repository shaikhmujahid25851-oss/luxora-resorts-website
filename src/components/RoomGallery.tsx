"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/Lightbox";
import type { Img } from "@/data/images";

export function RoomGallery({ images, roomName }: { images: Img[]; roomName: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = images.map((im, i) => ({
    src: im.src,
    alt: `${roomName} — photo ${i + 1} of ${images.length} (illustrative image)`,
    caption: `${roomName} — ${i + 1} / ${images.length}`,
  }));

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="group img-zoom relative block aspect-[4/3] w-full overflow-hidden bg-sand sm:aspect-[16/10]"
        aria-label={`Open ${roomName} photo gallery`}
      >
        <Image src={items[0].src} alt={items[0].alt} fill priority sizes="(min-width: 1280px) 1100px, 100vw" className="object-cover" />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-ivory/95 px-4 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest">
          <Expand className="h-4 w-4" aria-hidden="true" /> View {items.length} photos
        </span>
      </button>
      {items.length > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {items.slice(1, 4).map((it, i) => (
            <li key={it.src}>
              <button
                type="button"
                onClick={() => setOpen(i + 1)}
                className="img-zoom relative block aspect-[4/3] w-full overflow-hidden bg-sand"
                aria-label={`Open photo ${i + 2} of ${items.length}`}
              >
                <Image src={it.src} alt={it.alt} fill sizes="(min-width: 1024px) 25vw, 33vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </div>
  );
}
