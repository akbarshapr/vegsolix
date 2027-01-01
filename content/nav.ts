export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "How to order", href: "/how-to-order" },
];

export const quoteCta: NavItem = {
  label: "Request a quote",
  href: "/request-a-quote",
};

export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  ...mainNav,
  quoteCta,
  { label: "Privacy", href: "/privacy" },
];
