import Image from "next/image";

const navLinks = [
  { label: "AI Platform", href: "/ai-trading-platform/" },
  { label: "Chart Analysis", href: "/ai-trading-chart-analysis/" },
  { label: "Trading System", href: "/automated-trading-system/" },
  { label: "Trading Software", href: "/automated-trading-software/" },
  { label: "AI Assistant", href: "/ai-trading-assistant/" },
  { label: "Contact", href: "/contact/" },
];

export default function Header() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="/" className="brand" aria-label="Immediate Nextgen home">
          <Image
            src="/Immediate-Next-Gen-logo.webp"
            alt="Immediate Nextgen"
            width={280}
            height={40}
            preload
            style={{ height: 40, width: "auto" }}
          />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
