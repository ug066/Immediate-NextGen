export default function CtaBand({
  label = "Start Trading Free",
  href = "/#get-started",
  external360 = false,
}: {
  label?: string;
  href?: string;
  external360?: boolean;
}) {
  return (
    <div className="cta-band">
      {external360 ? (
        <a
          className="btn btn-accent"
          href="https://vectorai360.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      ) : (
        <a className="btn btn-accent" href={href}>
          {label}
        </a>
      )}
    </div>
  );
}
