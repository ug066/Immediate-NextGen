import Image from "next/image";
import SignupForm from "@/components/SignupForm";
import { featureIcons } from "@/components/icons";
import {
  features,
  steps,
  gsSteps,
  marketRows,
  principles,
  securityRows,
  reviews,
  faqs,
} from "@/components/content";

export function FeatureRows() {
  return (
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
  );
}

export function StepsList() {
  return (
    <div className="steps">
      {steps.map((s) => (
        <div className="step" key={s.num}>
          <div className="step-num">{s.num}</div>
          <h3 className="step-title">{s.title}</h3>
          <p className="step-copy">{s.copy}</p>
        </div>
      ))}
    </div>
  );
}

export function WhatIsBlock({ heading }: { heading: string }) {
  return (
    <>
      <div className="platform-grid">
        <div>
        <h2 className="h2 platform-h2">{heading}</h2>
        <p className="lede">
          Immediate Nextgen is an autonomous trading engine that reads the
          market, finds the setup, and{" "}
          <span className="accent">executes the trade</span> before the
          window closes.
        </p>
        <p className="platform-body">
          Connect it to your exchange, pick a risk profile, and walk away. The
          engine handles entries, exits, and position sizing around the clock,
          using momentum, liquidity mapping, and strict drawdown rules. Every
          decision is logged. Every trade is verifiable.
        </p>
        </div>
        <div className="platform-right">
        <div
          className="phone-stage"
          role="img"
          aria-label="Immediate Nextgen mobile app showing a USD balance, global session status and a watchlist of major markets (sample data)"
        >
          <div className="phone" aria-hidden="true">
            <span className="phone-btn phone-btn--action"></span>
            <span className="phone-btn phone-btn--vol-up"></span>
            <span className="phone-btn phone-btn--vol-down"></span>
            <span className="phone-btn phone-btn--power"></span>
            <div className="phone-screen">
              <div className="phone-island"></div>
              <div className="ph-status">
                <span className="ph-time">10:02</span>
                <span className="ph-icons">
                  <svg viewBox="0 0 18 12" width="17" height="11" aria-hidden="true">
                    <rect x="0" y="8" width="3" height="4" rx="0.8"></rect>
                    <rect x="5" y="5.5" width="3" height="6.5" rx="0.8"></rect>
                    <rect x="10" y="3" width="3" height="9" rx="0.8"></rect>
                    <rect x="15" y="0" width="3" height="12" rx="0.8"></rect>
                  </svg>
                  <svg viewBox="0 0 16 12" width="15" height="11" aria-hidden="true">
                    <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.3-1.3A10.6 10.6 0 0 0 8 .4C5.1.4 2.4 1.5.5 3.4l1.3 1.3A8.8 8.8 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.5l1.3-1.3A7 7 0 0 0 8 4c-1.9 0-3.7.7-5 2l1.3 1.3c1-1 2.3-1.5 3.7-1.5ZM8 9.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"></path>
                  </svg>
                  <span className="ph-batt">
                    <span></span>
                  </span>
                </span>
              </div>
              <div className="ph-head">
                <span className="ph-brand">
                  <Image
                    src="/Immediate-Next-Gen-logo.webp"
                    alt="Immediate Nextgen"
                    width={112}
                    height={16}
                    style={{ height: 15, width: "auto" }}
                  />
                </span>
                <span className="ph-chip">UTC</span>
              </div>
              <div className="ph-balance">
                <span className="ph-label">Portfolio Value</span>
                <strong className="ph-amount">$12,480.50</strong>
                <span className="ph-delta">▲ $186.20 (1.51%) Today</span>
              </div>
              <div className="ph-session">
                <span className="ph-dot"></span>
                <span>
                  <b>Global Session Open</b> · Markets Run Around The Clock
                </span>
              </div>
              <div className="ph-card">
                <div className="ph-card-top">
                  <span className="ph-pair">BTC/USD</span>
                  <span className="ph-tabs">
                    <i>1H</i>
                    <i className="on">1D</i>
                    <i>1W</i>
                  </span>
                </div>
                <svg
                  className="ph-chart"
                  viewBox="0 0 280 84"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="phFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#009AFD" stopOpacity="0.28"></stop>
                      <stop offset="1" stopColor="#009AFD" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path
                    d="M4.00 79.62 L10.97 79.35 L17.95 80.00 L24.92 73.26 L31.90 75.96 L38.87 76.66 L45.85 69.61 L52.82 67.67 L59.79 69.91 L66.77 66.15 L73.74 66.81 L80.72 67.30 L87.69 62.26 L94.67 57.90 L101.64 55.61 L108.62 50.75 L115.59 44.42 L122.56 39.10 L129.54 39.72 L136.51 37.34 L143.49 30.62 L150.46 26.96 L157.44 20.68 L164.41 19.53 L171.38 20.71 L178.36 14.54 L185.33 17.28 L192.31 14.77 L199.28 13.94 L206.26 16.20 L213.23 19.48 L220.21 16.52 L227.18 12.37 L234.15 13.43 L241.13 10.71 L248.10 12.80 L255.08 8.27 L262.05 4.00 L269.03 8.27 L276.00 8.88 L276.00 84 L4.00 84 Z"
                    fill="url(#phFill)"
                  ></path>
                  <path
                    d="M4.00 79.62 L10.97 79.35 L17.95 80.00 L24.92 73.26 L31.90 75.96 L38.87 76.66 L45.85 69.61 L52.82 67.67 L59.79 69.91 L66.77 66.15 L73.74 66.81 L80.72 67.30 L87.69 62.26 L94.67 57.90 L101.64 55.61 L108.62 50.75 L115.59 44.42 L122.56 39.10 L129.54 39.72 L136.51 37.34 L143.49 30.62 L150.46 26.96 L157.44 20.68 L164.41 19.53 L171.38 20.71 L178.36 14.54 L185.33 17.28 L192.31 14.77 L199.28 13.94 L206.26 16.20 L213.23 19.48 L220.21 16.52 L227.18 12.37 L234.15 13.43 L241.13 10.71 L248.10 12.80 L255.08 8.27 L262.05 4.00 L269.03 8.27 L276.00 8.88"
                    fill="none"
                    stroke="#009AFD"
                    strokeWidth="2"
                  ></path>
                </svg>
              </div>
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
              <div className="ph-home" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <div className="platform-aside">
        <div className="micro-marquee">
          <div className="marquee-track">
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Full custody
              of your funds at all times
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Read only
              exchange access with no withdrawal rights
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> A transparent
              trade log with complete history
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Bank grade
              encryption on every connection
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Full custody
              of your funds at all times
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Read only
              exchange access with no withdrawal rights
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> A transparent
              trade log with complete history
            </span>
            <span className="tick-item">
              <span className="tick-dot" aria-hidden="true" /> Bank grade
              encryption on every connection
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export function MarketsChart() {
  return (
    <div className="mkt-chart" aria-hidden="true">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#009AFD" stopOpacity="0.26" />
            <stop offset="1" stopColor="#009AFD" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="1440"
            y2={y}
            stroke="#DCE7F0"
            strokeWidth="1"
          />
        ))}
        <path
          d="M0 320 C 90 306, 150 318, 240 300 C 330 282, 390 296, 480 262 C 570 228, 630 240, 720 212 C 810 184, 870 196, 960 158 C 1050 120, 1110 132, 1200 96 C 1290 60, 1360 70, 1440 52 L 1440 400 L 0 400 Z"
          fill="url(#area)"
        />
        <path
          d="M0 320 C 90 306, 150 318, 240 300 C 330 282, 390 296, 480 262 C 570 228, 630 240, 720 212 C 810 184, 870 196, 960 158 C 1050 120, 1110 132, 1200 96 C 1290 60, 1360 70, 1440 52"
          fill="none"
          stroke="#009AFD"
          strokeWidth="3"
        />
        <line
          x1="480"
          y1="262"
          x2="1440"
          y2="262"
          stroke="#B7C6D6"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
        <circle cx="480" cy="262" r="6" fill="#009AFD" />
        <circle cx="960" cy="158" r="6" fill="#009AFD" />
        <text x="468" y="238" fill="#007ACC" fontSize="14" fontWeight="600">
          Entry
        </text>
        <text x="948" y="134" fill="#007ACC" fontSize="14" fontWeight="600">
          Scaling Out
        </text>
        <text x="1430" y="248" fill="#8A9288" fontSize="13" textAnchor="end">
          Trailing Stop
        </text>
        <text x="24" y="44" fill="#8A9288" fontSize="12" letterSpacing="3">
          Cumulative Return
        </text>
        <text
          x="1416"
          y="44"
          fill="#101410"
          fontSize="28"
          fontWeight="700"
          textAnchor="end"
        >
          +142.8%
        </text>
      </svg>
    </div>
  );
}

