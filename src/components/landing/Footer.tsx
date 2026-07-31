import { Instagram, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "Company",
    links: ["About Us", "Our Agents", "Careers", "Press"],
  },
  {
    title: "Properties",
    links: ["Villas", "Penthouses", "Waterfront", "Off-Market"],
  },
  {
    title: "Contact",
    links: ["+1 (310) 555-0148", "private@maisondor.com", "9200 Sunset Blvd, Los Angeles"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="flex items-baseline gap-2">
              <span className="font-display text-2xl tracking-[0.2em]">MAISON</span>
              <span className="font-display text-2xl tracking-[0.2em] text-gold">D&apos;OR</span>
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A private brokerage representing exceptional residences in the world's most guarded
              addresses.
            </p>
            <div className="mt-8 flex gap-3">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label="Social link"
                  className="rounded-full border border-border p-3 text-gold transition-colors duration-300 hover:bg-gold hover:text-background"
                >
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold">{c.title}</p>
              <ul className="mt-6 space-y-4">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#contact"
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-gold"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Maison d&apos;Or. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
