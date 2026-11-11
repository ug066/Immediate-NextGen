const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#009AFD",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function BotIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <rect x="4.5" y="8" width="15" height="11" rx="3" />
      <circle cx="9" cy="13.5" r="1.3" fill="#009AFD" stroke="none" />
      <circle cx="15" cy="13.5" r="1.3" fill="#009AFD" stroke="none" />
      <path d="M12 8 V5" />
      <circle cx="12" cy="4" r="1.4" />
    </svg>
  );
}

export function BoltIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <path d="M13 2 L4.5 13.5 H10 L9 22 L19 10 H13 Z" fill="#009AFD" />
    </svg>
  );
}

export function ShieldIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <path d="M12 3 L19 5.8 V11 C19 15.8 16.2 19.1 12 21 C7.8 19.1 5 15.8 5 11 V5.8 Z" />
      <path d="M9 11.5 L11.2 13.7 L15.5 9.5" />
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <ellipse cx="12" cy="12" rx="3.6" ry="8.5" />
      <path d="M3.8 12 H20.2" />
    </svg>
  );
}

export function DocsIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <path d="M7 3 H14 L18 7 V20 A1 1 0 0 1 17 21 H7 A1 1 0 0 1 6 20 V4 A1 1 0 0 1 7 3 Z" />
      <path d="M14 3 V7 H18" />
      <path d="M9.5 12 H14.5 M9.5 16 H14.5" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5 V7.5 A4 4 0 0 1 16 7.5 V10.5" />
      <circle cx="12" cy="15.5" r="1.4" fill="#009AFD" stroke="none" />
    </svg>
  );
}

export const featureIcons = [
  BotIcon,
  BoltIcon,
  ShieldIcon,
  GlobeIcon,
  DocsIcon,
  LockIcon,
];
