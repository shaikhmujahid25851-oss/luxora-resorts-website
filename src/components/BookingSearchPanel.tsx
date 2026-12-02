"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SelectField, TextField, range } from "@/components/FormFields";
import { addDaysISO, hasErrors, toISODate, validateStay, type Errors, type StayValues } from "@/lib/forms";

const initial: StayValues = { checkIn: "", checkOut: "", adults: "2", children: "0", rooms: "1" };

export function BookingSearchPanel() {
  const router = useRouter();
  const [values, setValues] = useState<StayValues>(initial);
  const [errors, setErrors] = useState<Errors<StayValues>>({});
  const [submitted, setSubmitted] = useState(false);
  const [today] = useState(() => toISODate(new Date()));

  const update = (key: keyof StayValues, value: string) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "checkIn" && value && (!next.checkOut || next.checkOut <= value)) next.checkOut = addDaysISO(value, 1);
      if (submitted) setErrors(validateStay(next, toISODate(new Date())));
      return next;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateStay(values, toISODate(new Date()));
    setErrors(found);
    if (hasErrors(found)) {
      const first = (["checkIn", "checkOut", "adults", "children", "rooms"] as const).find((k) => found[k]);
      if (first) document.getElementById(`search-${first}`)?.focus();
      return;
    }
    const params = new URLSearchParams({ ...values });
    router.push(`/booking?${params.toString()}#enquiry`);
  };

  const errorList = Object.values(errors).filter(Boolean);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Plan your stay"
      className="border-t-2 border-gold bg-ivory p-5 text-charcoal shadow-2xl sm:p-7 [&_:focus-visible]:outline-[#7a5c26]"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.25fr_0.7fr_0.7fr_0.7fr_auto] lg:items-start">
        <TextField id="search-checkIn" label="Check-in" type="date" min={today} value={values.checkIn} onChange={(e) => update("checkIn", e.target.value)} aria-invalid={errors.checkIn ? true : undefined} suppressHydrationWarning required />
        <TextField id="search-checkOut" label="Check-out" type="date" min={values.checkIn ? addDaysISO(values.checkIn, 1) : today} value={values.checkOut} onChange={(e) => update("checkOut", e.target.value)} suppressHydrationWarning required />
        <SelectField id="search-adults" label="Adults" options={range(1, 8)} value={values.adults} onChange={(e) => update("adults", e.target.value)} />
        <SelectField id="search-children" label="Children" options={range(0, 6)} value={values.children} onChange={(e) => update("children", e.target.value)} />
        <SelectField id="search-rooms" label="Rooms" options={range(1, 5)} value={values.rooms} onChange={(e) => update("rooms", e.target.value)} />
        <div className="sm:col-span-2 lg:col-span-1 lg:pt-[1.55rem]">
          <button type="submit" className="btn btn-forest h-12 w-full whitespace-nowrap lg:px-6">
            Check Availability
          </button>
        </div>
      </div>
      {errorList.length > 0 && (
        <ul role="alert" className="mt-4 space-y-1 text-sm font-semibold text-[#a6322c]">
          {errorList.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs leading-relaxed text-charcoal/70">
        Demo site: this prepares a booking enquiry for the team to review. It does not show live availability or confirm a booking.
      </p>
    </form>
  );
}
