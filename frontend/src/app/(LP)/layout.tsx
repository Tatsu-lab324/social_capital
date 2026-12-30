import { Header } from "@/components/layouts/Header/index";
import { landingNavItems, guestActions } from "@/components/layouts/Header/HeaderConfig";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header navItems={landingNavItems} actions={guestActions} />
      <main className="flex-1">{children}</main>
    </>
  );
}