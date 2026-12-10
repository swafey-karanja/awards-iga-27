import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/sections/PageHero";
import NominationsClosed from "@/components/sections/NominationsClosed";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Nominations | iGA Summit Awards 2027",
  description:
    "Nominate operators, suppliers and leaders shaping African iGaming for the iGaming AFRIKA Summit Awards 2027. Nominations open in 2027.",
  path: "/awards",
  keywords: ["iGaming award nominations", "nominate iGaming company", "iGA Awards nominations"],
});

const AwardsPage = () => {
  return (
    <div className="border-b-5 border-gold-600">
      <JsonLd data={breadcrumbJsonLd("Nominations", "/awards")} />
      <PageHero title="Celebrating iGaming Excellence in Africa." />
      <NominationsClosed />
    </div>
  );
};

export default AwardsPage;
