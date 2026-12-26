import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import FlavorLineup from "@/components/FlavorLineup";
import Ingredients from "@/components/Ingredients";
import Pairings from "@/components/Pairings";
import HeatClub from "@/components/HeatClub";
import Footer from "@/components/Footer";

const TICKER_ITEMS = [
  "Slow-roasted",
  "Small batch",
  "Oak-smoked",
  "No preservatives",
  "Bottled in Brooklyn",
  "Bring the heat",
];

const CLUB_TICKER_ITEMS = [
  "Join the Heat Club",
  "15% off your first jar",
  "First dibs on small-batch drops",
  "No spam — just heat",
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />

        <div className="border-y border-cream/10 bg-ink py-4 text-cream sm:py-5">
          <Marquee items={TICKER_ITEMS} />
        </div>

        <Manifesto />
        <FlavorLineup />
        <Ingredients />
        <Pairings />
        <HeatClub />

        <div className="border-y border-cream/10 bg-ink py-4 text-cream sm:py-5">
          <Marquee items={CLUB_TICKER_ITEMS} speed="fast" />
        </div>
      </main>
      <Footer />
    </>
  );
}
