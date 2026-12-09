"use client";

import Hero from "@/components/sections/Hero";
import NominationsClosed from "@/components/sections/NominationsClosed";

const AwardsPage = () => {
  return (
    <div className="border-b-5 border-gold-600">
      {/* Minimal hero with background */}
      <Hero variant="dark-centered" />
      <NominationsClosed />
    </div>
  );
};

export default AwardsPage;
