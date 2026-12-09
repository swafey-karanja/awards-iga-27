import type { CategorySponsor } from "@/lib/types";

interface FAQItem {
  question: string;
  answer: string;
}
export const faqs: FAQItem[] = [
  {
    question: "What is iGaming AFRIKA Summit?",
    answer:
      "iGaming AFRIKA Summit is Africa's mega gaming event, designed to unite the entire gaming industry players across the world in the stunning city of Nairobi, Kenya in May 2026. This being the inaugural edition of the summit, the event is set to be the largest event in the gaming industry in Africa.",
  },
  {
    question: "What are the scheduled days for the event?",
    answer: "The iGaming AFRIKA Summit will be held from 4th to 6th May, 2026.",
  },
  {
    question: "Where will the iGaming AFRIKA Summit 2026 be held?",
    answer:
      "The summit is taking place in an impressive 3,300 square meter location at Sarit Expo Centre - Nairobi's largest expo centre giving exhibitors and attendees a massive ground to showcase their products, meet and connect with industry players.",
  },
  {
    question: "How do I get access to the iGaming AFRIKA Summit?",
    answer:
      "You can access the IGA Summit website throught: https://summits.igamingafrika.com/ and https://www.igasummit.com/ once registration opens. You can sign up for our newsletter to receive updates about the summit.",
  },
  {
    question: "What is the ticket policy if the event can’t go ahead?",
    answer:
      "If the physical event cannot proceed for any reason, all ticket holders will have the option to transfer their ticket to a future event or receive a full refund in accordance with our ticketing terms and conditions.",
  },
  {
    question: "Can i transfer my ticket if i can no longer attend?",
    answer:
      "Yes, if you are unable to attend, you may transfer your ticket to a substitute delegate at no additional cost. All substitution requests must be submitted via email through events@igamingafrika.com at least 48 hours before the event, including the names, job titles, and contact emails for both the registered and replacement delegates.",
  },
  {
    question: "Will i have access to online delegates?",
    answer: "No. We will not have online delegates.",
  },
];

export interface TimelineItem {
  dates: string;
  title: string;
  description?: string;
}

// iGA Summit Awards 2027 roadmap: shortlisting to awards (29 Jan – 4 May 2027).
export const timelineData: TimelineItem[] = [
  {
    title: "Shortlisting Nominees",
    dates: "29 Jan – 5 Mar 2027",
    description:
      "Evaluation of nominations and selection of the strongest eligible nominees in each award category.",
  },
  {
    title: "Shortlist Reveal",
    dates: "22 Mar 2027",
    description:
      "Official announcement of shortlisted companies and individuals across iGA Awards and iGaming AFRIKA channels.",
  },
  {
    title: "Supporting Statements",
    dates: "23 Mar – 9 Apr 2027",
    description:
      "Shortlisted nominees submit supporting statements and evidence highlighting achievements, innovations and contributions.",
  },
  {
    title: "Community Voting",
    dates: "31 Mar – 9 Apr 2027",
    description:
      "The iGaming community votes for shortlisted nominees across the award categories.",
  },
  {
    title: "Final Judging",
    dates: "10 – 17 Apr 2027",
    description:
      "Judges assess supporting evidence and community voting results in line with the agreed judging methodology.",
  },
  {
    title: "Results & Awards Preparation",
    dates: "18 Apr – 3 May 2027",
    description:
      "Verification of results, trophy preparation, winner assets, ceremony scripts and final Awards Gala production.",
  },
  {
    title: "iGA Summit Awards 2027",
    dates: "4 May 2027",
    description:
      "Grand winners announcement and iGA Summit Awards 2027 celebration.",
  },
];

/**
 * Category sponsors, keyed by the category's `category_id` from the API.
 * A category with no entry here shows no sponsor. If the API ever returns a
 * `sponsor` on a category, that one wins over this list.
 *
 * Example:
 *   23: {
 *     name: "Acme Gaming",
 *     logo: "/sponsors/acme.png",
 *     url: "https://acme.example",
 *   },
 */
export const categorySponsors: Record<number, CategorySponsor> = {
  2: { name: "1SPIN4WIN", logo: "/sponsors/1spin4win.webp", url: "https://www.1spin4win.com/" },
};

/** Where the "Nominate Now" button in the category pop-up goes. */
export const NOMINATION_URL = "/awards";

// ── Site navigation & footer ────────────────────────────────────────────────

/** Header and footer links, in the same order as the sections on the home page. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Event Info", href: "/#about" },
  { label: "Programme", href: "/#schedule" },
  // { label: "Host", href: "/#mc" },
  { label: "Awards", href: "/#awards" },
  { label: "Gallery", href: "/#gallery" },
  // { label: "News", href: "/#news" },
  { label: "Sponsors", href: "/#sponsors" },
  { label: "FAQ", href: "/#faqs" },
];

/** PLACEHOLDER: where "Get tickets" / "Buy tickets" should go. */
export const TICKETS_URL = "https://2027.igasummit.com/en/registration-form";

/** Footer "Event Details" column. Leave a value empty ("") to hide that line. */
export const eventDetails = {
  venue: "Hyatt Regency",
  city: "Nairobi, Kenya",
  start: "21:30 Start",
  email: "", // PLACEHOLDER: contact email
};

/** Footer credit. Leave `url` empty to show the name without a link. */
export const siteCredit = { name: "Sebadam", url: "" };

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/igasummit" },
  { label: "YouTube", href: "https://www.youtube.com/@iGASummit" },
  { label: "X", href: "https://x.com/iGASummit" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/igasummit/" },
  { label: "Facebook", href: "https://www.facebook.com/share/1Ay79xHcfi/" },
  { label: "Spotify", href: "https://open.spotify.com/show/11m2XkXyP3MmjHRgXEVgwx" },
  { label: "Telegram", href: "https://t.me/igamingInAfrica" },
] as const;

