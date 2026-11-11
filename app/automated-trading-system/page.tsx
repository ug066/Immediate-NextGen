import type { Metadata } from "next";
import {
  StepsList,
  SecurityRows,
  GetStartedBand,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Automated Trading System | Immediate Nextgen",
  description:
    "The Immediate Nextgen automated trading system connects to your exchange in four steps and trades with strict risk control around the clock.",
  alternates: {
    canonical: "https://immediatenext-gen.net/automated-trading-system/",
  },
};

export default function AutomatedTradingSystemPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">The System That Trades For You</h1>
          <p className="page-sub">
            Four steps between you and a fully automated trading account. No
            charts to watch, no emotions involved, no late nights.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Four Steps To Autopilot</h2>
          </div>
          <StepsList />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Built To Protect Your Money First</h2>
          </div>
          <SecurityRows />
        </div>
      </section>

      <GetStartedBand />
    </main>
  );
}