export function MarketsBlock() {
  return (
    <>
      <div className="mkt">
        <div className="mkt-head">
          <span>Market</span>
          <span>Last Price</span>
          <span>24 Hour Change</span>
          <span>Signal</span>
        </div>
        {marketRows.map((m) => (
          <div className="mkt-row" key={m.pair}>
            <span className="mkt-pair">{m.pair}</span>
            <span className="mkt-price">{m.price}</span>
            <span className={`mkt-change ${m.up ? "up" : "down"}`}>
              {m.change}
            </span>
            <span className="mkt-signal">
              <span className={`sig-dot ${m.signal === "Hold" ? "" : "buy"}`} />
              {m.signal}
            </span>
          </div>
        ))}
      </div>
      <MarketsChart />
      <p className="mkt-note">
        Coverage grows monthly. New pairs are added after 90 days of simulated
        trading with a positive expectancy.
      </p>
    </>
  );
}

export function PrinciplesList() {
  return (
    <div className="principles">
      {principles.map((p) => (
        <div className="principle" key={p.num}>
          <span className="principle-idx">{p.num}</span>
          <div>
            <h3>{p.title}</h3>
            <p>{p.copy}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SecurityRows() {
  return (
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
  );
}

export function ReviewsList() {
  return (
    <div className="review-list">
      {reviews.map((r) => (
        <div className={`review-block${r.alt ? " alt" : ""}`} key={r.name}>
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
  );
}

export function FaqList() {
  return (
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
  );
}

export function GetStartedBand() {
  return (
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
                  <span className="gs-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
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
  );
}
