import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import g3 from "@/assets/gallery-3.jpg";
import g1 from "@/assets/gallery-1.jpg";
import p2 from "@/assets/property-2.jpg";

const posts = [
  {
    img: p2,
    date: "12 June 2026",
    tag: "Market Report",
    title: "Where the World's Wealth Is Buying in 2026",
  },
  {
    img: g1,
    date: "28 May 2026",
    tag: "Design",
    title: "The Return of Stone: Marble in Contemporary Estates",
  },
  {
    img: g3,
    date: "04 May 2026",
    tag: "Lifestyle",
    title: "Rooftop Living and the New Vertical Villa",
  },
];

export function Blogs() {
  return (
    <section className="section-y">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Journal" title="Latest Insights" />

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <article className="group h-full overflow-hidden rounded-[20px] border border-border bg-surface transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-luxe)]">
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-7">
                  <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-gold">
                    {p.tag} <span className="h-px w-6 bg-border" />{" "}
                    <span className="text-muted-foreground">{p.date}</span>
                  </p>
                  <h3 className="mt-5 text-2xl leading-snug tracking-tight">{p.title}</h3>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-gold"
                  >
                    Read Article <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
