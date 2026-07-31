import { motion } from "motion/react";
import { Search, MapPin, Home, Wallet } from "lucide-react";
import heroImg from "@/assets/hero-villa.jpg";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center">
      <img
        src={heroImg}
        alt="Luxury villa with infinity pool at dusk"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-32 pb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="eyebrow"
        >
          Private Collection · Est. 1998
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
        >
          Find Your Dream <span className="text-gold italic">Luxury</span> Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24 }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Exclusive villas and premium apartments, curated for those who expect nothing less than
          extraordinary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.36 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#properties"
            className="rounded-full bg-gold px-9 py-4 text-sm font-medium tracking-wide text-background transition-all duration-300 hover:bg-gold-hover hover:shadow-[var(--shadow-gold)]"
          >
            Explore Properties
          </a>
          <a
            href="#contact"
            className="rounded-full border border-gold/60 px-9 py-4 text-sm font-medium tracking-wide text-gold transition-all duration-300 hover:bg-gold hover:text-background"
          >
            Book Consultation
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto mt-16 max-w-4xl rounded-3xl border border-border bg-surface/70 p-3 backdrop-blur-xl"
        >
          <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]">
            <Field icon={<MapPin size={16} />} label="Location" value="Beverly Hills, CA" />
            <Field icon={<Home size={16} />} label="Property Type" value="Villa" />
            <Field icon={<Wallet size={16} />} label="Budget" value="$5M – $20M" />
            <button className="flex items-center justify-center gap-2 rounded-2xl bg-gold px-7 py-4 text-sm font-medium text-background transition-colors duration-300 hover:bg-gold-hover">
              <Search size={16} /> Search
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl px-5 py-3 text-left transition-colors duration-300 hover:bg-card/60">
      <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-gold">
        {icon} {label}
      </p>
      <p className="mt-1.5 text-sm text-foreground">{value}</p>
    </div>
  );
}
