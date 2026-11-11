import type { Metadata } from "next";
import {
  WhatIsBlock,
  FaqList,
  GetStartedBand,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "AI Trading Assistant | Immediate Nextgen",
  description:
    "Your personal AI trading assistant from Immediate Nextgen. It never sleeps, never panics, and never misses a setup.",
  alternates: {
    canonical: "https://immediatenext-gen.net/ai-trading-assistant/",
  },
};

export default function AiTradingAssistantPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Your Personal Trading Assistant</h1>
          <p className="page-sub">
            An assistant that never sleeps, never panics, and never misses a
            setup. Hand it the rulebook and it handles the rest.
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
            <h2 className="h2">Frequently Asked Questions</h2>
          </div>
          <FaqList />
        </div>
      </section>

      <GetStartedBand />
    </main>
  );
}
