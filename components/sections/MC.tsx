"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Poppins } from "next/font/google";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// PLACEHOLDER: replace with the MC's real details. Set `image` to e.g. "/mc.jpg".
export const mc = {
  name: "MC Name",
  surname: "Surname",
  title: "Host of the evening",
  image: "" as string,
  quote:
    "PLACEHOLDER: a short line from the MC about the night, one sentence.",
  bio: "PLACEHOLDER: two or three sentences introducing the MC, their background and why they're the right voice for Africa's biggest night in iGaming.",
  facts: [
    { label: "Known for", value: "PLACEHOLDER: TV / radio show" },
    { label: "Stages hosted", value: "PLACEHOLDER: 100+" },
    { label: "Based in", value: "Nairobi, Kenya" },
  ],
  social: {
    instagram: "",
    twitter: "",
    linkedin: "",
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay: d },
  }),
};

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute h-6 w-6 border-gold-500 ${className}`}
    />
  );
}

export default function MC() {
  const socials = [
    { href: mc.social.instagram, label: "Instagram", Icon: FaInstagram },
    { href: mc.social.twitter, label: "X", Icon: FaXTwitter },
    { href: mc.social.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  ].filter((s) => s.href);

  return (
    <section
      id="mc"
      aria-labelledby="mc-heading"
      className="section overflow-hidden"
    >
      {/* soft gold glow behind the portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-gold-500/10 blur-[120px]"
      />

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        {/* Portrait */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
        >
          {/* offset gold frame */}
          <div
            aria-hidden
            className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 border border-gold-500/40"
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-neutral-950">
            {mc.image ? (
              <Image
                src={mc.image}
                alt={`${mc.name} ${mc.surname}, MC for the evening`}
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover grayscale-[0.15] transition-all duration-700 hover:grayscale-0 hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(212,160,58,0.18),transparent_60%)]">
                <span
                  className={`${poppins.className} text-[7rem] sm:text-[9rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_#d4a03a]`}
                >
                  MC
                </span>
                <span className="mt-4 font-mono text-[10px] tracking-[0.3em] uppercase text-neutral-500">
                  Photo coming soon
                </span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-gold-400">
              {mc.title}
            </p>
          </div>
          <Corner className="-top-2 -left-2 border-t-2 border-l-2" />
          <Corner className="-bottom-2 -right-2 border-b-2 border-r-2 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5" />
        </motion.div>

        {/* Copy */}
        <div>
          <motion.p
            variants={fadeUp}
            custom={0.05}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-gold-500 mb-4 sm:mb-5"
          >
            Your Host
          </motion.p>

          <motion.h2
            id="mc-heading"
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`${poppins.className} font-semibold uppercase leading-[1.05] tracking-tight text-gold-500 text-[clamp(1.6rem,4.2vw,3.25rem)] sm:whitespace-nowrap`}
          >
            {mc.name} {mc.surname}
          </motion.h2>

          <motion.blockquote
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-8 border-l-2 border-gold-500 pl-5 text-lg sm:text-xl italic leading-snug text-gold-200"
          >
            &ldquo;{mc.quote}&rdquo;
          </motion.blockquote>

          <motion.p
            variants={fadeUp}
            custom={0.25}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-400"
          >
            {mc.bio}
          </motion.p>

          <motion.dl
            variants={fadeUp}
            custom={0.3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 border-t border-white/10"
          >
            {mc.facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1 border-b border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <dt className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-gold-600">
                  {f.label}
                </dt>
                <dd
                  className={`${poppins.className} text-sm font-medium uppercase tracking-wide text-white sm:text-right`}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </motion.dl>

          {socials.length > 0 && (
            <div className="mt-8 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${mc.name} on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 text-gold-400 transition-colors hover:bg-gold-500 hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
