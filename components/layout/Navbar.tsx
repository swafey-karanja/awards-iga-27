"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingCart, X } from "lucide-react";
import NavLink from "./NavLink";
import { navLinks, TICKETS_URL } from "@/lib/Appdata";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when resizing up to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <nav className="site-nav" aria-label="Main">
      <div className="section-container py-10 flex h-16 items-center justify-between gap-3 sm:gap-6">
        {/* Logo + links */}
        <div className="flex min-w-0 items-center gap-6">
          <NavLink href="/" className="shrink-0" onNavigate={() => setOpen(false)}>
            <Image
              className="h-8 w-auto min-[375px]:h-10 sm:h-11 md:h-18"
              src="/Awards-logo-final.png"
              alt="iGA Summit Awards"
              width={160}
              height={48}
              priority
            />
          </NavLink>

          <span aria-hidden className="hidden h-5 w-px bg-white/20 xl:block" />

          <ul className="hidden items-center gap-6 xl:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="text-[15px] font-semibold text-neutral-200 transition-colors hover:text-gold-400"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <a
              target="_blank"
            href={TICKETS_URL}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#f5f0e6] px-3 min-[375px]:px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-gold-300"
          >
            Get tickets
            <ShoppingCart size={16} className="hidden min-[375px]:block" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2 text-neutral-200 transition-colors hover:text-gold-400 xl:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="section-container overflow-hidden xl:hidden"
          >
            {/* Scrolls on short screens, such as a phone held sideways */}
            <ul
              data-lenis-prevent
              className="max-h-[calc(100svh-6.5rem)] overflow-y-auto border-t border-white/10 py-3"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    onNavigate={() => setOpen(false)}
                    className="block py-2.5 text-base font-medium text-neutral-200 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
