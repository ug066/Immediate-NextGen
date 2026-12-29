"use client";

import { useEffect, useRef } from "react";

const config = {
  colorTheme: "dark",
  dateRange: "12M",
  showChart: true,
  locale: "en",
  width: "100%",
  height: "100%",
  isTransparent: true,
  showSymbolLogo: true,
  showFloatingTooltip: false,
  plotLineColorGrowing: "rgba(0, 154, 253, 1)",
  plotLineColorFalling: "rgba(201, 79, 79, 1)",
  gridLineColor: "rgba(42, 45, 49, 1)",
  scaleFontColor: "rgba(154, 163, 173, 1)",
  symbolActiveColor: "rgba(255, 255, 255, 1)",
  tabs: [
    {
      title: "Crypto",
      symbols: [
        { s: "BINANCE:BTCUSDT", d: "Bitcoin" },
        { s: "BINANCE:ETHUSDT", d: "Ethereum" },
        { s: "BINANCE:SOLUSDT", d: "Solana" },
        { s: "BINANCE:ADAUSDT", d: "Cardano" },
        { s: "BINANCE:XRPUSDT", d: "Ripple" },
        { s: "BINANCE:DOGEUSDT", d: "Dogecoin" },
      ],
    },
    {
      title: "Forex",
      symbols: [
        { s: "FX:EURUSD", d: "EUR USD" },
        { s: "FX:GBPUSD", d: "GBP USD" },
        { s: "FX:USDJPY", d: "USD JPY" },
        { s: "FX:AUDUSD", d: "AUD USD" },
        { s: "FX:USDCHF", d: "USD CHF" },
        { s: "FX:USDCAD", d: "USD CAD" },
      ],
    },
    {
      title: "Indices",
      symbols: [
        { s: "FOREXCOM:SPXUSD", d: "S&P 500" },
        { s: "FOREXCOM:NSXUSD", d: "US 100" },
        { s: "FOREXCOM:DJI", d: "Dow 30" },
        { s: "FOREXCOM:UKXGBP", d: "UK 100" },
        { s: "FOREXCOM:DAXEUR", d: "DAX" },
        { s: "TVC:GOLD", d: "Gold" },
      ],
    },
  ],
};

export default function TradingViewWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let script: HTMLScriptElement | null = null;
    let observer: IntersectionObserver | null = null;

    const load = () => {
      if (script) return;
      script = document.createElement("script");
      script.src =
        "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
      script.async = true;
      script.type = "text/javascript";
      script.text = JSON.stringify(config);
      container.appendChild(script);
      observer?.disconnect();
      observer = null;
    };

    // defer heavy widget until near viewport to keep initial load fast
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) load();
        },
        { rootMargin: "400px" }
      );
      observer.observe(container);
    } else {
      load();
    }

    return () => {
      observer?.disconnect();
      script?.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container tv-widget"
    ></div>
  );
}
