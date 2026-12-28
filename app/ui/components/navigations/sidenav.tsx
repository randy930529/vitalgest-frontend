import Link from "next/link";
import NavLinks from "@/app/ui/components/navigations/nav-links";
import MobileNavScroller from "@/app/ui/components/navigations/mobile-nav-scroller";
import { VitalGestLogo } from "@/app/ui/logos";

export default function SideNav({ isAdmin }: { isAdmin: boolean }) {
  return (
    <div className="flex h-full flex-col px-2 py-2 md:px-3 md:py-8">
      <Link
        className="mb-3 hidden min-h-[110px] items-center justify-center rounded-[22px] bg-transparent p-4 md:flex md:h-[110px]"
        href="/"
      >
        <div className="w-32 md:w-40">
          <VitalGestLogo width={124} height={124} />
        </div>
      </Link>
      <MobileNavScroller>
        <NavLinks isAdmin={isAdmin} />
        <div className="hidden h-auto w-full grow rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(248,250,252,1))] md:block"></div>
      </MobileNavScroller>
    </div>
  );
}
