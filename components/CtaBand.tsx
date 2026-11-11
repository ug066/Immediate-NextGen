export default function CtaBand({
  label = "Start Trading Free",
  href = "/#get-started",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <div className="cta-band">
      <a className="btn btn-accent" href={href}>
        {label}
      </a>
    </div>
  );
}
