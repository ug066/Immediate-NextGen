import type { Metadata } from "next";
import {
  FeatureRows,
  ReviewsList,
  GetStartedBand,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Automated Trading Software | Immediate Nextgen",
  description:
    "Automated trading software from Immediate Nextgen that scans, decides, and executes in milliseconds while you sleep.",
  alternates: {
    canonical: "https://immediatenext-gen.net/automated-trading-software/",
  },
};

export default function AutomatedTradingSoftwarePage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Software That Never Sleeps</h1>
          <p className="page-sub">
            Built to scan, decide, and execute in milliseconds. Immediate
            Nextgen keeps trading while you live your life.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Everything The Bot Does For You</h2>
          </div>
          <FeatureRows />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">What Traders Say</h2>
          </div>
          <ReviewsList />
        </div>
      </section>

      <GetStartedBand />
    </main>
  );
}
