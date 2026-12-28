"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { NAV_ICONS, type NavIconName } from "@/app/ui/components/navigations";

export interface NavSubLinksProps {
  name: string;
  iconName?: NavIconName;
  children?: React.ReactNode;
}
export function NavSubLinks({ name, iconName, children }: NavSubLinksProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sublinksRef = useRef<HTMLUListElement>(null);
  const Icon = iconName ? NAV_ICONS[iconName] : undefined;
  const controlsId = `${name.toLowerCase().replace(/\s+/g, "-")}-submenu`;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);

    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  useEffect(() => {
    if (!isOpen || !isMobile) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !buttonRef.current?.contains(target) &&
        !sublinksRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobile, isOpen]);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    const sublinks = sublinksRef.current;
    if (!button || !sublinks) return;

    if (!isMobile || !isOpen) {
      if (sublinks.matches(":popover-open")) sublinks.hidePopover();
      return;
    }

    const updatePosition = () => {
      const margin = 12;
      const gap = 8;
      const buttonRect = button.getBoundingClientRect();
      const width = Math.min(192, window.innerWidth - margin * 2);

      sublinks.style.width = `${width}px`;
      if (!sublinks.matches(":popover-open")) sublinks.showPopover();

      const height = sublinks.getBoundingClientRect().height;
      const belowTop = buttonRect.bottom + gap;
      const top =
        belowTop + height <= window.innerHeight - margin
          ? belowTop
          : Math.max(margin, buttonRect.top - height - gap);
      const left = Math.max(
        margin,
        Math.min(buttonRect.left, window.innerWidth - width - margin),
      );

      sublinks.style.top = `${top}px`;
      sublinks.style.left = `${left}px`;
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    const observer = new ResizeObserver(updatePosition);
    observer.observe(sublinks);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      observer.disconnect();
      if (sublinks.matches(":popover-open")) sublinks.hidePopover();
    };
  }, [isMobile, isOpen]);

  return (
    <div
      className={clsx("relative flex shrink-0 flex-col snap-start md:w-full", {
        "z-[70]": isOpen,
      })}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={name}
        title={name}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={controlsId}
        className="group relative z-[71] flex h-[52px] w-[52px] flex-none items-center justify-center gap-2 rounded-2xl bg-slate-50 p-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 md:h-[48px] md:w-full md:justify-start md:px-3"
        onClick={() => setIsOpen((open) => !open)}
      >
        {Icon && <Icon aria-hidden="true" className="h-5 w-5 md:hidden" />}
        <span className="hidden whitespace-nowrap text-center md:block">
          {name}
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className={`absolute bottom-2 right-2 h-3 w-3 rounded-full bg-white text-slate-600 shadow-sm transition md:static md:h-5 md:w-5 md:rounded-none md:bg-transparent md:shadow-none ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <ul
        id={controlsId}
        ref={sublinksRef}
        popover={isMobile ? "manual" : undefined}
        role="menu"
        aria-label={`Submenu ${name}`}
        hidden={!isMobile && !isOpen}
        className={clsx(
          isMobile
            ? "fixed inset-auto z-[100] m-0 max-h-[calc(100dvh-1.5rem)] overflow-y-auto space-y-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-[0_20px_40px_-25px_rgba(15,23,42,0.5)] backdrop-blur-sm"
            : "absolute right-0 top-full z-[72] mt-2 w-48 space-y-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-[0_20px_40px_-25px_rgba(15,23,42,0.5)] backdrop-blur-sm md:static md:mt-0 md:w-full md:space-y-2 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-0",
        )}
      >
        {children}
      </ul>
    </div>
  );
}
