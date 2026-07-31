import { Check } from "lucide-react";
import { Reveal } from "./ui";
import lifestyle from "@/assets/lifestyle.jpg";

const points = [
  "Private chef, chauffeur and estate staffing arranged before arrival",
  "Members-only access to marinas, jets and alpine retreats",
  "Interior architecture by award-winning ateliers",
  "24/7 estate management across every residence you own",
];

export function LuxuryLifestyle() {
  return (
    <section id="lifestyle" className="section-y">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <Reveal>
          <div className="group overflow-hidden rounded-[20px] border border-border">
            <img
              src={lifestyle}
              alt="Opulent modern living room interior"
              loading="lazy"
              width={1400}
              height={1000}
              className="h-[520px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="eyebrow">Luxury Lifestyle</p>
          <h2 className="mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            More Than an Address — <span className="text-gold italic">a Way of Living</span>
          </h2>
          <span className="gold-rule mt-6" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Our private-client team designs the life inside the walls: staffing, art placement,
            security and seasonal travel between your residences.
          </p>

          <ul className="mt-10 space-y-5">
            {points.map((p) => (
              <li key={p} className="flex gap-4 text-sm leading-relaxed text-muted-foreground">
                <Check size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" />
                {p}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-11 inline-flex rounded-full border border-gold/60 px-8 py-3.5 text-sm tracking-wide text-gold transition-all duration-300 hover:bg-gold hover:text-background"
          >
            Discover the Experience
          </a>
        </Reveal>
      </div>
    </section>
  );
}
