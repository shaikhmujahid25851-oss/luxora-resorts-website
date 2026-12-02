import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export const defaultOgImage = "/images/hero-pool.jpg";

export function pageMetadata({ title, description, path, image = defaultOgImage, noIndex }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: path,
      locale: siteConfig.locale,
      images: [{ url: image, width: 1600, height: 1200, alt: `${siteConfig.name} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Hotel structured data — only fields that are configured. No ratings, awards or fake claims. */
export function hotelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: siteConfig.name,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    image: `${siteConfig.url}${defaultOgImage}`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneHref,
    checkinTime: "15:00",
    checkoutTime: "11:00",
  };
}
