import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Thank You | Immediate Nextgen",
  description:
    "Your request has been received. The Immediate Nextgen team will contact you within 24 hours.",
  alternates: {
    canonical: "https://immediatenext-gen.net/thank-you/",
  },
};

export default function ThankYouPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <div className="thank-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#009AFD"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.5 12.5 L9.5 17.5 L19.5 6.5" />
            </svg>
          </div>
          <h1 className="page-title">Thank You</h1>
          <p className="page-sub">
            Your request has been received. Our team will review your details
            and contact you within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">What Happens Next?</h2>
          </div>
          <ul className="gs-list">
            <li>
              <span className="gs-num">01</span> Our team verifies your
              details
            </li>
            <li>
              <span className="gs-num">02</span> You receive a welcome message
              with your dashboard access
            </li>
            <li>
              <span className="gs-num">03</span> Connect your exchange and the
              engine starts scanning
            </li>
          </ul>
          <CtaBand label="Return Home" href="/" />
        </div>
      </section>
    </main>
  );
}
