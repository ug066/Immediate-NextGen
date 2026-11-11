export default function CtaBand({
  title = "Ready To Start Trading?",
  sub = "Create your free account in under three minutes and let the engine handle the rest.",
  label = "Start Trading Free",
  href = "/#get-started",
}: {
  title?: string;
  sub?: string;
  label?: string;
  href?: string;
}) {
  return (
    <div className="cta-band">
      <h3 className="h3">{title}</h3>
      <p>{sub}</p>
      <a className="btn btn-accent" href={href}>
        {label}
      </a>
    </div>
  );
}
