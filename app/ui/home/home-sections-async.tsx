import Link from "next/link";
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  CheckIcon,
  ClockIcon,
  PlayIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { UserType } from "@/app/lib/definitions";
import { closeGuard } from "@/app/lib/actions/guard";
import { ROLE_MANAGER } from "@/app/lib/config/constants";
import { formatDateToDDMMYYYY } from "@/app/lib/utils";
import { fetchUserMe } from "@/app/lib/data/users";
import { getHomeGuardData } from "@/app/ui/home/home-guard-data";

export async function FirstStepsSection({ gridArea }: { gridArea?: string }) {
  const user = await fetchUserMe();
  if (!user) return null;

  const [guards] = await getHomeGuardData();
  const canCheckAmbulance = ROLE_MANAGER.accessChlAmbulance(user.role, [
    "head_guard",
  ]);
  const canCheckSupplies = ROLE_MANAGER.accessChlSupplies(user.role, [
    "head_guard",
  ]);
  const canCreateGuards =
    ROLE_MANAGER.isAdmin(user.role) || ROLE_MANAGER.isHeadGuard(user.role);

  const steps = [
    {
      label: "Completar perfil",
      completed: Boolean(
        user.name?.trim() && user.lastname?.trim() && user.signature?.trim(),
      ),
      href: "/user/profile/edit",
    },
    {
      label: "Crear primera guardia",
      completed: guards.data.length > 0,
      href:
        guards.data.length > 0 || canCreateGuards
          ? ROLE_MANAGER.isAdmin(user.role)
            ? "/dashboard/guards"
            : "/history/guards"
          : undefined,
    },
    {
      label: "Completar checklist",
      completed: guards.data.some(
        (guard) =>
          guard.state === "Cerrada" ||
          guard.shifts.some((shift) => {
            const applicableChecklists = [
              ...(canCheckAmbulance
                ? [Boolean(shift.checklistAmbulance?.sign_recipient_path)]
                : []),
              ...(canCheckSupplies
                ? [Boolean(shift.checklistSupplies?.sign_recipient_path)]
                : []),
            ];

            return (
              applicableChecklists.length > 0 &&
              applicableChecklists.every(Boolean)
            );
          }),
      ),
      href: ROLE_MANAGER.isHeadGuard(user.role)
        ? "/history/guards"
        : "#guardia-curso-title",
    },
    {
      label: "Registrar insumos",
      completed: guards.data.some(
        (guard) =>
          guard.state === "Cerrada" ||
          guard.shifts.some((shift) =>
            Boolean(shift.checklistSupplies?.sign_recipient_path),
          ),
      ),
      href: ROLE_MANAGER.isHeadGuard(user.role)
        ? "/history/guards"
        : "#guardia-curso-title",
    },
  ];
  const completedSteps = steps.filter(({ completed }) => completed).length;
  const progress = Math.round((completedSteps / steps.length) * 100);

  if (progress === 100) return null;

  return (
    <section
      aria-labelledby="first-steps-title"
      className={`${gridArea} rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5`}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <RocketLaunchIcon aria-hidden="true" className="h-6 w-6" />
          </span>
          <div>
            <h2
              id="first-steps-title"
              className="text-base font-bold text-slate-900"
            >
              Primeros pasos
            </h2>
            <p className="text-xs text-slate-500">
              Completa estos pasos para comenzar a utilizar el sistema.
            </p>
          </div>
        </div>
        <div className="w-full min-[480px]:w-36">
          <div className="mb-1 flex justify-between text-[10px] text-slate-500">
            <span>
              {completedSteps} de {steps.length} completados
            </span>
            <span>{progress}%</span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-label="Progreso de primeros pasos"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <ol className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 min-[480px]:grid-cols-4">
        {steps.map(({ label, completed, href }, index) => {
          const content = (
            <>
              <span
                className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                  completed
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {completed ? (
                  <CheckIcon aria-hidden="true" className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </span>
              <span className="mt-1 block text-xs font-semibold leading-4 text-slate-800">
                {label}
              </span>
              <span
                className={`mt-0.5 block text-[10px] ${
                  completed ? "text-emerald-600" : "text-slate-500"
                }`}
              >
                {completed ? "¡Listo!" : "Pendiente"}
              </span>
            </>
          );

          return (
            <li
              key={label}
              className="relative text-center before:absolute before:left-1/2 before:top-3.5 before:z-0 before:hidden before:h-px before:w-full before:bg-slate-200 min-[480px]:before:block last:before:hidden"
            >
              {href ? (
                <Link
                  href={href}
                  className="group relative z-10 inline-block rounded-lg bg-white px-1 pb-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  {content}
                </Link>
              ) : (
                <div className="inline-block px-1 pb-1">{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export async function OperationalStatusSection({
  user,
  gridArea,
}: {
  user: UserType;
  gridArea?: string;
}) {
  const [userGuards, activeGuard] = await getHomeGuardData();
  const shiftMe = activeGuard?.shifts.find(
    ({ driver, paramedical }) =>
      driver.id === user.id || paramedical.id === user.id,
  );
  const isAdmin = ROLE_MANAGER.isAdmin(user.role);
  const canCreateGuards = ROLE_MANAGER.isHeadGuard(user.role) || isAdmin;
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

  if (activeGuard?.shifts.length) {
    const isGuardCompleted = activeGuard.shifts.every(
      ({ checklistAmbulance, checklistSupplies }) =>
        checklistAmbulance?.sign_recipient_path &&
        checklistSupplies?.sign_recipient_path,
    );

    if (isGuardCompleted) {
      activeGuard.state = "Cerrada";
      await closeGuard(activeGuard.id, activeGuard, {});
    }
  }

  const hasActiveGuard = activeGuard?.state === "En curso";
  const lastGuard = userGuards.data.reduce<
    (typeof userGuards.data)[number] | undefined
  >((latest, guard) => {
    if (!latest) return guard;

    const guardDate = new Date(guard.date).getTime();
    const latestGuardDate = new Date(latest.date).getTime();

    if (Number.isNaN(guardDate)) return latest;
    if (Number.isNaN(latestGuardDate) || guardDate > latestGuardDate) {
      return guard;
    }

    return latest;
  }, undefined);

  const delegationLocation =
    activeGuard?.delegation?.name?.replace("Delegación ", "") ||
    "Sin delegación";
  const formattedLastGuard = lastGuard
    ? Number.isNaN(new Date(lastGuard.date).getTime())
      ? "Fecha no disponible"
      : formatDateToDDMMYYYY(lastGuard.date)
    : "Nunca registrada";
  const nextAction = hasActiveGuard
    ? canContinueChecklist
      ? "Completar checklist"
      : "Ver guardia activa"
    : canCreateGuards
      ? userGuards.data.length
        ? "Crear nueva guardia"
        : "Crear tu primera guardia"
      : "Esperar asignación de guardia";
  const nextActionHref = hasActiveGuard
    ? canContinueChecklist
      ? ROLE_MANAGER.isHeadGuard(user.role)
        ? "/history/guards"
        : checklistPending.checklistUrl()
      : "/history/guards"
    : canCreateGuards
      ? isAdmin
        ? "/dashboard/guards"
        : "/history/guards"
      : undefined;

  return (
    <>
      <section
        id="guardia-curso-title"
        aria-labelledby="operational-status-title"
        className={`${gridArea} rounded-2xl border p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5 ${
          hasActiveGuard
            ? "border-emerald-200 bg-emerald-50/70"
            : "border-rose-200 bg-rose-50/70"
        }`}
      >
        <div className="grid gap-5 min-[480px]:grid-cols-[1.2fr_1fr] min-[480px]:items-center">
          <div>
            <div
              className={`mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide ${
                hasActiveGuard ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              <ClockIcon aria-hidden="true" className="h-4 w-4" />
              Estado operativo
            </div>
            <h2
              id="operational-status-title"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
            >
              {hasActiveGuard
                ? "Tienes una guardia activa"
                : "No tienes una guardia activa"}
            </h2>
            <p className="mt-1 max-w-lg text-sm leading-5 text-slate-600">
              {hasActiveGuard
                ? "Consulta el avance de tus checklists y continúa con las tareas de tu turno."
                : canCreateGuards
                  ? "Crea una nueva guardia para comenzar el registro operativo y habilitar los checklists."
                  : "Cuando el jefe de guardia te asigne un turno, podrás consultar aquí su estado y completar los checklists."}
            </p>
            {nextActionHref && (
              <Link
                href={nextActionHref}
                className={`mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  hasActiveGuard
                    ? "bg-emerald-700 hover:bg-emerald-800"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                {hasActiveGuard ? (
                  <PlayIcon aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <span aria-hidden="true" className="text-lg leading-none">
                    +
                  </span>
                )}
                {hasActiveGuard && canContinueChecklist
                  ? "Continuar checklist"
                  : "Crear nueva guardia"}
                <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
          </div>

          <dl className="grid gap-2 rounded-xl border border-white/80 bg-white/80">
            <div className="flex items-center gap-3 p-3">
              <BuildingOffice2Icon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-slate-500"
              />
              <div className="min-w-0">
                <dt className="text-[10px] text-slate-500">Delegación</dt>
                <dd className="truncate text-xs font-semibold text-slate-800">
                  {delegationLocation}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3">
              <CalendarDaysIcon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-slate-500"
              />
              <div className="min-w-0">
                <dt className="text-[10px] text-slate-500">Última guardia</dt>
                <dd className="truncate text-xs font-semibold text-slate-800">
                  {formattedLastGuard}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3">
              <ArrowRightIcon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-slate-500"
              />
              <div className="min-w-0">
                <dt className="text-[10px] text-slate-500">Próxima acción</dt>
                <dd className="truncate text-xs font-semibold text-slate-800">
                  {nextAction}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
