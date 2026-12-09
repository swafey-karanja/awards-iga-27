"use client";

import { useState } from "react";
import { faqs } from "@/lib/Appdata";
import SectionHeader from "../ui/SectionHeader";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

interface FAQ {
  question: string;
  answer: string;
}

const FAQs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const renderTextWithLinks = (text: string) => {
    const urlPattern = /(https?:\/\/[^\s)]+)/g;
    const parts = text.split(urlPattern);

    return parts.map((part, index) => {
      if (urlPattern.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-500 hover:text-gold-400 underline underline-offset-2 break-all"
          >
            {part}
          </a>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <section
      id="faqs"
      className="section border-b-5 border-gold-600"
    >
      <div className="section-container">
        <SectionHeader
            eyebrow="Good To Know"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about the iGaming Afrika Summit 2027."
        />

        <div className="border-t border-white/10">
          {faqs.map((faq: FAQ, index: number) => {
            const open = activeIndex === index;
            return (
              <div key={index} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="group flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-500"
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span
                      className={`${poppins.className} text-sm sm:text-[15px] font-medium uppercase tracking-wide transition-colors ${
                        open ? "text-gold-400" : "text-white group-hover:text-gold-300"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden
                      className={`relative h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                        open ? "rotate-45 text-gold-400" : "text-white group-hover:text-gold-300"
                      }`}
                    >
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-8xl pb-6 pr-10 text-sm leading-relaxed text-neutral-400">
                      {renderTextWithLinks(faq.answer)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
