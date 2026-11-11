import type { Metadata } from "next";
import Image from "next/image";
import SignupForm from "@/components/SignupForm";
import TradingViewWidget from "@/components/TradingViewWidget";
import CtaBand from "@/components/CtaBand";
import { featureIcons } from "@/components/icons";
import { WhatIsBlock } from "@/components/sections";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://immediatenext-gen.net/",
  },
};

const stats = [
  { value: "$2.4B", label: "Monthly Volume" },
  { value: "99.98%", label: "Uptime" },
  { value: "38", label: "Markets Covered" },
  { value: "0.08s", label: "Median Execution" },
];

const features = [
  {
    idx: "01",
    title: "Autonomous Trading",
    copy: "The engine scans global markets around the clock and opens a position the moment a setup appears. You never miss a move again.",
    alt: false,
  },
  {
    idx: "02",
    title: "Millisecond Execution",
    copy: "Entries and exits are placed faster than any human can click. Speed is the difference between a good price and a great one.",
    alt: true,
  },
  {
    idx: "03",
    title: "Risk Management",
    copy: "Position sizing, stop losses, and daily drawdown limits are enforced on every single trade. The engine protects your capital before it chases returns.",
    alt: false,
  },
  {
    idx: "04",
    title: "Multi Market Coverage",
    copy: "Trade crypto, forex, and commodities from one connected account. One engine, dozens of opportunities.",
    alt: true,
  },
  {
    idx: "05",
    title: "Transparent Trade Logs",
    copy: "Every decision is logged with entry, exit, and reasoning. Export your complete history at any time. No black box.",
    alt: false,
  },
  {
    idx: "06",
    title: "Full Fund Custody",
    copy: "Your capital stays inside your exchange account. Immediate Nextgen never holds, moves, or touches your money.",
    alt: true,
  },
];

const steps = [
  {
    num: "01",
    title: "Connect Your Exchange",
    copy: "Link Binance, Bybit, or Coinbase with a read only API key. You keep full custody of your funds at all times.",
  },
  {
    num: "02",
    title: "Choose Your Risk Profile",
    copy: "Pick Conservative, Balanced, or Aggressive, then fine tune position sizing, stop losses, and your daily drawdown limit.",
  },
  {
    num: "03",
    title: "Approve The Rulebook",
    copy: "Review the exact strategy the engine will run. Change any parameter you want, then approve it with one click.",
  },
  {
    num: "04",
    title: "Withdraw Anytime",
    copy: "Funds stay in your exchange account. No lockups, no withdrawal delays, and no hidden conditions.",
  },
];

const gsSteps = [
  "Fill the form and submit your details",
  "Our team verifies your account within 24 hours",
  "Connect your exchange and the engine starts scanning",
];

const principles = [
  {
    num: "01",
    title: "Momentum First",
    copy: "We only enter when volume and direction agree. Weak setups are filtered out before they can cost you money.",
  },
  {
    num: "02",
    title: "Risk Before Reward",
    copy: "Position size is capped per trade, per day, and per drawdown. Capital protection always comes first.",
  },
  {
    num: "03",
    title: "Patience In Code",
    copy: "The bot averages six trades per day. Waiting for the right setup is built into the engine itself.",
  },
];

const securityRows = [
  {
    idx: "01",
    title: "Read Only Access",
    copy: "The API keys you connect can place trades but can never withdraw funds. Withdrawals stay under your control, always.",
  },
  {
    idx: "02",
    title: "Custody Stays With You",
    copy: "Your money never leaves your exchange account. Immediate Nextgen has no access to your balance, your wallet, or your withdrawals.",
  },
  {
    idx: "03",
    title: "Bank Grade Encryption",
    copy: "Every connection uses TLS encryption built to the same standards banks rely on. Your personal data is never sold or shared.",
  },
  {
    idx: "04",
    title: "A Full Audit Trail",
    copy: "Every trade is recorded with entry, exit, and reasoning. You can review the complete history whenever you want.",
  },
];

const reviews = [
  {
    stars: "★★★★★",
    text: "I connected my Bybit account on a Sunday night, checked in the following Friday, and the bot had quietly compounded eleven percent while I was at work.",
    name: "Oliver Bennett",
    role: "Software Engineer, London",
    alt: false,
  },
  {
    stars: "★★★★★",
    text: "The risk controls saved me during the last correction. My account stayed flat while the market dropped hard, and that alone convinced me.",
    name: "Emma Hoffmann",
    role: "Business Owner, Berlin",
    alt: true,
  },
  {
    stars: "★★★★★",
    text: "I have tried four bots before this one. Immediate Nextgen is the first that actually matches its backtested results.",
    name: "Lucas Meyer",
    role: "Market Analyst, Zurich",
    alt: false,
  },
];

