import Image from "next/image";

const footerCols = [
  {
    title: "Platform",
    links: [
      { label: "AI Trading Platform", href: "/ai-trading-platform/" },
      { label: "AI Trading Chart Analysis", href: "/ai-trading-chart-analysis/" },
      { label: "Automated Trading System", href: "/automated-trading-system/" },
      { label: "Automated Trading Software", href: "/automated-trading-software/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/#what" },
      { label: "AI Trading Assistant", href: "/ai-trading-assistant/" },
      { label: "Reviews", href: "/#reviews" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms And Conditions", href: "/terms-and-conditions/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Risk Disclosure", href: "/risk-disclosure/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="brand" aria-label="Immediate Nextgen home">
              <Image
                src="/Immediate-Next-Gen-logo.webp"
                alt="Immediate Nextgen"
                width={308}
                height={44}
                className="brand-logo footer-logo"
              />
            </a>
            <p className="footer-tag">
              An autonomous trading engine built for the next generation of
              investors.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <h2 className="footer-col-title">{col.title}</h2>
              {col.links.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Immediate Nextgen. All Rights Reserved.</span>
          <span>
            Trading Involves Risk. Past Performance Does Not Guarantee Future
            Results.
          </span>
        </div>
      </div>
    </footer>
  );
}
