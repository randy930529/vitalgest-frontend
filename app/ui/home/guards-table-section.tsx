import Link from "next/link";
import clsx from "clsx";
import {
  ChevronRightIcon,
  DocumentMagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { ShiftType, UserType } from "@/app/lib/definitions";
import { fetchLastGuardsByUserId } from "@/app/lib/data/guards";
import { formatDateToDDMMYYYY } from "@/app/lib/utils";
import { STYLES } from "@/app/lib/config/constants";
import { GuardStateShow } from "@/app/ui/dashboard/guards/guards-table";

const customHeaders = [
  { id: 0, label: "Jefe de Guardia" },
  { id: 1, label: "Fecha" },
  { id: 2, label: "Ambulancias" },
  { id: 3, label: "Estado" },
];

export default async function LastGuardsTableSection({
  user,
  gridArea,
}: {
  user: UserType;
  gridArea?: string;
}) {
  const guards = await fetchLastGuardsByUserId(user.id, 5);

  const ambulancesToString = (shifts: ShiftType[]): string => {
    if (shifts.length === 0) return "-";
    return shifts.map(({ ambulance }) => ambulance.number).join(", ");
  };

  return (
    <section
      className={`${gridArea} rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5`}
      aria-label="Últimas guardias"
    >
      <div className="flex items-center justify-between gap-4 text-left">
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
      </div>
      <div className="mt-3 flex flex-col rounded-xl border border-slate-200/80 bg-white/40 px-4 py-5 sm:px-6 overflow-x-auto md:items-center md:justify-center">
        {guards.length ? (
          <table className={clsx(STYLES.table)}>
            <caption className="sr-only">
              Tabla de historial de ultimas guardias con jefe de guardia, fecha,
              ambulancias y estado.
            </caption>
            <thead className={clsx(STYLES.headerTable)}>
              <tr>
                {customHeaders.map((header) => (
                  <th key={header.id} scope="col" className="px-4 py-3">
                    {header.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guards?.map((guard) => (
                <tr key={guard.id} className={clsx(STYLES.rowTable)}>
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-medium text-slate-900 md:whitespace-nowrap"
                  >
                    {guard.guardChief?.name}
                  </th>
                  <td className="px-4 py-3.5">
                    {formatDateToDDMMYYYY(guard.date)}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-ellipsis max-w-[200px]">
                    {ambulancesToString(guard.shifts)}
                  </td>
                  <td className="px-4 py-3.5">
                    <GuardStateShow state={guard.state} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="mt-3 flex min-h-[272px] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white/40 px-4 py-5 text-center sm:px-6">
            <span className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
              <DocumentMagnifyingGlassIcon
                aria-hidden="true"
                className="h-16 w-16 text-slate-300"
                strokeWidth={1.2}
              />
            </span>
            <p className="text-base font-semibold tracking-tight text-slate-900">
              Aún no existen guardias registradas.
            </p>
            <p className="mt-1 max-w-md text-sm leading-5 text-slate-500">
              Cuando crees tu primera guardia, aparecerá aquí junto con sus
              detalles.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
