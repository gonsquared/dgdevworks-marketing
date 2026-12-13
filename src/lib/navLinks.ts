export interface NavLink {
  href: string;
  label: string;
}

/** Shared nav item list — consumed by Nav, MobileNavPanel, and Footer's site column. */
export const navLinks: NavLink[] = [
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/travel-guide", label: "Travel guide" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
