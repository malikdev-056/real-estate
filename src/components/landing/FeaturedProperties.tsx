import { ArrowUpRight, BedDouble, Bath, Maximize } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";

const properties = [
  {
    img: p1,
    name: "Villa Aurelia",
    location: "Lake Como, Italy",
    price: "$12,400,000",
    beds: 6,
    baths: 7,
    area: "9,200 sq ft",
  },
  {
    img: p2,
    name: "The Skyline Penthouse",
    location: "Manhattan, New York",
    price: "$18,900,000",
    beds: 4,
    baths: 5,
    area: "6,400 sq ft",
  },
  {
    img: p3,
    name: "Casa Del Mar",
    location: "Palm Beach, Florida",
    price: "$9,750,000",
    beds: 5,
    baths: 6,
    area: "7,800 sq ft",
  },
];

export function FeaturedProperties() {
  return (
    <section id="properties" className="section-y">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Featured Residences"
          title="A Curated Portfolio"
          subtitle="Every residence in our collection is hand-selected for its architecture, provenance and address."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <article className="group h-full overflow-hidden rounded-[20px] border border-border bg-surface transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-luxe)]">
                <div className="relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="h-64 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-background/70 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-gold backdrop-blur-md">
                    For Sale
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl tracking-tight">{p.name}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.location}</p>

                  <div className="mt-6 flex items-center gap-5 border-y border-border py-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <BedDouble size={15} className="text-gold" /> {p.beds}
                    </span>
                    <span className="flex items-center gap-2">
                      <Bath size={15} className="text-gold" /> {p.baths}
                    </span>
                    <span className="flex items-center gap-2">
                      <Maximize size={15} className="text-gold" /> {p.area}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="font-display text-2xl text-gold">{p.price}</p>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-gold"
                    >
                      View Details <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
