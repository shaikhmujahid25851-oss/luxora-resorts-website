"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/Lightbox";
import { galleryCategories, galleryItems } from "@/data/content";

export function GalleryGrid() {
  const [category, setCategory] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () => (category === "All" ? galleryItems : galleryItems.filter((g) => g.category === category)),
    [category],
  );

  return (
    <div>
      <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => {
              setCategory(c);
              setOpen(null);
            }}
            className={`border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
              category === c ? "border-forest bg-forest text-ivory" : "border-[#b9ad97] text-forest hover:border-forest"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mt-6 text-center text-sm text-charcoal/70">
        {items.length} photographs{category !== "All" ? ` in ${category}` : ""}
      </p>

      <ul className="mt-8 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] lg:auto-rows-[17rem] lg:grid-cols-3 lg:gap-4">
        {items.map((item, i) => (
          <li key={item.image.src + item.category} className={item.tall ? "row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group img-zoom relative block h-full w-full overflow-hidden bg-sand text-left"
              aria-label={`Open image: ${item.caption}`}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover"
                loading={i < 4 ? "eager" : "lazy"}
              />
              <span className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/35" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs text-white opacity-100 sm:p-4 sm:text-sm lg:translate-y-2 lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                <span>{item.caption}</span>
                <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox
          items={items.map((g) => ({ src: g.image.src, alt: g.image.alt, caption: g.caption }))}
          index={open}
          onClose={() => setOpen(null)}
          onNavigate={setOpen}
        />
      )}
    </div>
  );
}
