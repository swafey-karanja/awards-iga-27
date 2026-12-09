"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToId } from "@/components/SmoothScroll";

/**
 * Link that smooth-scrolls to a section ("/#id") when already on the home page,
 * and navigates normally from other pages.
 */
export default function NavLink({
  href,
  children,
  className,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (pathname !== "/") return;
    if (href === "/") {
      e.preventDefault();
      scrollToId("top");
      return;
    }
    if (href.startsWith("/#") && scrollToId(href.slice(2))) {
      e.preventDefault();
      history.replaceState(null, "", href);
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
