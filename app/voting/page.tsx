import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/sections/PageHero";
import VotingClosed from "@/components/sections/VotingClosed";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Voting | iGA Summit Awards 2027",
  description:
    "Vote for your favourite iGaming brands and leaders in the iGaming AFRIKA Summit Awards 2027. Community voting runs 31 March to 9 April 2027.",
  path: "/voting",
  keywords: ["iGaming awards voting", "vote iGA Awards", "iGaming community vote"],
});

const VotePage = () => {
  return (
    <div className="border-b-5 border-gold-600">
      <JsonLd data={breadcrumbJsonLd("Voting", "/voting")} />
      <PageHero title="Celebrating iGaming Excellence in Africa." />
      <VotingClosed />
    </div>
  );
};

export default VotePage;
