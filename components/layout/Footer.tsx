import Image from "next/image";
import { Poppins } from "next/font/google";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSpotify,
  FaTelegram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { MdAccessTime, MdEmail, MdLocationPin } from "react-icons/md";
import NavLink from "./NavLink";
import {
  eventDetails,
  navLinks,
  socialLinks,
  TICKETS_URL,
} from "@/lib/Appdata";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const icons = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  X: FaXTwitter,
  LinkedIn: FaLinkedinIn,
  Facebook: FaFacebookF,
  Spotify: FaSpotify,
  Telegram: FaTelegram,
} as const;

const headingCls = `${poppins.className} mb-5 text-base font-medium text-white`;
const linkCls = "inline-block py-1 text-sm text-neutral-400 transition-colors hover:text-gold-400";

// Every section, in page order, then "Buy tickets".
const footerNav = navLinks.filter((l) => l.href !== "/");

const Footer = () => (
  <footer className="site-footer">
    <div className="section-container grid gap-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto] md:gap-10">
      {/* Brand */}
      <div className="max-w-sm">
        <Image
          className="h-11 md:h-18 w-auto"
          src="/Awards-logo-final.png"
          alt="iGA Summit Awards"
          width={160}
          height={48}
        />
        <p className="mt-6 text-sm leading-relaxed text-neutral-400">
          Celebrating iGaming excellence in Africa, and the people and companies
          driving it forward.
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-4">
          {socialLinks.map(({ label, href }) => {
            const Icon = icons[label];
            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-neutral-400 transition-colors hover:text-gold-400"
                >
                  <Icon size={26} />
                </a>
              </li>
            );
          })}
        </ul>


      </div>

      {/* Navigation */}
      <nav aria-label="Footer">
        <h2 className={headingCls}>Navigation</h2>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-1 md:grid-cols-1">
          {footerNav.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} className={linkCls}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a  target="_blank" href={TICKETS_URL} className={linkCls}>
              Buy tickets
            </a>
          </li>
        </ul>
      </nav>

      {/* Event details */}
      <div>
        <h2 className={headingCls}>Event Details</h2>
        <address className="space-y-3 text-sm not-italic leading-relaxed text-neutral-400">
          {(eventDetails.venue || eventDetails.city) && (
            <div className="flex gap-2">
              <MdLocationPin size={24} className="shrink-0" />
              <p>
                {eventDetails.venue}
                {eventDetails.venue && eventDetails.city && <br />}
                {eventDetails.city}
              </p>
            </div>

          )}
          {eventDetails.start && <p className="flex items-center gap-2"><MdAccessTime size={24} className="shrink-0" />{eventDetails.start}</p>}
          {eventDetails.email && (
            <p className="flex items-center gap-2">
              <MdEmail size={24} className="shrink-0" />
              <a target="_blank" href={`mailto:${eventDetails.email}`} className={linkCls}>
                {eventDetails.email}
              </a>
            </p>
          )}
        </address>
      </div>
    </div>
  </footer>
);

export default Footer;
