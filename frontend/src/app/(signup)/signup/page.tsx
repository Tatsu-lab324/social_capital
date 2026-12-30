import Image from "next/image";
import { SignupForm } from "@/components/sections/LP/CTA/SignupForm";

export default function SignupPage() {
  return (
    <section className="mx-auto flex w-full max-w-360 flex-1 items-center px-6 py-12 lg:px-18 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1216px] items-center gap-10 lg:grid-cols-[1.22fr_1fr] lg:gap-12 xl:gap-24">
        <figure className="flex w-full flex-col gap-4">
          <div className="relative aspect-[1.56] w-full overflow-hidden rounded-[24px]">
            <Image
              src="/images/LP/hero.png"
              alt="趣味の絵を囲んで会話を楽しむコミュニティのメンバー"
              fill
              priority
              sizes="(min-width: 1280px) 616px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[14px] font-medium leading-6 text-[#535466]">
            <span>同じ「好き」から、会話がはじまる。</span>
            <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold tracking-[2px] text-[#253bd0]">COMMUNITY LIFE</span>
          </figcaption>
        </figure>

        <div className="w-full rounded-[28px] border border-[#dfdcd2] bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-9 lg:py-9 xl:px-10 xl:py-10">
          <p className="font-[family-name:var(--font-inter)] text-[13px] font-bold leading-5 tracking-[2px] text-[#253bd0]">GET STARTED</p>
          <h1 className="mt-3 text-[32px] font-black leading-[1.4] tracking-[-0.04em] text-[#161933] sm:text-[38px] xl:text-[42px]">無料アカウント登録</h1>
          <p className="mt-4 mb-7 text-[16px] leading-[1.7] text-[#535466] sm:text-[17px]">
            メールアドレスを入力し、<br className="hidden sm:block" />確認メールのリンクから登録を進めてください。
          </p>
          <SignupForm variant="page" />
        </div>
      </div>
    </section>
  );
}
