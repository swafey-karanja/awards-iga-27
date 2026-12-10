import { timelineData } from "@/lib/Appdata";

/**
 * Vertical timeline for phones and tablets.
 * Phones: the line sits on the left with every stage beside it.
 * Tablets: the line is centred and stages alternate left and right.
 * Each stage sits in normal page flow, so longer text just makes it taller.
 */
const MobileTimeline = () => (
  <ol className="relative xl:hidden">
    <span
      aria-hidden
      className="absolute bottom-2 left-2 top-2 w-1 -translate-x-1/2 bg-linear-to-b from-gold-600 via-gold-500 to-gold-600 md:left-1/2"
    />

    {timelineData.map((item, index) => {
      const onLeft = index % 2 === 0;
      return (
        <li
          key={item.title}
          className={`relative pb-8 pl-9 last:pb-0 md:w-1/2 ${
            onLeft ? "md:pl-0 md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
          }`}
        >
          <span
            aria-hidden
            className={`absolute left-2 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-gray-900 bg-gold-500 shadow-[0_0_0_6px_rgba(184,134,43,0.2)] ${
              onLeft ? "md:left-full" : "md:left-0"
            }`}
          />
          <h4 className="font-bold text-white">{item.title}</h4>
          {item.description && (
            <p className="mt-1 text-sm leading-relaxed text-gray-400">
              {item.description}
            </p>
          )}
          <span className="mt-3 inline-block rounded-full border border-gold-700 bg-black/30 px-3 py-1 text-sm font-medium text-gold-400 shadow-sm">
            {item.dates}
          </span>
        </li>
      );
    })}
  </ol>
);

export default MobileTimeline;
