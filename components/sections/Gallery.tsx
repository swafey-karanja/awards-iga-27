"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export interface GalleryImage {
  src: string;
  alt: string;
  /** Tile shape on mobile, as a CSS aspect-ratio. */
  ratio: string;
  /** Relative height of the tile inside its column on desktop. */
  grow: number;
}

/**
 * Photos from the previous edition, laid out in three columns (desktop).
 * Listed column by column (left, middle, right); `ratio` is the tile shape on mobile.
 */
const CDN = "https://res.cloudinary.com/odxuv15g/image/upload/";

export const galleryColumns: GalleryImage[][] = [
  [
    { src: `${CDN}v1784632173/Gala_Dinner-Awards-410_zhg0il_bliejj.webp`, alt: "Guests smiling at their table during the gala dinner", ratio: "16 / 9", grow: 2.15 },
    { src: `${CDN}v1784632172/Gala_Dinner-Awards-285_prbr5c_ub6h3b.webp`, alt: "Guests posing together at a dinner table", ratio: "1 / 1", grow: 3.85 },
    { src: `${CDN}v1784632172/Gala_Dinner-Awards-126_benk1b_pof4p6.webp`, alt: "Winners holding their awards in front of the iGA Summit Awards backdrop", ratio: "3 / 2", grow: 2.6 },
  ],
  [
    { src: `${CDN}v1784632172/Gala_Dinner-Awards-343_fdltdz_rg2g1w.webp`, alt: "Award winners celebrating with their iGA trophy", ratio: "4 / 3", grow: 2.9 },
    { src: `${CDN}v1784632172/Gala_Dinner-Awards-5_zupvgo_panzxc.webp`, alt: "Guests on the red carpet", ratio: "5 / 4", grow: 3.1 },
    { src: `${CDN}v1784632173/Gala_Dinner-Awards-391_dkqqou_w8vmyf.webp`, alt: "iGA Summit Awards trophies on a table", ratio: "16 / 9", grow: 2.15 },
  ],
  [
    { src: `${CDN}v1784632491/iGA_Welcome_Dinner-76_c7xch6_kbj6rz.webp`, alt: "Guests gathered at the welcome dinner reception", ratio: "4 / 3", grow: 2.9 },
    { src: `${CDN}v1784632494/iGA_Welcome_Dinner-89_vt8njc_dk2ts9.webp`, alt: "Guests mingling in the reception hall", ratio: "3 / 2", grow: 2.55 },
    { src: `${CDN}v1784632489/iGA_Welcome_Dinner-18_rwzpxp_ezc1va.webp`, alt: "Two guests smiling at the welcome dinner", ratio: "1 / 1", grow: 3.45 },
  ],
];

// Reading order for mobile and for the lightbox: row by row across columns.
const flatImages: GalleryImage[] = galleryColumns[0].flatMap((_, row) =>
  galleryColumns.map((col) => col[row]).filter(Boolean),
);

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Tile({
  image,
  onOpen,
  className = "",
  style,
}: {
  image: GalleryImage;
  onOpen: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      style={style}
      aria-label={`Open photo: ${image.alt}`}
      className={`group relative block w-full overflow-hidden rounded-[3px] bg-neutral-900 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5 transition-colors duration-300 group-hover:ring-gold-500/50" />
    </button>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((i) =>
        i === null ? i : (i + dir + flatImages.length) % flatImages.length,
      ),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const openImage = (img: GalleryImage) => setActive(flatImages.indexOf(img));

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section"
    >
      <div className="section-container">
        <SectionHeader
          id="gallery-heading"
          eyebrow="The Gallery"
          title="Last Year In Pictures"
        />

        {/* Desktop / tablet: three equal-height columns of varied tiles */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="hidden md:grid grid-cols-3 gap-2 lg:gap-2.5 h-[clamp(560px,72vw,940px)]"
        >
          {galleryColumns.map((col, c) => (
            <div key={c} className="flex min-h-0 flex-col gap-2 lg:gap-2.5">
              {col.map((img, r) => (
                <Tile
                  key={`${c}-${r}`}
                  image={img}
                  onOpen={() => openImage(img)}
                  className="min-h-0"
                  style={{ flex: `${img.grow} 1 0%` }}
                />
              ))}
            </div>
          ))}
        </motion.div>

        {/* Mobile: two-column masonry */}
        <div className="md:hidden columns-2 gap-2 [&>*]:mb-2">
          {flatImages.map((img, i) => (
            <Tile
              key={i}
              image={img}
              onOpen={() => setActive(i)}
              className="break-inside-avoid"
              style={{ aspectRatio: img.ratio }}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative h-full w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={flatImages[active].src}
                alt={flatImages[active].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 rounded-full border border-gold-500/40 p-2 text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full border border-gold-500/40 bg-black/60 p-2 sm:p-3 text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full border border-gold-500/40 bg-black/60 p-2 sm:p-3 text-gold-400 hover:bg-gold-500/10 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.2em] text-gold-500">
              {String(active + 1).padStart(2, "0")} / {String(flatImages.length).padStart(2, "0")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
