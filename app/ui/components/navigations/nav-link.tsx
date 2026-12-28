"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import clsx from "clsx";
import { NAV_ICONS, type NavIconName } from "@/app/ui/components/navigations";

export interface NavLinkData {
  name: string;
  href: string;
  icon?: NavIconName;
}

export function NavLink({
  link,
  showLabelOnMobile = false,
}: {
  link: NavLinkData;
  showLabelOnMobile?: boolean;
}) {
  const Icon = link.icon ? NAV_ICONS[link.icon] : undefined;
  const labelClass =
    Icon && !showLabelOnMobile ? "sr-only md:not-sr-only md:block" : "block";
  const linkClass = clsx(
    "group flex items-center gap-2 rounded-2xl bg-slate-50 text-sm font-semibold text-slate-800 transition snap-start hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700",
    {
      "h-[48px] w-full justify-start px-4 md:px-3": !Icon,
      "h-[48px] w-full flex-none justify-start px-3":
        Icon && showLabelOnMobile,
      "h-[52px] w-[52px] flex-none justify-center p-3 hover:-translate-y-0.5 md:h-[48px] md:w-full md:justify-start md:px-3":
        Icon && !showLabelOnMobile,
    },
  );

  const segment = useSelectedLayoutSegments();
  const isActive =
    link.href === `/${segment.join("/")}` ||
    (link.href === "/dashboard" && segment.length === 0);

  const setActiveClassName = (classNames: string | undefined) =>
    clsx(classNames, {
      "!text-rose-600": isActive,
    });

  return (
    <Link
      href={link.href}
      className={setActiveClassName(linkClass)}
      aria-label={link.name}
      title={link.name}
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          className={setActiveClassName(
            "h-5 w-5 text-slate-700 transition group-hover:text-rose-600",
          )}
        />
      )}
      <p className={labelClass}>{link.name}</p>
    </Link>
  );
}
