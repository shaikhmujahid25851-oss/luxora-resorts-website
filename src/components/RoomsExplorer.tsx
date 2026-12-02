"use client";

import { useMemo, useState } from "react";
import { RoomCard } from "@/components/RoomCard";
import { rooms, roomCategories } from "@/data/rooms";

const capacityOptions = [
  { value: "0", label: "Any capacity" },
  { value: "2", label: "2+ guests" },
  { value: "3", label: "3+ guests" },
  { value: "4", label: "4+ guests" },
  { value: "5", label: "5+ guests" },
];

const priceOptions = [
  { value: "all", label: "Any price" },
  { value: "0-350", label: "Up to $350" },
  { value: "350-700", label: "$350 – $700" },
  { value: "700-9999", label: "$700 and above" },
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export function RoomsExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [capacity, setCapacity] = useState("0");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("recommended");

  const results = useMemo(() => {
    const [min, max] = price === "all" ? [0, Infinity] : price.split("-").map(Number);
    const list = rooms.filter(
      (r) =>
        (category === "All" || r.category === category) &&
        r.maxGuests >= Number(capacity) &&
        r.price >= min &&
        r.price <= max,
    );
    return [...list].sort((a, b) =>
      sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : a.recommendedRank - b.recommendedRank,
    );
  }, [category, capacity, price, sort]);

  const filtersActive = category !== "All" || capacity !== "0" || price !== "all";
  const reset = () => {
    setCategory("All");
    setCapacity("0");
    setPrice("all");
    setSort("recommended");
  };

  const selectCls = "field !min-h-11 !py-2";

  return (
    <div>
      <div className="border border-sand bg-white p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:items-end">
          <div role="group" aria-labelledby="cat-label">
            <p id="cat-label" className="field-label">
              Room category
            </p>
            <div className="flex flex-wrap gap-2">
              {roomCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    category === c ? "border-forest bg-forest text-ivory" : "border-[#b9ad97] text-forest hover:border-forest"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="f-capacity" className="field-label">
              Guest capacity
            </label>
            <select id="f-capacity" className={selectCls} value={capacity} onChange={(e) => setCapacity(e.target.value)}>
              {capacityOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-price" className="field-label">
              Price range (demo)
            </label>
            <select id="f-price" className={selectCls} value={price} onChange={(e) => setPrice(e.target.value)}>
              {priceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-sort" className="field-label">
              Sort by
            </label>
            <select id="f-sort" className={selectCls} value={sort} onChange={(e) => setSort(e.target.value)}>
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p role="status" aria-live="polite" className="text-sm text-charcoal/75">
          Showing <strong className="text-forest">{results.length}</strong> of {rooms.length} room types
        </p>
        {filtersActive && (
          <button type="button" onClick={reset} className="link-arrow !gap-2">
            Reset filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((room, i) => (
            <li key={room.slug}>
              <RoomCard room={room} priority={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border border-dashed border-gold-deep/50 bg-white p-12 text-center">
          <h3 className="font-serif text-3xl text-forest">No rooms match those filters</h3>
          <p className="mt-3 text-charcoal/75">Try a wider price range or a lower guest capacity.</p>
          <button type="button" onClick={reset} className="btn btn-forest mt-6">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
