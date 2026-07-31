import { Phone, Mail } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import a1 from "@/assets/agent-1.jpg";
import a2 from "@/assets/agent-2.jpg";
import a3 from "@/assets/agent-3.jpg";

const agents = [
  { img: a1, name: "Isabella Moreau", role: "Director, Private Clients", sales: "$420M Closed" },
  { img: a2, name: "Julian Hart", role: "Head of Waterfront Estates", sales: "$310M Closed" },
  { img: a3, name: "Richard Vance", role: "Senior Advisory Partner", sales: "$680M Closed" },
];

export function Agents() {
  return (
    <section id="agents" className="section-y">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Meet Our Agents"
          title="Advisors, Not Salespeople"
          subtitle="A small team of specialists who negotiate quietly and close decisively."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {agents.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.12}>
              <article className="group overflow-hidden rounded-[20px] border border-border bg-surface transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-luxe)]">
                <div className="overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="h-[420px] w-full object-cover object-top transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl tracking-tight">{a.name}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{a.role}</p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-gold">{a.sales}</p>
                  <div className="mt-6 flex gap-3">
                    <a
                      href="#contact"
                      aria-label={`Call ${a.name}`}
                      className="rounded-full border border-border p-3 text-gold transition-colors duration-300 hover:bg-gold hover:text-background"
                    >
                      <Phone size={15} strokeWidth={1.5} />
                    </a>
                    <a
                      href="#contact"
                      aria-label={`Email ${a.name}`}
                      className="rounded-full border border-border p-3 text-gold transition-colors duration-300 hover:bg-gold hover:text-background"
                    >
                      <Mail size={15} strokeWidth={1.5} />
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
