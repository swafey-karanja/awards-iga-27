"use client";

import React from "react";
import { timelineData, TimelineItem } from "@/lib/Appdata";


// Component for items BELOW the timeline line
const TimelineItemBelow: React.FC<{ item: TimelineItem }> = ({ item }) => {
  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 w-64 top-1/2 mt-20">
      {/* Connector line - goes UP from dot to card */}
      <div className="absolute left-1/2 bottom-full transform -translate-x-1/2 w-0.5 h-20 bg-linear-to-t from-gold-500/60 via-gold-500/40 to-transparent"></div>

      {/* Time badge */}
      <div className="flex justify-center items-center mb-2">
        <span className="inline-block px-3 text-center py-1 bg-black/30 text-gold-400 font-medium text-sm rounded-full border border-gold-700 shadow-sm">
          {item.dates}
        </span>
      </div>

      {/* Content box */}
      <div className="p-1 duration-300 w-[90%] ">
        <h3 className="font-bold text-white mb-1 text-center">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-gray-400 text-sm mt-1 text-center">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};

// Component for items ABOVE the timeline line
const TimelineItemAbove: React.FC<{ item: TimelineItem }> = ({ item }) => {
  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 w-64 top-1/2 -translate-y-[calc(100%+5rem)]">
      {/* Connector line - goes DOWN from dot to card */}
      <div className="absolute left-1/2 top-full transform -translate-x-1/2 w-0.5 h-20 bg-linear-to-b from-gold-500/60 via-gold-500/40 to-transparent"></div>

      {/* Content box */}
      <div className="rounded-lg p-1 transition-shadow duration-300">
        <h3 className="font-bold text-white mb-1 text-center">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-gray-400 text-sm mt-1 text-center">
            {item.description}
          </p>
        )}
      </div>

      {/* Time badge */}
      <div className="flex justify-center mt-2">
        <span className="inline-block px-3 py-1 bg-black/30 text-gold-400 font-medium text-sm rounded-full border border-gold-700 shadow-sm">
          {item.dates}
        </span>
      </div>
    </div>
  );
};

// Timeline Dot Component (reusable)
const TimelineDot: React.FC = () => {
  return (
    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
      <div className="relative">
        {/* Outer glow */}
        <div className="absolute -inset-2 bg-gold-600/20 rounded-full blur-sm"></div>
        {/* Main dot */}
        <div className="relative w-4 h-4 bg-gold-500 rounded-full border-2 border-gray-900 shadow-lg"></div>
      </div>
    </div>
  );
};

const Timeline: React.FC = () => {
  const totalItems = timelineData.length;

  return (
    <div className="hidden md:block w-full py-8 sm:py-12 md:py-56 ml-20">
      {/* Desktop Timeline */}

      <div className="relative">
        {/* Main horizontal timeline line - spans full width */}
        <div className="absolute left-0 right-0 top-1/2 h-1 bg-linear-to-r from-gold-600 via-gold-500 to-gold-600 transform -translate-y-1/2 w-[90%]"></div>

        <div className="relative flex">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;

            // Calculate position: first at 0%, last at 100%, others evenly spaced
            let leftPosition = 0;
            if (totalItems === 1) {
              leftPosition = 50;
            } else {
              leftPosition = (index / (totalItems - 1)) * 90;
            }

            return (
              <div
                key={index}
                className="absolute"
                style={{
                  left: `${leftPosition}%`,
                  transform: "translateX(-50%)",
                }}
              >
                {/* Timeline dot */}
                <TimelineDot />

                {/* Render either above or below component */}
                {isEven ? (
                  <TimelineItemBelow item={item} />
                ) : (
                  <TimelineItemAbove item={item} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
