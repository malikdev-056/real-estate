import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ShieldCheck, KeyRound, Gem, Globe2 } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const reasons = [
  {
    icon: Gem,
    title: "Curated Inventory",
    text: "Fewer listings, higher standards. Each property passes a 42-point provenance review.",
  },
  {
    icon: ShieldCheck,
    title: "Absolute Discretion",
    text: "Off-market access and NDA-protected viewings for clients who value privacy.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    text: "Offices across 14 cities with private-client desks in Europe, Asia and the Americas.",
  },
  {
    icon: KeyRound,
    title: "Concierge Handover",
    text: "Interiors, staffing and legal handled end-to-end long after the keys change hands.",
  },
];

const stats = [
  { value: 1280, suffix: "+", label: "Residences Sold" },
  { value: 26, suffix: " Yrs", label: "Of Experience" },
  { value: 14, suffix: "", label: "Global Offices" },
  { value: 98, suffix: "%", label: "Client Retention" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 60;
    const id = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / total, 3);
      setN(Math.round(value * progress));
      if (frame >= total) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-5xl text-gold">
      {n}
      {suffix}
    </span>
  );
}

export function WhyChooseUs() {
  return (
    <section className="section-y bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Standard Above Standards"
          subtitle="We represent a small number of extraordinary homes — and the people who deserve them."
        />

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="h-full rounded-[20px] border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40">
                <r.icon size={26} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-6 text-2xl tracking-tight">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-10 border-t border-border pt-16 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
