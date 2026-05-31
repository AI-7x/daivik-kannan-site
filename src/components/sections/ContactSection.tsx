import { Mail, Github, Linkedin, Instagram, ArrowUpRight, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { contact, socials } from "@/content/site";

/**
 * Closing contact section.
 * A centred glass card with a single prominent email CTA, the address shown as
 * monospace text, and a row of social links. All copy comes from site.ts.
 */

const ICONS: Record<string, LucideIcon> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="./contact.sh"
          title={contact.headline}
          kicker={contact.blurb}
          align="center"
        />

        <Reveal delay={0.1} className="mt-10 sm:mt-12">
          <div className="glass-card mx-auto max-w-2xl p-8 text-center sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              <span className="text-accent">$</span> open inbox
            </p>

            <p className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Let&apos;s turn a problem into{" "}
              <span className="accent-gradient-text">something that ships.</span>
            </p>

            <div className="mt-7 flex flex-col items-center gap-3">
              <a href={`mailto:${contact.email}`} className="btn-primary">
                <Mail size={18} aria-hidden="true" />
                Email me
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="font-mono text-sm text-muted transition-colors hover:text-accent"
              >
                {contact.email}
              </a>
            </div>

            <div className="mx-auto mt-8 h-px w-16 bg-line/10" aria-hidden="true" />

            <ul className="mt-8 flex flex-wrap justify-center gap-5">
              {socials.map((s) => {
                const Icon = ICONS[s.icon];
                const external = s.icon !== "mail";
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <Icon size={18} aria-hidden="true" />
                      <span>{s.label}</span>
                      {external && (
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
