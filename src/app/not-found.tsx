import type { Metadata } from "next";
import { Logo, LogoMark } from "@/components/Logo";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x flex flex-col items-center text-center">
        <LogoMark className="h-16 w-16 text-gold-deep" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="h-display mt-4">This path leads nowhere.</h1>
        <p className="mt-6 max-w-lg text-lg text-charcoal/80">
          The page you are looking for has moved or does not exist. Let us guide you back to something beautiful.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/" variant="forest">
            Return Home
          </ButtonLink>
          <ButtonLink href="/rooms" variant="outline">
            Explore Rooms
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
        <div className="mt-16 opacity-80">
          <Logo asLink={false} />
        </div>
      </div>
    </section>
  );
}
