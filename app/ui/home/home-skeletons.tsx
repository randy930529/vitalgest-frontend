import {
  SkeletonBlock,
  SkeletonLine,
} from "@/app/ui/components/skeletons";

export function FirstStepsSkeleton() {
  return (
    <section
      aria-label="Cargando primeros pasos"
      className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <SkeletonLine className="h-4 w-28" />
            <SkeletonLine className="h-3 w-56 max-w-full" />
          </div>
        </div>
        <SkeletonLine className="hidden h-6 w-36 min-[480px]:block" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 min-[480px]:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <SkeletonBlock className="h-7 w-7 rounded-full" />
            <SkeletonLine className="h-3 w-24 max-w-full" />
            <SkeletonLine className="h-3 w-12" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function OperationalStatusSkeleton() {
  return (
    <section
      aria-label="Cargando estado operativo"
      className="grid gap-5 rounded-2xl border border-rose-100 bg-rose-50/70 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] min-[480px]:grid-cols-[1.2fr_1fr] min-[480px]:items-center sm:p-5"
    >
      <div className="space-y-3">
        <SkeletonLine className="h-4 w-32" />
        <SkeletonLine className="h-6 w-64 max-w-full" />
        <SkeletonLine className="h-4 w-full max-w-lg" />
        <SkeletonBlock className="h-10 w-44 rounded-lg" />
      </div>
      <div className="grid gap-2">
        <SkeletonBlock className="h-14 rounded-xl" />
        <SkeletonBlock className="h-14 rounded-xl" />
        <SkeletonBlock className="h-14 rounded-xl" />
      </div>
    </section>
  );
}

export function OperationalSummarySkeleton() {
  return (
    <section
      aria-label="Cargando resumen de operación"
      className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="space-y-2">
          <SkeletonLine className="h-5 w-44" />
          <SkeletonLine className="h-3 w-56 max-w-full" />
        </div>
        <SkeletonLine className="h-5 w-28" />
      </div>
      <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <SkeletonBlock key={index} className="h-28 rounded-xl" />
        ))}
      </div>
    </section>
  );
}

export function LastGuardsSkeleton() {
  return (
    <>
      <span className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
        <SkeletonBlock className="h-12 w-12 rounded-lg" />
      </span>
      <SkeletonLine className="h-5 w-64 max-w-full" />
      <SkeletonLine className="mt-2 h-4 w-80 max-w-full" />
      <SkeletonBlock className="mt-4 h-10 w-56 max-w-full rounded-lg" />
    </>
  );
}
