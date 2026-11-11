import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Terms And Conditions | Immediate Nextgen",
  description: "The terms and conditions that govern the Immediate Nextgen platform and services.",
  alternates: {
    canonical: "https://immediatenext-gen.net/terms-and-conditions/",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Terms And Conditions</h1>
          <p className="page-sub">
            These terms govern your use of the Immediate Nextgen website and
            services.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-body">
          <p className="legal-updated">Last Updated: 10 November 2026</p>

          <h2>Acceptance Of These Terms</h2>
          <p>
            By accessing or using the Immediate Nextgen website and services,
            you agree to be bound by these terms. If you do not agree, please
            do not use the platform.
          </p>

          <h2>The Service</h2>
          <p>
            Immediate Nextgen provides an automated trading engine that
            connects to third party exchanges using read only API keys. We do
            not hold, store, or control your funds at any time.
          </p>

          <h2>Your Responsibilities</h2>
          <p>
            You are responsible for keeping your exchange credentials secure,
            reviewing your risk settings, and complying with the laws of your
            country. You must be at least 18 years old to use the service.
          </p>

          <h2>Risk Acknowledgment</h2>
          <p>
            Trading involves significant risk. You acknowledge that you may
            lose part or all of your trading capital, and you agree to trade
            only with funds you can afford to lose.
          </p>

          <h2>Limitation Of Liability</h2>
          <p>
            Immediate Nextgen is provided on an as is basis. We are not liable
            for losses caused by market conditions, exchange outages, or
            technical failures beyond our control.
          </p>

          <h2>Changes To These Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of the
            platform after changes take effect means you accept the revised
            terms.
          </p>
          <CtaBand
            title="Back To Immediate Nextgen"
            sub="Everything clear? Head back to the platform and start trading."
            label="Return Home"
            href="/"
          />
        </div>
      </section>
    </main>
  );
}
