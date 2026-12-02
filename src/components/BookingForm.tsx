"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { CheckboxField, SelectField, TextAreaField, TextField, range } from "@/components/FormFields";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { rooms } from "@/data/rooms";
import {
  addDaysISO,
  hasErrors,
  toISODate,
  validateEnquiry,
  type EnquiryValues,
  type Errors,
} from "@/lib/forms";
import { enquiryMessage } from "@/lib/whatsapp";

export type BookingPrefill = Partial<Omit<EnquiryValues, "consent">>;

const emptyValues: EnquiryValues = {
  fullName: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  adults: "2",
  children: "0",
  rooms: "1",
  roomPreference: "",
  message: "",
  consent: false,
};

const fieldOrder: (keyof EnquiryValues)[] = [
  "fullName",
  "email",
  "phone",
  "checkIn",
  "checkOut",
  "adults",
  "children",
  "rooms",
  "roomPreference",
  "message",
  "consent",
];

const roomOptions = [
  { value: "No preference", label: "No preference — advise me" },
  ...rooms.map((r) => ({ value: r.name, label: r.name })),
];

export function BookingForm({ prefill }: { prefill?: BookingPrefill }) {
  const [values, setValues] = useState<EnquiryValues>({ ...emptyValues, ...prefill });
  const [errors, setErrors] = useState<Errors<EnquiryValues>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const [today] = useState(() => toISODate(new Date()));
  const successRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "checkIn" && typeof value === "string" && value && (!next.checkOut || next.checkOut <= value)) {
        next.checkOut = addDaysISO(value, 1);
      }
      if (submitted) setErrors(validateEnquiry(next, toISODate(new Date())));
      return next;
    });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");
    const found = validateEnquiry(values, toISODate(new Date()));
    setErrors(found);
    if (hasErrors(found)) {
      const first = fieldOrder.find((k) => found[k]);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message ?? "We could not process your enquiry. Please check the form and try again.");
        setStatus("error");
        return;
      }
      setReference(data.reference);
      setStatus("success");
      requestAnimationFrame(() => {
        successRef.current?.focus();
        successRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    const waMessage = enquiryMessage("a stay", {
      Name: values.fullName,
      "Check-in": values.checkIn,
      "Check-out": values.checkOut,
      Guests: `${values.adults} adults, ${values.children} children`,
      Rooms: values.rooms,
      "Room preference": values.roomPreference,
      "Demo reference": reference,
    });
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border border-gold bg-white p-8 outline-none sm:p-12"
      >
        <CheckCircle2 className="h-10 w-10 text-gold-deep" aria-hidden="true" />
        <p className="eyebrow mt-6">Demo enquiry received</p>
        <h2 className="h-section mt-3">Thank you, {values.fullName.split(" ")[0]}.</h2>
        <p className="mt-5 max-w-2xl text-charcoal/85">
          Your enquiry has been recorded as a <strong>demonstration submission</strong>. LUXORA RESORTS is a fictional brand, so
          your details were not sent to a real property, no room has been reserved and nothing has been charged.
        </p>
        <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-sand py-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="field-label">Demo reference</dt>
            <dd className="font-semibold">{reference}</dd>
          </div>
          <div>
            <dt className="field-label">Dates requested</dt>
            <dd>
              {values.checkIn} → {values.checkOut}
            </dd>
          </div>
          <div>
            <dt className="field-label">Guests</dt>
            <dd>
              {values.adults} adult(s), {values.children} child(ren) · {values.rooms} room(s)
            </dd>
          </div>
          <div>
            <dt className="field-label">Room preference</dt>
            <dd>{values.roomPreference}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-charcoal/75">
          In a live version, our reservations team would reply to <strong>{values.email}</strong> with availability and rates.
          No availability has been checked and no booking exists.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <WhatsAppButton variant="outline" message={waMessage} label="Continue on WhatsApp" />
          <Link href="/rooms" className="btn btn-forest">
            Continue exploring rooms
          </Link>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setValues({ ...emptyValues });
              setSubmitted(false);
              setErrors({});
              setStatus("idle");
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const err = errors;
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Booking enquiry form" className="space-y-10">
      {(serverError || (submitted && hasErrors(errors))) && (
        <div role="alert" className="border border-[#a6322c] bg-[#fffafa] p-4 text-sm font-semibold text-[#a6322c]">
          {serverError || "Please correct the highlighted fields below."}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className="mb-5 font-serif text-2xl text-forest">Your details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="fullName" label="Full name" required autoComplete="name" value={values.fullName} error={err.fullName} onChange={(e) => update("fullName", e.target.value)} />
          <TextField id="email" label="Email" type="email" required autoComplete="email" inputMode="email" value={values.email} error={err.email} onChange={(e) => update("email", e.target.value)} />
          <TextField id="phone" label="Phone number" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+1 555 010 0199" value={values.phone} error={err.phone} onChange={(e) => update("phone", e.target.value)} />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-5 font-serif text-2xl text-forest">Your stay</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="checkIn" label="Check-in date" type="date" required min={today} value={values.checkIn} error={err.checkIn} onChange={(e) => update("checkIn", e.target.value)} suppressHydrationWarning />
          <TextField id="checkOut" label="Check-out date" type="date" required min={values.checkIn ? addDaysISO(values.checkIn, 1) : today} value={values.checkOut} error={err.checkOut} onChange={(e) => update("checkOut", e.target.value)} suppressHydrationWarning />
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <SelectField id="adults" label="Adults" required options={range(1, siteConfig.booking.maxAdults)} value={values.adults} error={err.adults} onChange={(e) => update("adults", e.target.value)} />
          <SelectField id="children" label="Children" options={range(0, siteConfig.booking.maxChildren)} value={values.children} error={err.children} onChange={(e) => update("children", e.target.value)} />
          <SelectField id="rooms" label="Number of rooms" required options={range(1, siteConfig.booking.maxRooms)} value={values.rooms} error={err.rooms} onChange={(e) => update("rooms", e.target.value)} />
        </div>
        <SelectField id="roomPreference" label="Room preference" required placeholder="Select a room type" options={roomOptions} value={values.roomPreference} error={err.roomPreference} onChange={(e) => update("roomPreference", e.target.value)} />
        <TextAreaField id="message" label="Special request (optional)" maxLength={1000} hint="Celebrations, dietary needs, accessibility, extra beds… up to 1,000 characters." value={values.message} error={err.message} onChange={(e) => update("message", e.target.value)} />
      </fieldset>

      <CheckboxField id="consent" checked={values.consent} error={err.consent} onChange={(v) => update("consent", v)}>
        I consent to LUXORA RESORTS using these details to respond to my enquiry, as described in the{" "}
        <Link href="/privacy" className="font-semibold text-forest underline underline-offset-4">
          Privacy Policy
        </Link>
        . <span className="text-gold-deep">*</span>
      </CheckboxField>

      <div className="space-y-4">
        <button type="submit" className="btn btn-forest w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            "Send Booking Enquiry"
          )}
        </button>
        <p className="text-xs leading-relaxed text-charcoal/70">{siteConfig.notices.booking} Never enter payment details on this site.</p>
      </div>
    </form>
  );
}
