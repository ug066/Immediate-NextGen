import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Risk Disclosure | Immediate Nextgen",
  description: "Important risk information every Immediate Nextgen trader should read before trading.",
  alternates: {
    canonical: "https://immediatenext-gen.net/risk-disclosure/",
  },
};

export default function RiskDisclosurePage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Risk Disclosure</h1>
          <p className="page-sub">
            Important risk information every trader should read before
            connecting capital.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-body">
          <p className="legal-updated">Last Updated: 10 November 2026</p>

          <h2>General Risk Warning</h2>
          <p>
            Trading financial markets involves substantial risk and is not
            suitable for every investor. You should carefully consider your
            objectives, level of experience, and risk appetite before trading.
          </p>

          <h2>Market Risk</h2>
          <p>
            Prices of cryptocurrencies, forex pairs, and commodities can move
            sharply in either direction. Rapid price changes may result in
            losses that exceed your expectations.
          </p>

          <h2>Automated Trading Risk</h2>
          <p>
            The Immediate Nextgen engine follows predefined rules, but no
            algorithm can predict the market with certainty. Technical
            failures, exchange delays, or connectivity issues can affect
            execution.
          </p>

          <h2>No Guarantee Of Returns</h2>
          <p>
            Past performance of the engine or any trader does not guarantee
            future results. Profit figures shown on this website are
            illustrative and do not represent a promise of earnings.
          </p>

          <h2>Seek Professional Advice</h2>
          <p>
            If you are unsure whether trading is right for you, speak to a
            licensed financial advisor before connecting any capital.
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
