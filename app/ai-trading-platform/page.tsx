import type { Metadata } from "next";
import {
  WhatIsBlock,
  FeatureRows,
  GetStartedBand,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "AI Trading Platform | Immediate Nextgen",
  description:
    "Immediate Nextgen is the AI trading platform that handles entries, exits, and risk management while you live your life.",
  alternates: {
    canonical: "https://immediatenext-gen.net/ai-trading-platform/",
  },
};

export default function AiTradingPlatformPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">One Platform. Every Market. Zero Effort.</h1>
          <p className="page-sub">
            The Immediate Nextgen platform connects to your exchange, reads
            the market, and executes a disciplined strategy while you focus on
            everything else.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <WhatIsBlock heading="What Is Immediate Nextgen?" />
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

      <GetStartedBand />
    </main>
  );
}
