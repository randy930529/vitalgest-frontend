"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function MobileNavScroller({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const nextCanScrollLeft = viewport.scrollLeft > 1;
    const nextCanScrollRight =
      viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1;

    setCanScrollLeft((current) =>
      current === nextCanScrollLeft ? current : nextCanScrollLeft,
    );
    setCanScrollRight((current) =>
      current === nextCanScrollRight ? current : nextCanScrollRight,
    );
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(viewport);
    observer.observe(track);
    updateScrollState();

    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollByPage = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.scrollBy({
      left: direction * viewport.clientWidth * 0.75,
      behavior: "auto",
    });
  };

  return (
    <div className="isolate flex grow flex-row flex-nowrap items-center justify-start gap-2 rounded-[24px] border border-white/70 bg-white/90 p-2 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm md:flex-col md:items-stretch md:gap-0">
      {canScrollLeft && (
        <button
          type="button"
          aria-label="Desplazar navegación a la izquierda"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 md:hidden"
          onClick={() => scrollByPage(-1)}
        >
          <ChevronLeftIcon aria-hidden="true" className="h-5 w-5" />
        </button>
      )}
      <div
        ref={viewportRef}
        onScroll={updateScrollState}
        className="flex min-w-0 flex-1 snap-x snap-proximity overflow-x-auto scroll-smooth motion-reduce:scroll-auto md:flex-col md:overflow-visible md:snap-none md:scroll-auto"
      >
        <div
          ref={trackRef}
          className="flex w-max min-w-full flex-nowrap items-center gap-2 md:h-full md:w-full md:min-w-0 md:flex-col md:items-stretch md:gap-0 md:space-y-2"
        >
          {children}
        </div>
      </div>
      {canScrollRight && (
        <button
          type="button"
          aria-label="Desplazar navegación a la derecha"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 md:hidden"
          onClick={() => scrollByPage(1)}
        >
          <ChevronRightIcon aria-hidden="true" className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
