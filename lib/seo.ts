import type { Metadata } from "next";
import { eventDetails, faqs, socialLinks, TICKETS_URL } from "@/lib/Appdata";
import type { AwardCategory } from "@/lib/types";

/**
 * All search and social sharing settings for the site live here.
 * SITE_URL must match the live domain: canonical links, the sitemap and
 * social previews are all built from it.
 */
export const SITE_URL = "https://awards.igasummit.com";
export const SITE_NAME = "iGA Summit Awards 2027";
export const EVENT_NAME = "iGaming AFRIKA Summit Awards 2027";
/** Awards night start, in Nairobi time (UTC+3). */
export const EVENT_START = "2027-05-04T18:30:00+03:00";

export const DEFAULT_DESCRIPTION =
  "The iGaming AFRIKA Summit Awards celebrate excellence in African gaming. See the categories, schedule and sponsors. 4 May 2027, Nairobi, Kenya.";

const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "iGA Summit Awards trophy. Celebrating iGaming excellence in Africa, 4 May 2027, Nairobi, Kenya",
};

const BASE_KEYWORDS = [
  "iGA Awards",
  "iGA Summit Awards",
  "iGA Awards 2027",
  "iGaming AFRIKA Summit Awards",
  "iGaming awards Africa",
  "African gaming awards",
  "iGaming AFRIKA Summit 2027",
  "iGaming Africa",
  "sports betting awards",
  "online casino awards",
  "gaming awards Nairobi",
  "iGaming event Kenya",
];

/** Metadata for one page: title, description, canonical link and share preview. */
export function pageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  keywords = [],
}: {
  title: string;
  description?: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords: [...keywords, ...BASE_KEYWORDS],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@iGASummit",
      creator: "@iGASummit",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

// ── Structured data (schema.org) ────────────────────────────────────────────

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "iGaming AFRIKA Summit",
      alternateName: "iGA Summit",
      url: "https://www.igasummit.com",
      logo: `${SITE_URL}/icon-512.png`,
      // Share links are not profile pages, so they are left out.
      sameAs: socialLinks.map((s) => s.href).filter((h) => !h.includes("/share/")),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["iGA Awards", "iGA Summit Awards"],
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export function homeJsonLd(categories: AwardCategory[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Event",
        "@id": `${SITE_URL}/#event`,
        name: EVENT_NAME,
        description: DEFAULT_DESCRIPTION,
        url: SITE_URL,
        image: [`${SITE_URL}${OG_IMAGE.url}`],
        startDate: EVENT_START,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: eventDetails.venue,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
        },
        organizer: { "@id": ORGANIZATION_ID },
        ...(TICKETS_URL.startsWith("http") && {
          offers: { "@type": "Offer", url: TICKETS_URL },
        }),
      },
      ...(categories.length > 0
        ? [
            {
              "@type": "ItemList",
              name: "iGA Summit Awards categories",
              numberOfItems: categories.length,
              itemListElement: categories.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.category_title,
              })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
