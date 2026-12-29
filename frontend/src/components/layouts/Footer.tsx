// components/layouts/Footer.tsx
import Link from "next/link";

const links = [
  { label: "会社情報", href: "/company" },
  { label: "利用規約", href: "/terms" },
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "特定商取引法に基づく表記", href: "/tokushoho" },
];

export default function Footer() {
  return (
    <footer className="bg-[#171b3a]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[26px] px-6 pb-[26px] pt-10 lg:px-[72px]">
        <div className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-[family-name:var(--font-inter)] text-[24px] font-extrabold leading-8 tracking-[-0.8px] text-white">
              XocialCapital
            </p>
            <p className="text-[13px] font-normal leading-[22px] text-[#dedeff]">
              少人数の趣味コミュニティ
            </p>
          </div>

          <nav aria-label="フッターナビゲーション">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[13px] font-medium leading-[22px] text-white">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:opacity-70">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <hr className="w-full border-t border-[#4c5070]" />

        <small className="font-[family-name:var(--font-inter)] text-[12px] font-bold leading-5 text-[#dedeff]">
          © XocialCapital
        </small>
      </div>
    </footer>
  );
}