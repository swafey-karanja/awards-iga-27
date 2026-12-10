"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { CircleCheck, Trophy, X, ArrowUpRight } from "lucide-react";
import { Poppins } from "next/font/google";
import { AwardCategory } from "@/lib/types";
import { categorySponsors, NOMINATION_URL } from "@/lib/Appdata";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  award: AwardCategory | null;
}

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.2 } },
};

const Modal: React.FC<ModalProps> = ({ onClose, award }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!award) return null;

  // API sponsor wins; otherwise fall back to the local list in lib/Appdata.ts.
  const sponsor = award.sponsor ?? categorySponsors[Number(award.category_id)];
  const titleId = `category-${award.category_id}-title`;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        variants={panelVariants}
        className="relative flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101010] shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-6 border-b border-white/10 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3
              id={titleId}
              className={`${poppins.className} text-base sm:text-lg font-semibold uppercase leading-snug tracking-wide text-white`}
            >
              {award.category_title}
            </h3>
            {sponsor && (
              <p className="flex flex-wrap items-center gap-2.5 text-sm text-neutral-400">
                <span className="whitespace-nowrap">brought to you by</span>
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sponsor.name} (opens in a new tab)`}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 transition-colors hover:border-gold-500/50 hover:bg-white/10"
                >
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={120}
                    height={32}
                    unoptimized
                    className="h-15 w-auto max-w-[150px] object-contain"
                  />
                  <ArrowUpRight
                    size={12}
                    className="text-neutral-500 transition-colors group-hover:text-gold-400"
                  />
                </a>
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="-mr-1 mt-0.5 shrink-0 cursor-pointer rounded p-1 text-neutral-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-500"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {award.description && (
            <p className="border-l-2 border-gold-500 bg-linear-to-r from-gold-500/15 via-gold-500/5 to-transparent px-4 py-3 text-sm leading-relaxed text-neutral-300">
              {award.description}
            </p>
          )}


          {award.nominees && award.nominees.length > 0 && (
            <div className="mt-7">
              <h4
                className={`${poppins.className} mb-4 flex items-center gap-2 text-base font-medium text-white`}
              >
                <Trophy size={16} className="text-gold-500" />
                Nominees
              </h4>
              <ul className="space-y-3">
                {award.nominees.map((nom) => (
                  <li
                    key={nom.nominee_id}
                    className="flex items-center gap-3 text-sm text-neutral-300"
                  >
                    <CircleCheck
                      size={16}
                      className="shrink-0 fill-gold-500 text-neutral-900"
                      aria-hidden
                    />
                    {nom.nominee}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-white/10 px-5 py-4 sm:px-6">
          <Link
            href={NOMINATION_URL}
            onClick={onClose}
            className={`${poppins.className} inline-flex items-center rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-gold-400`}
          >
            Nominate Now
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Modal;
