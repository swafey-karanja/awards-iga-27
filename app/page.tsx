import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/AwardsCategories";
import FAQs from "@/components/sections/FAQ";
import NewsSection from "@/components/sections/News";
import Schedule from "@/components/sections/Schedule";
import Gallery from "@/components/sections/Gallery";
import MC from "@/components/sections/MC";
import Sponsors from "@/components/sections/Sponsors";

export default function Home() {
  return (
    <div className="0verflow-hidden">
      <Hero />
      <About />
      <Schedule />
      <MC />
      <Portfolio />
      <Gallery />
      <NewsSection />
      <Sponsors />
      <FAQs />
    </div>
  );
}
