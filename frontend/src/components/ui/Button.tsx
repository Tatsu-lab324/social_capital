// components/ui/Button.tsx
import Link from "next/link";
import type { ComponentProps } from "react";

type Size = "md" | "sm";

type Props = ComponentProps<typeof Link> & {
  icon?: string;
  size?: Size;
};

const sizeStyles: Record<Size, { link: string; label: string }> = {
  md: { link: "px-[23px] py-[15px]", label: "text-[15px]" },
  sm: { link: "px-4.5 py-2.5", label: "text-[13px]" },
};

export function Button({
  children,
  icon,
  size = "md",
  className = "",
  ...props
}: Props) {
  const sizeStyle = sizeStyles[size];
  return (
    <Link
      className={`inline-flex items-center gap-3 rounded-[40px] bg-[#253bd0] font-bold leading-6 text-white transition hover:opacity-90 ${sizeStyle.link} ${className}`}
      {...props}
    >
      <span className={sizeStyle.label}>{children}</span>
      {icon && <span className="text-[18px]" aria-hidden>{icon}</span>}
    </Link>
  );
}