import { Reveal, SectionHeading } from "./ui";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import p1 from "@/assets/property-1.jpg";

const shots = [
  { img: g2, alt: "Grand staircase and chandelier", span: "lg:col-span-2 lg:row-span-2" },
  { img: g1, alt: "Marble spa bathroom", span: "" },
  { img: g3, alt: "Rooftop infinity pool at night", span: "" },
  { img: p1, alt: "Hillside glass mansion at twilight", span: "lg:col-span-2" },
];

export function Gallery() {
  return (
    <section className="section-y bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Property Gallery"
          title="Details Worth Lingering On"
        />

        <div className="mt-20 grid auto-rows-[240px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shots.map((s, i) => (
            <Reveal key={s.alt} delay={i * 0.1} className={`${s.span} h-full`}>
              <div className="group h-full overflow-hidden rounded-[20px] border border-border">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
