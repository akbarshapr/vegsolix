export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Export services", href: "/export-services" },
  { label: "Contact", href: "/contact" },
];

export const quoteCta: NavItem = {
  label: "Request a quote",
  href: "/request-a-quote",
};

export const footerNav: NavItem[] = [...mainNav, quoteCta];
