import { contact, socials } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

const emailSocial = socials.find((s) => s.icon === "mail");
const otherSocials = socials.filter((s) => s.icon !== "mail");

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line/10 py-24 sm:py-36">
      <div className="wrap text-center" data-reveal>
        <Eyebrow n="06" label="Contact" />
        <h2 className="mx-auto mt-6 max-w-3xl font-sans text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.02em]">
          {contact.headlineLead}{" "}
          <span className="font-serif italic font-normal text-accent">
            {contact.headlineEmphasis}
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-muted">{contact.blurb}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a
            href={emailSocial?.href ?? `mailto:${contact.email}`}
            className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 5L2 7" />
            </svg>
            {contact.email}
          </a>
          {otherSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u text-sm text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
