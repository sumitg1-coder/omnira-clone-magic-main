import { createFileRoute } from "@tanstack/react-router";
import { Preloader } from "@/components/site/Preloader";
import { Hero, Nav, Banner } from "@/components/site/Hero";
import { Work, HowIWork } from "@/components/site/Work";
import { About, Services } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Toolkit } from "@/components/site/Toolkit";
import { Contact, Testimonials } from "@/components/site/Social";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshita — Graphic & Visual Designer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Harshita, a graphic and visual designer working across branding, packaging, social creatives and print design.",
      },
      { property: "og:title", content: "Harshita — Graphic & Visual Designer Portfolio" },
      {
        property: "og:description",
        content: "Branding, packaging and visual storytelling with a soft, colourful design language.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Work />
        <HowIWork />
        <About />
        <Experience />
        <Toolkit />
        <Services />
        <Banner />
        <Testimonials />
      </main>
      <Contact />
    </div>
  );
}
