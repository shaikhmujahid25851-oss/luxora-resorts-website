import { siteConfig } from "@/config/site";
import type { ContactValues, EnquiryValues } from "@/lib/forms";

/**
 * Booking provider abstraction.
 *
 * The website currently ships with a DEMO provider: it validates the enquiry and
 * returns a demo reference. Nothing is stored, emailed, charged or confirmed.
 *
 * To integrate a real booking engine / PMS / email service, implement
 * `BookingProvider` (e.g. `apiProvider`) and return it from `getBookingProvider()`
 * when `siteConfig.booking.provider === "api"`.
 */
export interface EnquiryReceipt {
  reference: string;
  demo: boolean;
  receivedAt: string;
}

export interface BookingProvider {
  submitEnquiry(data: EnquiryValues): Promise<EnquiryReceipt>;
  submitContact(data: ContactValues): Promise<EnquiryReceipt>;
}

function demoReference(prefix: string) {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-DEMO-${random}`;
}

const demoProvider: BookingProvider = {
  async submitEnquiry() {
    return { reference: demoReference("ENQ"), demo: true, receivedAt: new Date().toISOString() };
  },
  async submitContact() {
    return { reference: demoReference("MSG"), demo: true, receivedAt: new Date().toISOString() };
  },
};

export function getBookingProvider(): BookingProvider {
  // Future: if (siteConfig.booking.provider === "api") return apiProvider;
  void siteConfig.booking.provider;
  return demoProvider;
}
