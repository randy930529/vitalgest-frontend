import { Suspense } from "react";
import Link from "next/link";
import { UserType } from "@/app/lib/definitions";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  FirstStepsSkeleton,
  LastGuardsSkeleton,
  OperationalSummarySkeleton,
  OperationalStatusSkeleton,
} from "@/app/ui/home/home-skeletons";
import HomeHelpCard from "@/app/ui/home/home-help-card";
import LastGuardsTableSection from "@/app/ui/home/guards-table-section";
import {
  FirstStepsSection,
  OperationalStatusSection,
} from "@/app/ui/home/home-sections-async";
import QuickActions from "@/app/ui/home/quick-actions";
import OperationalSummary from "@/app/ui/home/operational-summary";

export default function MainContainer({ user }: { user: UserType }) {
  return (
    <main
      id="home-main"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-3 pb-8 pt-5 [grid-template-areas:'first-steps'_'operational-status'_'operational-summary'_'quick-actions'_'last-guards'_'home-help'] sm:px-5 md:gap-8 md:pb-12 md:pt-8 min-[480px]:grid-cols-2 min-[480px]:[grid-template-areas:'first-steps_first-steps'_'operational-status_operational-status'_'operational-summary_operational-summary'_'quick-actions_quick-actions'_'last-guards_home-help']"
    >
      <div className="[grid-area:first-steps]">
        <Suspense fallback={<FirstStepsSkeleton />}>
          <FirstStepsSection user={user} />
        </Suspense>
      </div>

      <div className="[grid-area:operational-status]">
        <Suspense fallback={<OperationalStatusSkeleton />}>
          <OperationalStatusSection user={user} />
        </Suspense>
      </div>

      <div className="[grid-area:operational-summary]">
        <Suspense fallback={<OperationalSummarySkeleton />}>
          <OperationalSummary user={user} />
        </Suspense>
      </div>

      <div className="[grid-area:quick-actions]">
        <QuickActions user={user} />
      </div>

      <section
        className="[grid-area:last-guards] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5"
        aria-label="Últimas guardias"
      >
        <header className="flex items-center justify-between gap-4 text-left">
          <h2
            id="ultimas-guardias-title"
            className="text-lg font-bold tracking-tight text-slate-900 md:text-xl"
          >
            Últimas guardias
          </h2>
          <Link
            href="/history/guards"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-800"
          >
            Ver todo
            <ChevronRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </header>
        <div className="mt-3 flex flex-col rounded-xl border border-slate-200/80 bg-white/40 px-4 py-5 sm:px-6 overflow-x-auto md:items-center md:justify-center">
          <Suspense fallback={<LastGuardsSkeleton />}>
            <LastGuardsTableSection user={user} />
          </Suspense>
        </div>
      </section>
      <div className="[grid-area:home-help]">
        <HomeHelpCard />
      </div>
    </main>
  );
}
