// components/layouts/Header.tsx
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeaderProps } from "@/app/types/Header";

const textActionStyle =
  "text-sm font-bold leading-6 text-[#161933] transition hover:opacity-70";

export function Header({
  logoLabel = "XocialCapital",
  logoHref = "/",
  navItems = [],
  actions = [],
  className = "",
}: HeaderProps) {
  return (
    <header className={`sticky top-0 z-50 border-b border-[#dfdcd2] bg-white ${className}`}>
      <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-6 px-6 py-4 lg:px-18">

        {/* ロゴアイコン */}
        <Link
          href={logoHref}
          className="font-(family-name:--font-inter) text-[25px] font-bold leading-8.5 tracking-[-0.9px] text-[#253bd0]"
        >
          {logoLabel}
        </Link>

        
        <div className="flex items-center gap-6 lg:gap-9">
          {/* ヘッダーアイテム */}
          {navItems.length > 0 && (
            <nav aria-label="メインナビゲーション" className="hidden lg:block">
              <ul className="flex items-center gap-9 text-sm font-bold leading-6 text-[#161933]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:opacity-70">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        
          {/* 登録、ログインボタン */}
          {actions.length > 0 && (
            <div className="flex items-center gap-6">
              {actions.map(({ label, href, variant = "text" }) =>
                variant === "primary" ? (
                  <Button key={href} href={href} size="sm">
                    {label}
                  </Button>
                ) : (
                  <Link
                    key={href}
                    href={href}
                    className={variant === "link"
                      ? "text-sm font-bold leading-6 text-[#253bd0] underline underline-offset-2 transition hover:opacity-70"
                      : textActionStyle}
                  >
                    {label}
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
