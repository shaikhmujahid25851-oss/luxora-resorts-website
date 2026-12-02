import { NextResponse } from "next/server";
import { getBookingProvider } from "@/lib/booking-provider";
import { coerceStrings, contactKeys, hasErrors, validateContact, type ContactValues } from "@/lib/forms";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const values = {
    ...coerceStrings<ContactValues>(raw, contactKeys, []),
    consent: (raw as { consent?: unknown } | null)?.consent === true,
  } as ContactValues;

  const errors = validateContact(values);
  if (hasErrors(errors)) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const receipt = await getBookingProvider().submitContact(values);
  return NextResponse.json({ ok: true, demo: receipt.demo, reference: receipt.reference });
}
