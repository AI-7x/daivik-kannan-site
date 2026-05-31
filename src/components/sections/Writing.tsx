import { ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { writing, type WritingPost } from "@/content/site";

/**
 * Writing & thinking — a 3-up grid of short essays / notes.
 *
 * Most cards are placeholders ("coming soon") until real posts are published.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *  HOW TO TURN A PLACEHOLDER INTO A REAL, LINKED POST
 *  Edit the matching entry in  src/content/site.ts → `writing[]`.
 *  Swap the `status` line for an `href` (and keep/adjust the `tag`), e.g.
 *
 *    {
 *      title: "Why operations is where AI becomes real",
 *      excerpt: "…",
 *      tag: "Operations × AI",
 *      href: "https://www.linkedin.com/posts/abhikannan/…",  // ← add this
 *      // status: "Coming soon",                              // ← remove this
 *    }
 *
 *  Any post with an `href` renders a "Read" link (opens in a new tab);
 *  otherwise it shows the `status` line. No code changes needed here.
 * ──────────────────────────────────────────────────────────────────────────
 */

/** A single writing card. Linked when `post.href` is set, else shows status. */
function WritingCard({ post }: { post: WritingPost }) {
  return (
    <article className="glass-card p-6 flex flex-col gap-3 h-full">
      {post.tag && (
        <span className="pill text-accent self-start">{post.tag}</span>
      )}

      <h3 className="font-display text-lg text-text">{post.title}</h3>

      <p className="text-muted text-sm leading-relaxed flex-1">
        {post.excerpt}
      </p>

      {post.href ? (
        <a
          href={post.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent2"
        >
          Read
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : (
        post.status && (
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-faint">
            <Clock size={14} aria-hidden="true" />
            {post.status}
          </p>
        )
      )}
    </article>
  );
}

export default function Writing() {
  return (
    <section id="writing" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="ls ~/writing"
          title="Writing & thinking"
          kicker="Short essays and notes — coming soon. Add real posts in src/content/site.ts."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {writing.map((post, i) => (
            <Reveal as="li" key={post.title} delay={i * 0.05}>
              <WritingCard post={post} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
