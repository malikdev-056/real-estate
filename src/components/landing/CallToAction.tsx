import { Reveal } from "./ui";
import hero from "@/assets/hero-villa.jpg";

export function CallToAction() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <img
        src={hero}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-[120px] text-center lg:px-10">
        <Reveal>
          <p className="eyebrow">Private Consultation</p>
          <h2 className="mt-6 text-4xl leading-[1.1] tracking-tight md:text-6xl">
            Let&apos;s Find the One <span className="text-gold italic">Worth Owning</span>
          </h2>
          <span className="gold-rule mx-auto mt-7" />
          <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-muted-foreground">
            Share what you're looking for. A senior advisor will respond personally within 24 hours.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-12 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 rounded-full border border-border bg-surface/80 px-7 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold/60 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-9 py-4 text-sm font-medium text-background transition-all duration-300 hover:bg-gold-hover hover:shadow-[var(--shadow-gold)]"
            >
              Book Consultation
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
