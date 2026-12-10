"use client";

import { AnimatePresence, motion, Variants } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import Modal from "../ui/Modal";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Poppins } from "next/font/google";
import { AwardCategory } from "@/lib/types";
import { useAwardsCategories } from "@/app/hooks/useAwardsCategories";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

// ── Animation ────────────────────────────────────────────────────────────────

// Each card rises smoothly from below as it scrolls into view.
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

// ── Component ────────────────────────────────────────────────────────────────

const AwardsCategories = ({
  initialCategories,
}: {
  initialCategories?: AwardCategory[];
}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedAwardsCategory, setSelectedAwardsCategory] =
    useState<AwardCategory | null>(null);

  const {
    categories,
    isLoading,
    error: fetchError,
    refetch,
  } = useAwardsCategories(initialCategories);

  const handleCardClick = (awardsCategory: AwardCategory) => {
    setSelectedAwardsCategory(awardsCategory);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAwardsCategory(null);
  };

  // ── Loading state ────────────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <section id="awards" className="section min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="w-10 h-10 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin block mx-auto mb-4" />
          <p className="text-gray-400 text-sm font-medium">
            Loading award categories…
          </p>
        </div>
      </section>
    );
  }

  // ── Fetch error state ────────────────────────────────────────────────────────

  if (fetchError) {
    return (
      <section id="awards" className="section min-h-screen flex items-center justify-center">
        <div className="text-center max-w-sm">
          <p className="text-red-500 font-semibold mb-2">
            Failed to load categories
          </p>
          <p className="text-gray-400 text-sm mb-4">
            {fetchError}
          </p>
          <button
            onClick={refetch}
            className="px-5 py-2.5 rounded-lg bg-gold-600 hover:bg-gold-700 text-white text-sm font-semibold transition-colors"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="awards"
      className="section"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="The Awards"
          title="Awards Categories"
          subtitle="Explore the awards available at the iGaming Afrika Awards 2027"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {categories.map((awardsCategory: AwardCategory, index) => {
            const count = awardsCategory.nominees?.length ?? 0;
            return (
              <motion.button
                key={awardsCategory.category_id}
                type="button"
                onClick={() => handleCardClick(awardsCategory)}
                custom={(index % 4) * 0.08}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="group flex min-h-[160px] sm:min-h-[250px] cursor-pointer flex-col rounded-xl border border-white/10 bg-[#030303] p-5 text-left transition-colors duration-300 hover:border-gold-500/40 hover:bg-black/90 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-500"
              >
                {/* Icon + nominee count */}
                <div className="flex items-start justify-between gap-3">
                  <span className="relative flex h-14 w-20 items-center justify-center overflow-hidden rounded-lg transition-colors ">
                    <Image
                      src="/IGA-Award-design-final-22.png"
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain p-0.5 scale-125"
                    />
                  </span>
                  {count > 0 && (
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-black">
                      {count} {count === 1 ? "Nominee" : "Nominees"}
                    </span>
                  )}
                </div>

                {/* Category title */}
                <h3
                  className={`${poppins.className} mt-6 line-clamp-3 text-sm sm:text-[15px] font-medium uppercase leading-snug text-white`}
                >
                  {awardsCategory.category_title}
                </h3>

                {/* View details */}
                <span className="mt-auto flex items-center gap-1.5 pt-6 sm:pt-8 font-mono text-[10px] uppercase tracking-[0.15em] text-gold-500 transition-colors group-hover:text-gold-300">
                  View details
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            award={selectedAwardsCategory}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default AwardsCategories;
