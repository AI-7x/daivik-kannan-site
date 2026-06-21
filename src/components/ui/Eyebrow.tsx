/**
 * The numbered section label, e.g.  "— 02 — Experience" with an accent tick
 * that draws out when the surrounding [data-reveal] block enters view.
 * Server component.
 */
export default function Eyebrow({ n, label }: { n: string; label: string }) {
  return (
    <p className="eyebrow">
      <span className="tick" aria-hidden="true" />
      {n} — {label}
    </p>
  );
}
