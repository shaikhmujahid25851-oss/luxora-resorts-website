"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/FormFields";
import { hasErrors, validateContact, type ContactValues, type Errors } from "@/lib/forms";

const empty: ContactValues = { fullName: "", email: "", phone: "", subject: "", message: "", consent: false };
const order: (keyof ContactValues)[] = ["fullName", "email", "phone", "subject", "message", "consent"];
const subjects = ["General question", "Rooms & suites", "Dining", "Spa & wellness", "Celebrations & events", "Offers", "Other"].map((s) => ({ value: s, label: s }));

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<Errors<ContactValues>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (submitted) setErrors(validateContact(next));
      return next;
    });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");
    const found = validateContact(values);
    setErrors(found);
    if (hasErrors(found)) {
      const first = order.find((k) => found[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message ?? "We could not send your message. Please try again.");
        setStatus("error");
        return;
      }
      setReference(data.reference);
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border border-gold bg-white p-8 outline-none sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-gold-deep" aria-hidden="true" />
        <h3 className="mt-5 font-serif text-3xl text-forest">Message received (demo)</h3>
        <p className="mt-4 text-charcoal/85">
          Thank you, {values.fullName.split(" ")[0]}. This is a demonstration website, so your message was not delivered to a real
          property and nobody will reply. Demo reference: <strong>{reference}</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/booking" className="btn btn-forest">
            Try the booking enquiry
          </Link>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setValues(empty);
              setErrors({});
              setSubmitted(false);
              setStatus("idle");
            }}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="space-y-5">
      {(serverError || (submitted && hasErrors(errors))) && (
        <div role="alert" className="border border-[#a6322c] bg-[#fffafa] p-4 text-sm font-semibold text-[#a6322c]">
          {serverError || "Please correct the highlighted fields below."}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="contact-fullName" label="Full name" required autoComplete="name" value={values.fullName} error={errors.fullName} onChange={(e) => update("fullName", e.target.value)} />
        <TextField id="contact-email" label="Email" type="email" required autoComplete="email" value={values.email} error={errors.email} onChange={(e) => update("email", e.target.value)} />
        <TextField id="contact-phone" label="Phone (optional)" type="tel" autoComplete="tel" value={values.phone} error={errors.phone} onChange={(e) => update("phone", e.target.value)} />
        <SelectField id="contact-subject" label="Subject" required placeholder="Select a subject" options={subjects} value={values.subject} error={errors.subject} onChange={(e) => update("subject", e.target.value)} />
      </div>
      <TextAreaField id="contact-message" label="Message" required maxLength={2000} value={values.message} error={errors.message} onChange={(e) => update("message", e.target.value)} />
      <CheckboxField id="contact-consent" checked={values.consent} error={errors.consent} onChange={(v) => update("consent", v)}>
        I consent to LUXORA RESORTS using these details to respond to my message (see the{" "}
        <Link href="/privacy" className="font-semibold text-forest underline underline-offset-4">
          Privacy Policy
        </Link>
        ). <span className="text-gold-deep">*</span>
      </CheckboxField>
      <button type="submit" className="btn btn-forest" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          "Send Message"
        )}
      </button>
      <p className="text-xs text-charcoal/70">Demo form — messages are validated but not delivered to a real inbox.</p>
    </form>
  );
}
