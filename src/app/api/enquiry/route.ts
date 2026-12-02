import { NextResponse } from "next/server";
import { getBookingProvider } from "@/lib/booking-provider";
import { addDaysISO, coerceStrings, enquiryKeys, hasErrors, validateEnquiry, type EnquiryValues } from "@/lib/forms";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const values = {
    ...coerceStrings<EnquiryValues>(raw, enquiryKeys, []),
    consent: (raw as { consent?: unknown } | null)?.consent === true,
  } as EnquiryValues;

  // Visitors may be ahead of / behind the server's clock; allow one day of tolerance.
  const serverToday = addDaysISO(new Date().toISOString().slice(0, 10), -1);
  const errors = validateEnquiry(values, serverToday);
  if (hasErrors(errors)) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const receipt = await getBookingProvider().submitEnquiry(values);
  return NextResponse.json({ ok: true, demo: receipt.demo, reference: receipt.reference });
}
