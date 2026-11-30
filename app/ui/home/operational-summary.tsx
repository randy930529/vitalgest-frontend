import {
  ClipboardDocumentCheckIcon,
  ClockIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import { UserType } from "@/app/lib/definitions";
import { getHomeGuardData } from "@/app/ui/home/home-guard-data";
import { getElapsedMessage } from "@/app/lib/utils";

export default async function OperationalSummary({
  user,
  gridArea,
}: {
  user: UserType;
  gridArea?: string;
}) {
  const [guards, currentGuard] = await getHomeGuardData(user);
  const shifts = guards.data.flatMap((guard) => guard.shifts || []);

  const completedChecklists = shifts.reduce(
    (total, shift) =>
      total +
      Number(Boolean(shift.checklistAmbulance?.sign_recipient_path)) +
      Number(Boolean(shift.checklistSupplies?.sign_recipient_path)),
    0,
  );

  const timeElapsed = getElapsedMessage(
    new Date(currentGuard?.date || new Date()),
    new Date(),
  );

  const metrics = [
    {
      label: "Guardias actual",
      value: "DF434F7",
      detail: timeElapsed,
      icon: TruckIcon,
      className: "border-violet-100 bg-violet-50/80",
      iconClassName: "bg-violet-100 text-violet-700",
    },
    {
      label: "Guardias activas",
      value: guards.data.filter(({ state }) => state === "En curso").length,
      detail: "En curso",
      icon: ShieldCheckIcon,
      className: "border-blue-100 bg-blue-50/80",
      iconClassName: "bg-blue-100 text-blue-700",
    },
    {
      label: "Checklists",
      value: completedChecklists,
      detail: "Completados",
      icon: ClipboardDocumentCheckIcon,
      className: "border-emerald-100 bg-emerald-50/80",
      iconClassName: "bg-emerald-100 text-emerald-700",
    },
    {
      label: "Historial",
      value: guards.data.length,
      detail: "Registros",
      icon: ClockIcon,
      className: "border-slate-200 bg-slate-50/80",
      iconClassName: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <section
      aria-labelledby="operational-summary-title"
      className={`${gridArea} rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5`}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2
            id="operational-summary-title"
            className="text-lg font-bold tracking-tight text-slate-900"
          >
            Resumen operativo
          </h2>
          <p className="text-xs text-slate-500">
            Información de tus guardias registradas.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-4">
        {metrics.map(
          ({ label, value, detail, icon: Icon, className, iconClassName }) => (
            <li
              key={label}
              className={`min-w-0 rounded-xl border p-3 ${className}`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconClassName}`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="mt-2 truncate text-xs font-semibold text-slate-800">
                {label}
              </h3>
              <p className="text-xl font-bold leading-6 text-slate-900">
                {value}
              </p>
              <p className="text-[10px] text-slate-500">{detail}</p>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
