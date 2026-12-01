import type { ElementType } from "react";
import Link from "next/link";
import {
  ChevronRightIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { UserType } from "@/app/lib/definitions";
import { ROLE_MANAGER } from "@/app/lib/config/constants";
import { getHomeGuardData } from "@/app/ui/home/home-guard-data";

type QuickActionItem = {
  href: string;
  title: string;
  description: string;
  icon: ElementType;
  iconClassName: string;
  titleClassName: string;
  cardClassName: string;
  arrowClassName: string;
};

export default async function QuickActions({
  user,
  gridArea,
}: {
  user: UserType;
  gridArea?: string;
}) {
  const [_, activeGuard] = await getHomeGuardData();
  const shiftMe = activeGuard?.shifts.find(
    ({ driver, paramedical }) =>
      driver.id === user.id || paramedical.id === user.id,
  );
  const isAdmin = ROLE_MANAGER.isAdmin(user.role);
  const canCreateGuards = isAdmin || ROLE_MANAGER.isHeadGuard(user.role);
  const canContinueChecklist =
    ROLE_MANAGER.accessChlAmbulance(user.role) ||
    ROLE_MANAGER.accessChlSupplies(user.role);
  const useAmbulanceChecklist = ROLE_MANAGER.accessChlAmbulance(user.role);
  const checklistType = useAmbulanceChecklist ? "ambulances" : "supplies";
  const checklist = useAmbulanceChecklist
    ? shiftMe?.checklistAmbulance
    : shiftMe?.checklistSupplies;

  const checklistPending = {
    checklistUrl(): string {
      if (!activeGuard || !shiftMe || checklist?.sign_recipient_path) {
        return "/history/guards";
      }

      const routeId = checklist?.id ?? shiftMe.id;
      const route = !checklist
        ? "create"
        : useAmbulanceChecklist
          ? `edit?shiftId=${shiftMe.id}&step=1`
          : `edit?shiftId=${shiftMe.id}&ambulance=${shiftMe.ambulance.id}&step=1`;

      return `/checklists/${activeGuard.id}/${checklistType}/${routeId}/${route}`;
    },
  };

  const actions: QuickActionItem[] = [
    ...(canCreateGuards
      ? [
          {
            href: isAdmin ? "/dashboard/guards" : "/history/guards",
            title: "Crear guardia",
            description: "Inicia un nuevo turno operativo",
            icon: PlusIcon,
            iconClassName: "bg-rose-100 text-rose-600",
            titleClassName: "text-rose-500",
            cardClassName: "border-rose-200 bg-rose-50/60 hover:bg-rose-50",
            arrowClassName: "text-rose-500",
          },
        ]
      : []),
    ...(canContinueChecklist &&
    shiftMe &&
    !checklist?.sign_recipient_path
      ? [
          {
            href: checklistPending.checklistUrl(),
            title: "Continuar checklist",
            description: "Completa los pendientes",
            icon: ClipboardDocumentCheckIcon,
            iconClassName: "bg-blue-100 text-blue-700",
            titleClassName: "text-blue-700",
            cardClassName: "border-blue-200 bg-blue-50/60 hover:bg-blue-50",
            arrowClassName: "text-blue-600",
          },
        ]
      : []),
    {
      href: "/history/guards",
      title: "Ver historial",
      description: "Consulta tus guardias anteriores",
      icon: ClockIcon,
      iconClassName: "bg-slate-100 text-slate-700",
      titleClassName: "text-slate-700",
      cardClassName: "border-slate-200 bg-white hover:bg-slate-50",
      arrowClassName: "text-slate-500",
    },
  ];

  return (
    <section
      aria-labelledby="quick-actions-title"
      className={`${gridArea} rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5`}
    >
      <header className="mb-3">
        <h2
          id="quick-actions-title"
          className="text-lg font-bold tracking-tight text-slate-900"
        >
          Acciones rápidas
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Accede a las funciones principales de forma rápida y sencilla.
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-3">
        {actions.map(
          ({
            href,
            title,
            description,
            icon: Icon,
            iconClassName,
            titleClassName,
            cardClassName,
            arrowClassName,
          }) => (
            <li key={title}>
              <Link
                href={href}
                className={`flex min-h-[72px] items-center gap-2 rounded-xl border p-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:gap-3 sm:p-3 ${cardClassName}`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconClassName}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-xs font-semibold leading-4 ${titleClassName} sm:text-sm`}
                  >
                    {title}
                  </span>
                  <span className="mt-0.5 block text-[10px] leading-3 text-slate-500 sm:text-xs">
                    {description}
                  </span>
                </span>
                <ChevronRightIcon
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 ${arrowClassName}`}
                />
              </Link>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
