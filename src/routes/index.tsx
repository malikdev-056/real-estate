import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { FeaturedProperties } from "@/components/landing/FeaturedProperties";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { LuxuryLifestyle } from "@/components/landing/LuxuryLifestyle";
import { Gallery } from "@/components/landing/Gallery";
import { Agents } from "@/components/landing/Agents";
import { Testimonials } from "@/components/landing/Testimonials";
import { Blogs } from "@/components/landing/Blogs";
import { CallToAction } from "@/components/landing/CallToAction";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison d'Or | Luxury Villas & Premium Apartments" },
      {
        name: "description",
        content:
          "A private brokerage for exceptional homes. Explore curated luxury villas, penthouses and waterfront estates with discreet advisory service.",
      },
      { property: "og:title", content: "Maison d'Or | Luxury Villas & Premium Apartments" },
      {
        property: "og:description",
        content:
          "Discover hand-selected luxury villas and penthouses in the world's most guarded addresses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <WhyChooseUs />
        <LuxuryLifestyle />
        <Gallery />
        <Agents />
        <Testimonials />
        <Blogs />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
