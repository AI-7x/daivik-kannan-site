import { profile } from "@/content/site";

export default function Footer() {
  // Static export freezes this at build time — fine for a "© year" line.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/10 py-10">
      <div className="wrap flex flex-col items-center justify-between gap-3 text-sm text-faint sm:flex-row">
        <p>
          © {year} {profile.name}
        </p>
        <a href="#top" className="link-u text-muted">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
