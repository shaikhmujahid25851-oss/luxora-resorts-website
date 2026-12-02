"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="container-x flex flex-col items-center text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="h-section mt-4">We hit an unexpected problem.</h1>
        <p className="mt-6 max-w-lg text-charcoal/80">Please try again, or return to the homepage.</p>
        <div className="mt-8 flex gap-4">
          <button type="button" onClick={reset} className="btn btn-forest">
            Try again
          </button>
          <Link href="/" className="btn btn-outline">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
