"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "AI Platform", href: "/ai-trading-platform/" },
  { label: "Chart Analysis", href: "/ai-trading-chart-analysis/" },
  { label: "Trading System", href: "/automated-trading-system/" },
  { label: "Trading Software", href: "/automated-trading-software/" },
  { label: "AI Assistant", href: "/ai-trading-assistant/" },
  { label: "Contact", href: "/contact/" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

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
            className="brand-logo"
          />
        </a>
        <nav
          className={`nav-links${open ? " open" : ""}`}
          aria-label="Primary"
        >
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
