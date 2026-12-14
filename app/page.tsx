import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/AwardsCategories";
import FAQs from "@/components/sections/FAQ";
import NewsSection from "@/components/sections/News";
// import Schedule from "@/components/sections/Schedule";
import Gallery from "@/components/sections/Gallery";
// import MC from "@/components/sections/MC";
// import Sponsors from "@/components/sections/Sponsors";
import JsonLd from "@/components/JsonLd";
import { fetchAwardsCategories } from "@/app/services/api";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "iGA Summit Awards 2027",
  path: "/",
});

export default async function Home() {
  // Loaded on the server so search engines see the categories in the page.
  // If the API is down, the section loads them in the browser as before.
  const categories = await fetchAwardsCategories()
    .then((r) => r.categories)
    .catch(() => []);

  return (
    <div className="0verflow-hidden">
      <JsonLd data={homeJsonLd(categories)} />
      <Hero />
      <About />
      {/*<Schedule />*/}
      {/*<MC />*/}
      <Portfolio initialCategories={categories} />
        {/*<Sponsors />*/}
      <Gallery />
      <NewsSection />
      <FAQs />
    </div>
  );
}
