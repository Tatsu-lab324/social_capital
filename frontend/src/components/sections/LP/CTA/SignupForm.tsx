// components/sections/Cta/SignupForm.tsx
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export function SignupForm({ variant = "cta" }: { variant?: "cta" | "page" }) {
  const [email, setEmail] = useState("");
  const isPage = variant === "page";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: 確認メール送信のAPIを呼び出す
    console.log(email);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={isPage
        ? "flex w-full flex-col items-start gap-4"
        : "flex w-full flex-col items-start gap-3 rounded-[20px] bg-white px-[26px] py-6 lg:w-[522px] lg:shrink-0"}
    >
      <label htmlFor="email" className={isPage
        ? "text-[16px] font-bold leading-7 text-[#161933]"
        : "text-[14px] font-bold leading-6 text-[#161933]"}>
        メールアドレス（必須）
      </label>
      <input
        id="email"
        type="email"
        name="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="例：name@example.com"
        className={isPage
          ? "w-full rounded-[10px] border border-[#a3a8bf] bg-white px-[14px] py-[13px] text-[16px] leading-6 text-[#161933] placeholder:text-[#535466] focus:border-[#253bd0] focus:outline-none focus:ring-2 focus:ring-[#253bd0]/30"
          : "w-full rounded-[10px] border border-[#a3a8bf] bg-white px-[14px] py-3 text-[15px] leading-6 text-[#161933] placeholder:text-[#535466] focus:border-[#253bd0] focus:outline-none focus:ring-2 focus:ring-[#253bd0]/30"}
      />
      <button
        type="submit"
        className={isPage
          ? "mt-1 w-full rounded-[40px] bg-[#253bd0] px-[18px] py-[15px] text-[16px] font-bold leading-6 text-white transition hover:opacity-90"
          : "w-full rounded-[40px] bg-[#253bd0] px-[18px] py-3 text-[15px] font-bold leading-6 text-white transition hover:opacity-90"}
      >
        確認メールを送る
      </button>
      {isPage ? (
        <>
          <p className="mt-2 text-[14px] leading-6 text-[#535466]">
            登録前に、<Link href="/terms" className="underline underline-offset-2">利用規約</Link>と
            <Link href="/privacy" className="underline underline-offset-2">プライバシーポリシー</Link>をご確認ください。
          </p>
          <div className="mt-2 flex w-full flex-wrap items-center gap-x-3 border-t border-[#dfdcd2] pt-6 text-[14px] leading-6 text-[#535466]">
            <span>すでにアカウントをお持ちの方</span>
            <Link href="/login" className="font-bold text-[#253bd0] underline underline-offset-2">ログイン</Link>
          </div>
        </>
      ) : (
        <p className="text-[13px] font-normal leading-[22px] text-[#535466]">
          届いたメールのリンクから登録を進めてください。
        </p>
      )}
    </form>
  );
}
