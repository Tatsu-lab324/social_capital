// components/layouts/Header.tsx
import Link from "next/link";

const navItems = [
  { label: "始め方", href: "#how-to" },
  { label: "コミュニティ例", href: "#community" },
  { label: "料金", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  return (
    <header className="bg-[#faf8f1] sticky top-0 z-50 border-b border-[#dfdcd2]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4 lg:px-[72px]">
        <Link
          href="/"
          className="font-[family-name:var(--font-inter)] text-[25px] font-extrabold leading-[34px] tracking-[-0.9px] text-[#253bd0]"
        >
          XocialCapital
        </Link>

        <div className="flex items-center gap-6 lg:w-[603px] lg:justify-between">
          <nav aria-label="メインナビゲーション" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[14px] font-bold leading-6 text-[#161933]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:opacity-70">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/login"
              className="text-[14px] font-bold leading-6 text-[#161933] transition hover:opacity-70"
            >
              ログイン
            </Link>
            <Link
              href="/signup"
              className="rounded-[40px] bg-[#253bd0] px-[18px] py-[10px] text-[13px] font-bold leading-6 text-white transition hover:opacity-90"
            >
              無料で登録
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}