export type NavItem = {
  label: string;
  href: string;
};

export type HeaderAction = NavItem & {
  variant?: "text" | "primary" | "link";
};

export type HeaderProps = {
  logoLabel?: string;
  logoHref?: string;
  navItems?: NavItem[];
  actions?: HeaderAction[];
  className?: string;
};
