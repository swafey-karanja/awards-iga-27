"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import HeroBackground from "@/components/ui/HeroBackground";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationPinIcon from '@mui/icons-material/LocationPin';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const timeUnits: (keyof TimeLeft)[] = ["days", "hours", "minutes", "seconds"];

  // Calculate time left until the event (4 May 2027, 18:30 Nairobi time)
  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date("2027-05-04T18:30:00+03:00").getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft(); // Initial calculation

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-hero py-8 sm:py-12 xl:py-0 border-b-5 border-gold-600">
      <HeroBackground />

      <div className="flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-8 section-container relative pt-30 min-h-[70vh] xl:min-h-screen xl:pb-32 z-10">
        {/* Left Content Column */}
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0 lg:pr-8 xl:pr-16">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-semibold text-white text-center lg:text-left leading-tight lg:leading-tight">
            <span className="text-gold-500 block lg:inline">
              iGA Awards 2027
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-200 leading-relaxed text-center lg:text-left">
            The{" "}
            <span className="font-semibold text-gray-300">
              iGaming AFRIKA Summit Awards 2027
            </span>{" "}
            for B2B, B2C and industry professionals is designed to celebrate
            excellence and innovation within the African Gaming industry. The
            awards process will be transparent, inclusive, and rigorous,
            involving multiple stages to ensure merited recognition. The
            timeline runs from shortlisting in January 2027 to the grand
            winners&apos; announcement on 4th May 2027.
          </p>

          <div className="mt-6 sm:mt-8 mb-6 sm:mb-8 pt-6 sm:pt-8 border-t border-gray-600">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="flex items-start gap-3 p-3 sm:p-0">
               <CalendarMonthIcon />
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">Date</p>
                  <p className="text-white font-semibold text-sm sm:text-base">
                    4th May 2027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 sm:p-0">
                <AccessTimeIcon />
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">Time</p>
                  <p className="text-white font-semibold text-sm sm:text-base">
                    18:30 to 21:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 sm:p-0">
               <LocationPinIcon />
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">Venue</p>
                  <p className="text-white font-semibold text-sm sm:text-base">
                    Hyatt Regency, Nairobi, Kenya
                  </p>
                </div>
              </div>

            </div>
          </div>
          {/* Countdown Timer */}
          <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-4 lg:mx-0 lg:max-w-lg lg:gap-6">
            {timeUnits.map((unit) => (
              <div
                key={unit}
                className="text-center py-3 sm:py-6 bg-transparent border-3 border-[#d4a03a] rounded-lg"
              >
                <div className="text-xl font-bold text-[#d4a03a]">
                  {timeLeft[unit]}
                </div>
                <div className="text-[10px] min-[375px]:text-xs text-[#d4a03a] font-semibold uppercase mt-1">
                  {unit}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Image Column */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center">
          <div className="relative h-48 sm:h-80 w-full xl:h-[min(50rem,70svh)]">
            <Image
              className="relative"
              src="/IGA-Award-design-final-22.png"
              alt="iGA Summit Awards 2027 trophy"
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 50vw"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        </div>

      </div>

      {/* Animated Scroll Indicator */}
      <div className="hidden xl:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gold-400 text-xl font-bold">Scroll Down</p>
          <svg
            className="w-12 h-16 text-gold-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="5"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