const faqs = [
  {
    q: "Is Immediate Nextgen Safe To Use?",
    a: "Yes. The bot connects with read only API keys, which means it can trade but can never withdraw your funds. Your capital stays in your own exchange account.",
  },
  {
    q: "Which Exchanges Does It Support?",
    a: "Immediate Nextgen works with Binance, Bybit, and Coinbase. More exchanges are added every quarter.",
  },
  {
    q: "How Much Money Do I Need To Start?",
    a: "You can start with as little as 250 USD. The engine adjusts position sizing to match your balance automatically.",
  },
  {
    q: "Do I Need Trading Experience?",
    a: "No. The bot makes every decision for you. You choose your risk profile once and the engine handles the rest.",
  },
  {
    q: "Can I Withdraw My Money Anytime?",
    a: "Yes. There are no lockups and no withdrawal delays. Your funds stay in your exchange account the entire time.",
  },
  {
    q: "How Do I Get Started?",
    a: "Fill the signup form, verify your details, and connect your exchange. The engine starts scanning from the first minute.",
  },
];

export default function Home() {
  return (
    <main id="top">
      {/* 01 Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                Immediate <span className="accent">Nextgen</span>
                <br />
                <span className="hero-line2">
                  Trading On <span className="outline">Autopilot</span>
                </span>
              </h1>
              <p className="hero-sub">
                Immediate Nextgen is a fully automated trading bot that scans
                global markets, executes entries in milliseconds, and manages
                risk while you sleep. No charts to watch. No emotions
                involved.
              </p>
              <div className="hero-cta">
                <a className="btn btn-accent" href="/#get-started">
                  Start Trading Free
                </a>
                <a className="text-link" href="/#how">
                  See How It Works
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="stats" aria-label="Platform statistics">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-num">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 What Is Immediate Nextgen? */}
      <section className="section" id="what">
        <div className="container">
          <WhatIsBlock heading="What Is Immediate Nextgen?" />
        </div>
      </section>

      {/* 03 Features */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Everything The Bot Does For You</h2>
          </div>
          <div className="feature-list">
            {features.map((f, i) => {
              const FeatureIcon = featureIcons[i % featureIcons.length];
              return (
                <div className={`feature-row${f.alt ? " alt" : ""}`} key={f.idx}>
                  <span className="feature-icon">
                    <FeatureIcon />
                  </span>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-copy">{f.copy}</p>
                </div>
              );
            })}
          </div>
          <CtaBand title="Ready To Start Trading?" />
        </div>
      </section>

      {/* 04 How It Works */}
      <section className="section" id="how">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Four Steps To Autopilot</h2>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-copy">{s.copy}</p>
              </div>
            ))}
          </div>
          <CtaBand
            title="Set Up Your Autopilot In Minutes"
            sub="Four steps and three minutes. That is all it takes to hand your trading to the engine."
            label="Get Started Now"
          />
        </div>
      </section>

      {/* 05 Get Started */}
      <section className="get-started" id="get-started">
        <div className="container">
          <div className="gs-grid">
            <div className="gs-left">
              <h2 className="h2">Create Your Account In Three Minutes</h2>
              <p className="gs-lede">
                Joining takes less than three minutes. Fill the form, verify
                your details, connect your exchange, and Immediate Nextgen
                starts working from the very first minute.
              </p>
              <ul className="gs-list">
                {gsSteps.map((s, i) => (
                  <li key={s}>
                    <span className="gs-num">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="gs-right">
              <SignupForm />
            </div>
          </div>
        </div>
      </section>

      {/* 06 Live Market Data */}
      <section className="section markets markets-dark" id="markets">
        <div className="container">
          <div className="markets-head">
            <div>
              <h2 className="h2">Live Market Data</h2>
            </div>
            <span className="markets-note">
              Prices Update Every Second During Open Sessions
            </span>
          </div>
          <TradingViewWidget />
        </div>
      </section>

      {/* 07 Why Immediate Nextgen? */}
      <section className="section" id="why">
        <div className="container">
          <div className="why-grid">
            <div className="why-left">
              <h2 className="h2">Why Immediate Nextgen?</h2>
              <p className="strategy-lede">
                Three reasons traders switch to Immediate Nextgen and never
                look back.
              </p>
              <div className="principles">
                {principles.map((p) => (
                  <div className="principle" key={p.num}>
                    <h3>{p.title}</h3>
                    <p>{p.copy}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="why-right">
              <div
                className="tablet-stage"
                role="img"
                aria-label="Immediate Nextgen tablet app showing a live chart and watchlist (sample data)"
              >
                <div className="tablet" aria-hidden="true">
                  <span className="tablet-btn tablet-btn--action"></span>
                  <span className="tablet-btn tablet-btn--vol-up"></span>
                  <span className="tablet-btn tablet-btn--vol-down"></span>
                  <span className="tablet-btn tablet-btn--power"></span>
                  <div className="tablet-screen">
                    <div className="lp-inner">
                      <div className="lp-topbar">
                        <span className="ph-brand">
                          <Image
                            src="/Immediate-Next-Gen-logo.webp"
                            alt=""
                            width={98}
                            height={14}
                            style={{ height: 13, width: "auto" }}
                          />
                        </span>
                        <span className="ph-tabs">
                          <i className="on">Overview</i>
                          <i>Markets</i>
                          <i>History</i>
                        </span>
                        <span className="ph-chip">UTC</span>
                      </div>
                      <div className="lp-body">
                        <div className="ph-card">
                          <div className="ph-card-top">
                            <span className="ph-pair">BTC/USD</span>
                            <span className="ph-delta">+2.41% Today</span>
                            <span className="ph-tabs">
                              <i>1H</i>
                              <i className="on">1D</i>
                              <i>1W</i>
                            </span>
                          </div>
                          <svg
                            className="ph-chart lp-chart"
                            viewBox="0 0 280 84"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="lpFill" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0" stopColor="#009AFD" stopOpacity="0.28"></stop>
                                <stop offset="1" stopColor="#009AFD" stopOpacity="0"></stop>
                              </linearGradient>
                            </defs>
                            <path
                              d="M4.00 79.62 L10.97 79.35 L17.95 80.00 L24.92 73.26 L31.90 75.96 L38.87 76.66 L45.85 69.61 L52.82 67.67 L59.79 69.91 L66.77 66.15 L73.74 66.81 L80.72 67.30 L87.69 62.26 L94.67 57.90 L101.64 55.61 L108.62 50.75 L115.59 44.42 L122.56 39.10 L129.54 39.72 L136.51 37.34 L143.49 30.62 L150.46 26.96 L157.44 20.68 L164.41 19.53 L171.38 20.71 L178.36 14.54 L185.33 17.28 L192.31 14.77 L199.28 13.94 L206.26 16.20 L213.23 19.48 L220.21 16.52 L227.18 12.37 L234.15 13.43 L241.13 10.71 L248.10 12.80 L255.08 8.27 L262.05 4.00 L269.03 8.27 L276.00 8.88 L276.00 84 L4.00 84 Z"
                              fill="url(#lpFill)"
                            ></path>
                            <path
                              d="M4.00 79.62 L10.97 79.35 L17.95 80.00 L24.92 73.26 L31.90 75.96 L38.87 76.66 L45.85 69.61 L52.82 67.67 L59.79 69.91 L66.77 66.15 L73.74 66.81 L80.72 67.30 L87.69 62.26 L94.67 57.90 L101.64 55.61 L108.62 50.75 L115.59 44.42 L122.56 39.10 L129.54 39.72 L136.51 37.34 L143.49 30.62 L150.46 26.96 L157.44 20.68 L164.41 19.53 L171.38 20.71 L178.36 14.54 L185.33 17.28 L192.31 14.77 L199.28 13.94 L206.26 16.20 L213.23 19.48 L220.21 16.52 L227.18 12.37 L234.15 13.43 L241.13 10.71 L248.10 12.80 L255.08 8.27 L262.05 4.00 L269.03 8.27 L276.00 8.88"
                              fill="none"
                              stroke="#009AFD"
                              strokeWidth="2"
                            ></path>
                          </svg>
                        </div>
                        <div className="ph-card">
                          <div className="ph-list-head">
                            <span>Watchlist</span>
                            <span className="ph-sample">Sample Data</span>
                          </div>
                          <ul className="ph-list">
                            <li>
                              <span className="ph-sym">
                                <b>BTC</b>
                                <small>Bitcoin</small>
                              </span>
                              <span className="ph-spark">
                                <svg viewBox="0 0 74 26" preserveAspectRatio="none" aria-hidden="true">
                                  <path d="M2 20 L8 18 L14 14 L20 15 L26 10 L32 11 L38 6 L44 7 L50 3 L56 5 L62 2 L68 3 L68 26 L2 26 Z" fill="#009AFD" opacity="0.12"></path>
                                  <path d="M2 20 L8 18 L14 14 L20 15 L26 10 L32 11 L38 6 L44 7 L50 3 L56 5 L62 2 L68 3" fill="none" stroke="#009AFD" strokeWidth="1.4"></path>
                                </svg>
                              </span>
                              <span className="ph-price">104,320.50</span>
                            </li>
                            <li>
                              <span className="ph-sym">
                                <b>ETH</b>
                                <small>Ethereum</small>
                              </span>
                              <span className="ph-spark">
                                <svg viewBox="0 0 74 26" preserveAspectRatio="none" aria-hidden="true">
                                  <path d="M2 6 L8 8 L14 7 L20 12 L26 11 L32 16 L38 15 L44 18 L50 17 L56 21 L62 20 L68 22 L68 26 L2 26 Z" fill="#C94F4F" opacity="0.12"></path>
                                  <path d="M2 6 L8 8 L14 7 L20 12 L26 11 L32 16 L38 15 L44 18 L50 17 L56 21 L62 20 L68 22" fill="none" stroke="#C94F4F" strokeWidth="1.4"></path>
                                </svg>
                              </span>
                              <span className="ph-price">4,102.18</span>
                            </li>
                            <li>
                              <span className="ph-sym">
                                <b>SOL</b>
                                <small>Solana</small>
                              </span>
                              <span className="ph-spark">
                                <svg viewBox="0 0 74 26" preserveAspectRatio="none" aria-hidden="true">
                                  <path d="M2 16 L8 15 L14 17 L20 13 L26 14 L32 10 L38 11 L44 8 L50 9 L56 6 L62 7 L68 5 L68 26 L2 26 Z" fill="#009AFD" opacity="0.12"></path>
                                  <path d="M2 16 L8 15 L14 17 L20 13 L26 14 L32 10 L38 11 L44 8 L50 9 L56 6 L62 7 L68 5" fill="none" stroke="#009AFD" strokeWidth="1.4"></path>
                                </svg>
                              </span>
                              <span className="ph-price">231.44</span>
                            </li>
                            <li>
                              <span className="ph-sym">
                                <b>XAU</b>
                                <small>Gold</small>
                              </span>
                              <span className="ph-spark">
                                <svg viewBox="0 0 74 26" preserveAspectRatio="none" aria-hidden="true">
                                  <path d="M2 14 L8 13 L14 15 L20 12 L26 13 L32 11 L38 12 L44 10 L50 11 L56 9 L62 10 L68 8 L68 26 L2 26 Z" fill="#9AA3AD" opacity="0.12"></path>
                                  <path d="M2 14 L8 13 L14 15 L20 12 L26 13 L32 11 L38 12 L44 10 L50 11 L56 9 L62 10 L68 8" fill="none" stroke="#9AA3AD" strokeWidth="1.4"></path>
                                </svg>
                              </span>
                              <span className="ph-price">2,812.30</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 Security & Trust */}
      <section className="section" id="security">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Built To Protect Your Money First</h2>
          </div>
          <div className="sec-list">
            {securityRows.map((r) => (
              <div className="sec-row" key={r.idx}>
                <div>
                  <span className="sec-idx">{r.idx}</span>
                  <h3 className="sec-title">{r.title}</h3>
                </div>
                <p className="sec-copy">{r.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 What Traders Say */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">What Traders Say</h2>
          </div>
          <div className="review-list">
            {reviews.map((r) => (
              <div
                className={`review-block${r.alt ? " alt" : ""}`}
                key={r.name}
              >
                <div className="review-stars" aria-label="Five star rating">
                  {r.stars}
                </div>
                <blockquote className="review-text">{r.text}</blockquote>
                <div className="review-who">
                  <span className="review-name">{r.name}</span>
                  <span className="review-role">{r.role}</span>
                </div>
              </div>
            ))}
          </div>
          <CtaBand
            title="Join Thousands Of Traders"
            sub="Create your account and connect your exchange in under three minutes."
          />
        </div>
      </section>

      {/* 10 FAQs */}
      <section className="section" id="faqs">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-marker" aria-hidden="true" />
                </summary>
                <p className="faq-answer">{f.a}</p>
              </details>
            ))}
          </div>
          <CtaBand
            title="Still Have Questions?"
            sub="Our support team replies within 24 hours."
            label="Contact Us"
            href="/contact/"
          />
        </div>
      </section>
    </main>
  );
}
