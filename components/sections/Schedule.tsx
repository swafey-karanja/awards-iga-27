"use client";

import { motion, Variants } from "framer-motion";
import { Poppins } from "next/font/google";
import SectionHeader from "@/components/ui/SectionHeader";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  location: string;
}

// Edit the evening's programme here.
export const scheduleItems: ScheduleItem[] = [
  {
    time: "18:30",
    title: "Arrival & Reception",
    description:
      "PLACEHOLDER: short description of this slot, two lines at most.",
    location: "Foyer",
  },
  {
    time: "19:00",
    title: "Performer One",
    description:
      "PLACEHOLDER: short description of this slot, two lines at most.",
    location: "Main Stage",
  },
  {
    time: "20:00",
    title: "Performer Two",
    description:
      "PLACEHOLDER: short description of this slot, two lines at most.",
    location: "Main Stage",
  },
  {
    time: "21:00",
    title: "Performer Three",
    description:
      "PLACEHOLDER: short description of this slot, two lines at most.",
    location: "Main Stage",
  },
];

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.08 },
  }),
};

export default function Schedule() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="section"
    >
      <div className="section-container">
        {/* Header */}
        <SectionHeader
          id="schedule-heading"
          eyebrow="The Programme"
          title="An Evening By The Hour"
          // subtitle="PLACEHOLDER: doors, start time and closing time in one or two short lines."
        />

        {/* Rows */}
        <ol className="border-t border-white/10">
          {scheduleItems.map((item, i) => (
            <motion.li
              key={`${item.time}-${item.title}`}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 border-b border-white/10 py-6 sm:py-7
                         md:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center md:gap-x-8 lg:grid-cols-[7rem_minmax(0,2fr)_minmax(0,1.6fr)_minmax(8rem,1fr)]"
            >
              <time className="font-mono text-lg sm:text-xl text-gold-500 tabular-nums transition-colors group-hover:text-gold-300">
                {item.time}
              </time>

              <span className="justify-self-end md:hidden font-mono text-[10px] tracking-[0.18em] uppercase text-gold-600">
                {item.location}
              </span>

              <h3
                className={`${poppins.className} col-span-2 md:col-span-1 text-sm sm:text-[15px] font-medium uppercase tracking-wide text-white`}
              >
                {item.title}
              </h3>

              <p className="col-span-2 md:col-span-1 max-w-md text-sm leading-relaxed text-neutral-400">
                {item.description}
              </p>

              <span className="hidden md:block justify-self-end font-mono text-[11px] tracking-[0.18em] uppercase text-gold-600">
                {item.location}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
