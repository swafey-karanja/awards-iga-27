"use client";

import { motion, Variants } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import Timeline from "../ui/Timeline";
import MobileTimeline from "../ui/MobileTimeline";
import PersonIcon from '@mui/icons-material/Person';
import LocationPinIcon from '@mui/icons-material/LocationPin';

export default function EventInformation() {
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="section border-b-5 border-gold-600"
    >
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <SectionHeader
            eyebrow="The Event"
            title="Event Information"
            // subtitle="Key details about the awards event"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="gap-6 sm:gap-8"
        >
          {/* Event Details */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Venue Section */}
            <motion.div
              variants={fadeInUp}
              className="p-4 sm:p-6 border-b-3 border-gold-600/50  "
            >
              <h3 className="text-lg sm:text-3xl font-bold text-gold-500 mb-2">
                Venue
              </h3>
              <div className="space-y-2">
                <p className="text-base sm:text-lg font-semibold text-white">
                  Nairobi, Kenya
                </p>
                <div className="flex items-start gap-3">
                  <LocationPinIcon />
                  <div>
                    <p className="text-gold-400 font-semibold text-sm sm:text-base">
                      Venue Address:
                    </p>
                    <p className="text-gray-300 text-sm">
                      Hyatt Regency
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* On The Evening Section */}
            <motion.div
              variants={fadeInUp}
              className="p-4 sm:p-6 border-b-3 border-gold-600/50 "
            >
              <h3 className="text-lg sm:text-3xl font-bold text-gold-500 mb-2">
                On The Evening
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 shrink-0"></div>
                  <p className="text-gray-300 text-sm sm:text-base">
                    Luxury dinner
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 shrink-0"></div>
                  <p className="text-gray-300 text-sm sm:text-base">
                    DJ and entertainment
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-500 rounded-full mt-2 shrink-0"></div>
                  <p className="text-gray-300 text-sm sm:text-base">
                    Networking with the best of the iGaming Community
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gold-700/50">
                <div className="flex items-start gap-3">
                  <PersonIcon />
                  <div>
                    <p className="text-gold-400 font-semibold text-sm sm:text-base">
                      Dress code:
                    </p>
                    <p className="text-gray-300 text-sm">
                      Awards dinner dress code - Black with a touch of Gold
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="hidden xl:block p-4 sm:p-6"
            >
              <h3 className="text-lg sm:text-3xl font-bold text-gold-500 mb-4">
                Schedule
              </h3>
              <Timeline />
            </motion.div>
            <motion.div variants={fadeInUp} className="xl:hidden p-4 sm:p-6  ">
              <h3 className="text-lg sm:text-3xl font-bold text-gold-500 mb-4">
                Schedule
              </h3>
              <MobileTimeline />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
