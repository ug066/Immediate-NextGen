import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Privacy Policy | Immediate Nextgen",
  description: "How Immediate Nextgen collects, uses, and protects your personal information.",
  alternates: {
    canonical: "https://immediatenext-gen.net/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-sub">
            How Immediate Nextgen collects, uses, and protects your personal
            information.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-body">
          <p className="legal-updated">Last Updated: 10 November 2026</p>

          <h2>Information We Collect</h2>
          <p>
            We collect the details you submit through our signup form,
            including your name, email address, and phone number. We also
            collect basic usage data such as pages visited and device type.
          </p>

          <h2>How We Use Your Information</h2>
          <p>
            We use your information to create your account, respond to your
            questions, improve the platform, and send you service updates. We
            do not sell your personal data to anyone.
          </p>

          <h2>Data Security</h2>
          <p>
            All connections use TLS encryption, and access to personal data is
            limited to authorised team members. Your exchange API keys are
            stored in a form that never allows withdrawals.
          </p>

          <h2>Third Party Services</h2>
          <p>
            The platform connects to exchanges such as Binance, Bybit, and
            Coinbase. Each exchange has its own privacy policy that applies to
            your account on that exchange.
          </p>

          <h2>Your Rights</h2>
          <p>
            You can request a copy of your data, ask for corrections, or
            request deletion at any time by contacting our support team.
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
