import Image from "next/image";

/** Looping video and tint that sit behind the content of every hero. */
const HeroBackground = () => (
  <div className="absolute inset-0 z-0">
    <video
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover opacity-30 relative"
    >
      <source src="https://res.cloudinary.com/odxuv15g/video/upload/v1797445780/WhatsApp_Video_2026-12-16_at_17.28.53_etpaqo.mp4" type="video/mp4" />
      <Image
        src="/fallback.webp"
        alt=""
        fill
        className="object-cover"
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </video>
    <div className="hero-overlay"></div>
  </div>
);

export default HeroBackground;
