import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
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
            <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold tracking-[2px] text-[#253bd0]">
              COMMUNITY LIFE
            </span>
          </figcaption>
        </figure>

        <section className="w-full rounded-[28px] border border-[#dfdcd2] bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-9 lg:py-9 xl:px-10 xl:py-10">
          <p className="font-[family-name:var(--font-inter)] text-[13px] font-bold leading-5 tracking-[2px] text-[#253bd0]">
            WELCOME BACK
          </p>
          <h1 className="mt-3 text-[36px] font-black leading-[1.4] tracking-[-0.04em] text-[#161933] sm:text-[42px]">
            ログイン
          </h1>
          <p className="mb-7 mt-4 text-[16px] leading-[1.7] text-[#535466] sm:text-[17px]">
            登録済みのメールアドレスを入力してください。<br className="hidden sm:block" />
            ログイン用のリンクをお送りします。
          </p>

          <form action="#" className="flex w-full flex-col items-start gap-4">
            <label htmlFor="login-email" className="text-[16px] font-bold leading-7 text-[#161933]">
              メールアドレス（必須）
            </label>
            <input
              id="login-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="例：name@example.com"
              className="w-full rounded-[10px] border border-[#9298b2] bg-white px-[14px] py-[13px] text-[16px] leading-6 text-[#161933] placeholder:text-[#535466] focus:border-[#253bd0] focus:outline-none focus:ring-2 focus:ring-[#253bd0]/30"
            />
            <button
              type="submit"
              className="mt-1 w-full rounded-[40px] bg-[#253bd0] px-[18px] py-[15px] text-[16px] font-bold leading-6 text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253bd0]"
            >
              ログイン
            </button>
          </form>

          <p className="mt-6 text-[14px] leading-6 text-[#535466]">
            届かない場合は、迷惑メールフォルダをご確認ください。
          </p>
          <div className="mt-6 border-t border-[#dfdcd2] pt-6 text-[14px] leading-6 text-[#535466]">
            <span className="mr-2">アカウントをお持ちでない方</span>
            <Link href="/signup" className="font-bold text-[#253bd0] underline underline-offset-2">
              無料で登録
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
