import { Quote } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const testimonials = [
  {
    quote:
      "They found a Como estate that was never listed. Two viewings, one week, done — with complete discretion.",
    name: "A. Karlsson",
    role: "Private Investor, Stockholm",
  },
  {
    quote:
      "The level of preparation was extraordinary. Every question I hadn't thought to ask was already answered.",
    name: "M. Al-Rashid",
    role: "Family Office, Dubai",
  },
  {
    quote:
      "Three residences purchased through them in six years. I have never once needed a second opinion.",
    name: "E. Whitfield",
    role: "Founder, London",
  },
];

export function Testimonials() {
  return (
    <section className="section-y bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Client Testimonials" title="Quietly Recommended" />

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-[20px] border border-border bg-card p-9 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40">
                <Quote size={26} strokeWidth={1.2} className="text-gold" />
                <blockquote className="mt-7 flex-1 font-display text-xl leading-relaxed text-foreground/90 italic">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-6">
                  <p className="text-sm text-foreground">{t.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
