import { Fragment, Suspense } from "react";
import { UserType } from "@/app/lib/definitions";
import {
  FirstStepsSkeleton,
  LastGuardsSkeleton,
  OperationalSummarySkeleton,
  OperationalStatusSkeleton,
  QuickActionsSkeleton,
} from "@/app/ui/home/home-skeletons";
import HomeHelpCard from "@/app/ui/home/home-help-card";
import LastGuardsTableSection from "@/app/ui/home/guards-table-section";
import {
  FirstStepsSection,
  OperationalStatusSection,
} from "@/app/ui/home/home-sections-async";
import QuickActions from "@/app/ui/home/quick-actions";
import OperationalSummary from "@/app/ui/home/operational-summary";

type UIComponent = {
  id: number;
  gridArea: string;
  Component: React.ComponentType<{ user: UserType; gridArea?: string }>;
  Skeleton?: React.ComponentType<{ gridArea?: string }>;
};

export default function MainContainer({ user }: { user: UserType }) {
  const uiComponentsGrid: UIComponent[] = [
    {
      id: 1,
      gridArea: "[grid-area:first-steps]",
      Component: FirstStepsSection,
      Skeleton: FirstStepsSkeleton,
    },
    {
      id: 2,
      gridArea: "[grid-area:operational-status]",
      Component: OperationalStatusSection,
      Skeleton: OperationalStatusSkeleton,
    },
    {
      id: 3,
      gridArea: "[grid-area:operational-summary]",
      Component: OperationalSummary,
      Skeleton: OperationalSummarySkeleton,
    },
    {
      id: 4,
      gridArea: "[grid-area:quick-actions]",
      Component: QuickActions,
      Skeleton: QuickActionsSkeleton,
    },
    {
      id: 5,
      gridArea: "[grid-area:last-guards]",
      Component: LastGuardsTableSection,
      Skeleton: LastGuardsSkeleton,
    },
    { id: 6, gridArea: "[grid-area:home-help]", Component: HomeHelpCard },
  ];
  return (
    <main
      id="home-main"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-3 pb-8 pt-5 [grid-template-areas:'first-steps'_'operational-status'_'operational-summary'_'quick-actions'_'last-guards'_'home-help'] sm:px-5 md:gap-8 md:pb-12 md:pt-8 min-[480px]:grid-cols-2 min-[480px]:[grid-template-areas:'first-steps_first-steps'_'operational-status_operational-status'_'operational-summary_operational-summary'_'quick-actions_quick-actions'_'last-guards_home-help']"
    >
      {uiComponentsGrid.map(({ id, gridArea, Component, Skeleton }) => (
        <Fragment key={id}>
          {Skeleton ? (
            <Suspense
              key={`${id}-${gridArea}`}
              fallback={<Skeleton gridArea={gridArea} />}
            >
              <Component user={user} gridArea={gridArea} />
            </Suspense>
          ) : (
            <Component user={user} gridArea={gridArea} />
          )}
        </Fragment>
      ))}
    </main>
  );
}
