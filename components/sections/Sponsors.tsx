"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Poppins } from "next/font/google";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowUpRight } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export interface Sponsor {
  name: string;
  /** Path under /public, e.g. "/sponsors/acme.png". Leave empty for an open slot. */
  logo?: string;
  url?: string;
}

export interface SponsorTier {
  tier: string;
  sponsors: Sponsor[];
}

// PLACEHOLDER: 2027 sponsors. Add logos to /public/sponsors and fill these in.
export const sponsorTiers: SponsorTier[] = [
  { tier: "Headline Partner", sponsors: [{ name: "Headline partner" }] },
  {
    tier: "Gold Sponsors",
    sponsors: [{ name: "Gold sponsor" }, { name: "Gold sponsor" }, { name: "Gold sponsor" }],
  },
  {
    tier: "Partners",
    sponsors: [
      { name: "Partner" },
      { name: "Partner" },
      { name: "Partner" },
      { name: "Partner" },
      { name: "Partner" },
      { name: "Partner" },
    ],
  },
];

// PLACEHOLDER: where "Become a sponsor" should go (mailto: or a page).
export const SPONSOR_ENQUIRY_URL = "#";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: d },
  }),
};

const gridCols: Record<number, string> = {
  0: "grid-cols-1",
  1: "grid-cols-1 sm:grid-cols-3",
  2: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
};

const cellHeight: Record<number, string> = {
  0: "h-40 sm:h-52 lg:h-60",
  1: "h-24 sm:h-36 lg:h-40",
  2: "h-24 sm:h-28",
};

const logoBox: Record<number, string> = {
  0: "h-20 w-64 sm:h-24 sm:w-80",
  1: "h-14 w-40",
  2: "h-10 w-28",
};

function SponsorCell({ sponsor, level }: { sponsor: Sponsor; level: number }) {
  const inner = sponsor.logo ? (
    <div className={`relative ${logoBox[level]}`}>
      <Image
        src={sponsor.logo}
        alt={sponsor.name}
        fill
        sizes="320px"
        className="object-contain opacity-70 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </div>
  ) : (
    <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-neutral-600 transition-colors group-hover:text-gold-500">
      {level === 2 ? "Your logo" : "Your brand here"}
    </span>
  );

  const cls = `group relative flex items-center justify-center bg-(--site-background) transition-colors duration-500 hover:bg-white/[0.03] ${cellHeight[level]}`;

  return sponsor.url ? (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" aria-label={sponsor.name} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="section overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
      />

      <div className="section-container">
        {/* Header */}
        <SectionHeader
          id="sponsors-heading"
          eyebrow="2027 Partners"
          title="The Brands Behind The Night"
          subtitle="The companies making the 2027 iGaming AFRIKA Summit Awards possible."
        />

        {/* Tiers */}
        <div className="space-y-10 sm:space-y-12">
          {sponsorTiers.map((t, level) => (
            <motion.div
              key={t.tier}
              variants={fadeUp}
              custom={level * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <div className="mb-4 flex items-center gap-4">
                <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-500 whitespace-nowrap">
                  {t.tier}
                </h3>
                <span className="h-px flex-1 bg-white/10" />
                <span className="font-mono text-[11px] text-neutral-600 tabular-nums">
                  {String(t.sponsors.length).padStart(2, "0")}
                </span>
              </div>

              {/* 1px gaps over a tinted backdrop draw the hairline grid */}
              <div
                className={`grid gap-px border border-white/10 bg-white/10 ${gridCols[Math.min(level, 2)]} ${
                  level === 0 ? "shadow-[0_0_80px_-20px_rgba(212,160,58,0.35)]" : ""
                }`}
              >
                {t.sponsors.map((s, i) => (
                  <SponsorCell key={`${s.name}-${i}`} sponsor={s} level={Math.min(level, 2)} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-14 sm:mt-16 flex flex-col items-start gap-6 border-y border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className={`${poppins.className} max-w-xl text-lg sm:text-xl font-medium uppercase tracking-wide text-white`}>
            Put your brand on Africa&rsquo;s biggest iGaming stage.
          </p>
          <a
            href={SPONSOR_ENQUIRY_URL}
            className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-gold-400"
          >
            Become a sponsor
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
