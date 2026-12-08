import clsx from "clsx";
import {
  MapPinIcon,
  CalendarIcon,
  TruckIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { fetchDelegationById } from "@/app/lib/data/delegations";
import { ToneVariants, UserType } from "@/app/lib/definitions";
import { getElapsedMessage } from "@/app/lib/utils";

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}

interface DashboardCardShellProps extends StatCardProps {
  wrapperClassName: string;
  layoutClassName?: string;
  textContainerClassName?: string;
  titleClassName: string;
  valueClassName: string;
  titleWrapperClassName?: string;
  valueWrapperClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
  titleTag?: "p" | "h2";
}

function DashboardCardShell({
  title,
  value,
  icon: Icon,
  color,
  wrapperClassName,
  layoutClassName = "flex items-center justify-between gap-4",
  textContainerClassName = "min-w-0",
  titleClassName,
  valueClassName,
  titleWrapperClassName = "",
  valueWrapperClassName = "",
  iconContainerClassName = "rounded-2xl p-3.5 shadow-[0_20px_35px_-20px_rgba(15,23,42,0.6)]",
  iconClassName = "w-8 h-8 text-white",
  titleTag = "p",
}: DashboardCardShellProps) {
  const TitleTag = titleTag;

  return (
    <div className={wrapperClassName}>
      <div className={layoutClassName}>
        <div className={`${color} ${iconContainerClassName} shrink-0`}>
          <Icon className={iconClassName} />
        </div>
        <div className={textContainerClassName}>
          <TitleTag
            className={`${titleClassName} ${titleWrapperClassName} truncate`}
          >
            {title}
          </TitleTag>
          <p className={`${valueClassName} ${valueWrapperClassName} truncate`}>
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

export function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <DashboardCardShell
      title={title}
      value={value}
      icon={Icon}
      color={color}
      wrapperClassName="min-h-28 rounded-[24px] border border-white/80 bg-white/90 p-5 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-[0_35px_65px_-45px_rgba(15,23,42,0.5)]"
      titleClassName="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900"
      valueClassName="mt-2 text-3xl font-semibold text-slate-600"
    />
  );
}

export async function DelegationInfoCard({
  delegationId,
}: {
  delegationId: string;
}) {
  const delegation = await fetchDelegationById(delegationId);
  const delegationNameShort =
    delegation?.name?.replace("Delegación ", "") || "";

  return (
    <div className="rounded-[24px] border border-white/80 bg-white/90 p-3 sm:p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm transition hover:shadow-[0_35px_65px_-45px_rgba(15,23,42,0.5)]">
      <div className="flex items-center justify-between gap-3">
        <div className="bg-emerald-600 rounded-2xl p-3.5 shadow-[0_20px_35px_-20px_rgba(15,23,42,0.6)] shrink-0">
          <MapPinIcon className="h-6 w-6 text-white" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold tracking-tight truncate">
            {delegationNameShort}
          </h2>
          <p className="mt-0 tracking-tight text-slate-500 sm:mt-1 text-sm truncate">
            Tu delegación actual
          </p>
        </div>
      </div>
    </div>
  );
}

export function CardAmbulancesGuard({
  title,
  value,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <DashboardCardShell
      title={title}
      value={value}
      icon={Icon}
      color={color}
      titleTag="h2"
      wrapperClassName="min-h-28 rounded-[24px] border border-white/80 bg-white/90 p-3 sm:p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-[0_35px_65px_-45px_rgba(15,23,42,0.5)]"
      layoutClassName="flex items-center justify-between gap-3"
      textContainerClassName="min-w-0"
      titleWrapperClassName="hidden sm:block"
      valueWrapperClassName="text-xs sm:text-sm"
      titleClassName="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500"
      valueClassName="mt-0 sm:mt-1 font-semibold leading-tight text-slate-800"
      iconContainerClassName="rounded-2xl p-3.5 shadow-[0_20px_35px_-20px_rgba(15,23,42,0.6)]"
      iconClassName="h-8 w-8 text-white"
    />
  );
}

export function SummaryCard({
  title,
  subtitle,
  summaryType,
  summaryIcon: Icon,
}: {
  title: string;
  subtitle?: string;
  summaryType: ToneVariants;
  summaryIcon?: React.ElementType;
}) {
  return (
    <div
      className={clsx("rounded-2xl border p-3 text-center", {
        "border-emerald-100 bg-emerald-50/70 text-emerald-600":
          summaryType === "success",
        "border-orange-100 bg-orange-50/70 text-orange-600":
          summaryType === "warning",
        "border-rose-100 bg-rose-50/70 text-rose-600": summaryType === "danger",
        "border-slate-100 bg-slate-50/70 text-slate-600":
          summaryType === "neutral",
        "border-sky-100 bg-sky-50/70 text-sky-600": summaryType === "default",
      })}
    >
      {Icon && (
        <Icon
          className={clsx("mx-auto mb-1 h-5 w-5", {
            "text-emerald-600": summaryType === "success",
            "text-orange-600": summaryType === "warning",
            "text-rose-600": summaryType === "danger",
            "text-slate-600": summaryType === "neutral",
            "text-sky-600": summaryType === "default",
          })}
        />
      )}
      <p
        className={clsx("text-2xl font-semibold", {
          "text-emerald-900": summaryType === "success",
          "text-orange-900": summaryType === "warning",
          "text-rose-900": summaryType === "danger",
          "text-slate-900": summaryType === "neutral",
          "text-sky-900": summaryType === "default",
        })}
      >
        {title}
      </p>
      {subtitle && (
        <p
          className={clsx("text-xs font-medium", {
            "text-emerald-700": summaryType === "success",
            "text-orange-700": summaryType === "warning",
            "text-rose-700": summaryType === "danger",
            "text-slate-700": summaryType === "neutral",
            "text-sky-700": summaryType === "default",
          })}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
