import Image from "next/image";
import { Poppins } from "next/font/google";
import HeroBackground from "@/components/ui/HeroBackground";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

/** Short hero for inner pages: trophy, page title and event name over the video. */
const PageHero = ({ title }: { title: string }) => (
  <section className="section-hero page-hero border-b-5 border-gold-600">
    <HeroBackground />

    <div className="section-container relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
      {/* Takes whatever height the text leaves, so the hero never outgrows 55% */}
      <div className="relative min-h-0 w-full max-w-xl flex-1">
        <Image
          src="/IGA-Award-design-final-22.png"
          alt="iGA Summit Awards trophy"
          fill
          sizes="(max-width: 640px) 90vw, 576px"
          className="object-contain"
          priority
        />
      </div>

      <p className="mt-2 text-xs uppercase tracking-wider text-gray-300 sm:text-sm md:text-base">
        iGaming Afrika Summit Awards 2027
      </p>

      <h1
          className={`${poppins.className} mt-3 text-xl min-[375px]:text-2xl font-semibold uppercase leading-tight tracking-tight text-gold-500 sm:text-4xl lg:text-5xl text-balance [@media(max-height:500px)]:text-2xl`}
      >
        {title}
      </h1>
    </div>
  </section>
);

export default PageHero;
