"use client";

import { motion, Variants } from "framer-motion";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

interface SectionHeaderProps {
  title: string;
  /** Small mono label above the title, e.g. "The Programme". */
  eyebrow?: string;
  /** Short supporting copy, shown to the right of the title on large screens. */
  subtitle?: string;
  /** Element id for the heading, so the section can use aria-labelledby. */
  id?: string;
  className?: string;
  /** @deprecated headings are always left-aligned now; kept for old call sites. */
  centered?: boolean;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/**
 * Site-wide section heading, in the style of "The Programme":
 * gold mono eyebrow, one-line gold uppercase title, optional note on the right.
 */
const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  eyebrow,
  subtitle,
  id,
  className = "",
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
    className={`flex flex-col gap-5 2xl:flex-row 2xl:items-end 2xl:justify-between 2xl:gap-12 pb-10 sm:pb-12 text-left ${className}`}
  >
    <div className="min-w-0 2xl:flex-1">
      {eyebrow && (
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-gold-500" />
            <p className="font-bold text-[12px] sm:text-xs tracking-[0.2em] uppercase text-white">
              {eyebrow}
            </p>
          </div>
      )}

      <h2
          id={id}
          className={`${poppins.className} font-semibold uppercase leading-[1.05] tracking-tight text-gold-500 text-[clamp(1.5rem,4.4vw,3.5rem)] sm:whitespace-nowrap`}
      >
        {title}
      </h2>
    </div>
    {subtitle && (
      <p className="max-w-md 2xl:max-w-xs shrink-0 text-sm leading-relaxed text-neutral-400 2xl:mb-2">
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeader;
