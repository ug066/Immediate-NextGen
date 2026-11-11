import type { Metadata } from "next";
import {
  MarketsBlock,
  PrinciplesList,
  GetStartedBand,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "AI Trading Chart Analysis | Immediate Nextgen",
  description:
    "AI trading chart analysis from Immediate Nextgen. Live prices, entry signals, and chart reasoning handled by the engine around the clock.",
  alternates: {
    canonical: "https://immediatenext-gen.net/ai-trading-chart-analysis/",
  },
};

export default function AiTradingChartAnalysisPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Read The Market Like A Machine</h1>
          <p className="page-sub">
            Immediate Nextgen reads live charts the way no human can, tracking
            momentum, liquidity, and structure across dozens of markets at the
            same time.
          </p>
        </div>
      </section>

      <section className="section markets">
        <div className="container">
          <div className="markets-head">
            <div>
              <h2 className="h2">Prices The Engine Watches</h2>
            </div>
            <span className="markets-note">
              Prices Update Every Second During Open Sessions
            </span>
          </div>
          <MarketsBlock />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">How The Engine Reads Charts</h2>
          </div>
          <PrinciplesList />
        </div>
      </section>

      <GetStartedBand />
    </main>
  );
}
