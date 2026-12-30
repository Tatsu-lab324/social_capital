import { Header } from "@/components/layouts/Header";
import { signupHeaderActions } from "@/components/layouts/Header/HeaderConfig";

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header
        actions={signupHeaderActions}
        className="border-transparent bg-[#faf8f1]"
      />
      <main className="flex flex-1 flex-col bg-[#FAF8F1]">{children}</main>
    </>
  );
}
