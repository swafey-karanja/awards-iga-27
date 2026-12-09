"use client";

import Hero from "@/components/sections/Hero";
import VotingClosed from "@/components/sections/VotingClosed";

const VotePage = () => {
  return (
    <div className="border-b-5 border-gold-600">
      <Hero variant="dark-centered" />
      <VotingClosed />
    </div>
  );
};

export default VotePage;
