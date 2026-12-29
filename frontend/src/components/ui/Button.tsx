// components/ui/Button.tsx
import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & { icon?: string };

export function Button({ children, icon, className = "", ...props }: Props) {
  return (
    <Link
      className={`inline-flex items-center gap-3 rounded-[40px] bg-[#253bd0] px-[23px] py-[15px] font-bold leading-6 text-white transition hover:opacity-90 ${className}`}
      {...props}
    >
      <span className="text-[15px]">{children}</span>
      {icon && <span className="text-[18px]" aria-hidden>{icon}</span>}
    </Link>
  );
}