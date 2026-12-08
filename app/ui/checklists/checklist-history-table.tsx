import clsx from "clsx";
import {
  CheckListAmbulanceType,
  ChecklistSuppliesType,
  PaginatedResult,
} from "@/app/lib/definitions";
import { STYLES } from "@/app/lib/config/constants";
import { formatDateToDDMMYYYY } from "@/app/lib/utils";
import TableActions from "@/app/ui/components/tables/tabla-actions";
import TableActionEdit from "@/app/ui/components/buttons/botton-edit";
import Filters from "@/app/ui/components/tables/table-filters";
import EmptyTableRow from "@/app/ui/components/tables/empty-table-row";
import TablePagination from "@/app/ui/components/pagination";
import { Badge } from "@/app/ui/components/badges";

const customHeaders = [
  { id: 1, label: "Ambulancia" },
  { id: 2, label: "Fecha" },
  { id: 3, label: "Estado" },
  { id: 4, label: "Notas" },
];

export default function ChecklistHistoryTable({
  data,
}: {
  data: [PaginatedResult<CheckListAmbulanceType | ChecklistSuppliesType>];
}) {
  // (Component) Historial de Checklists - [CSR]
  const [{ data: checklist, totalRecords }] = data;
  console.log(checklist);

  return (
    <main className={clsx(STYLES.mainTable)}>
      <Filters></Filters>
      <div className="overflow-x-auto">
        <table className={clsx(STYLES.table)}>
          <caption className="sr-only">
            Tabla de historial de checklists de guardias, con información de
            jefe de guardia, fecha, ambulancias y estado.
          </caption>
          <thead className={clsx(STYLES.headerTable)}>
            <tr>
              {customHeaders.map((header) => (
                <th key={header.id} scope="col" className="px-4 py-3">
                  {header.label}
                </th>
              ))}
              <th scope="col" className="px-4 py-3 text-right">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            <EmptyTableRow
              isListEmpty={!checklist.length}
              colSpan={customHeaders.length + 1}
            />
            {checklist?.map((checklistItem) => {
              const { id, createdAt, updatedAt, sign_recipient_path } =
                checklistItem;
              const ambulance =
                "ambulance" in checklistItem
                  ? checklistItem.ambulance
                  : "shift" in checklistItem
                    ? (
                        checklistItem.shift as {
                          ambulance?: CheckListAmbulanceType["ambulance"];
                        }
                      ).ambulance
                    : undefined;
              const notes =
                "notes" in checklistItem ? checklistItem.notes : undefined;

              return (
                <tr key={id} className={clsx(STYLES.rowTable)}>
                  <th
                    scope="row"
                    className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900"
                  >
                    {ambulance?.number}
                  </th>
                  <td className="px-4 py-3.5">
                    {formatDateToDDMMYYYY(updatedAt || createdAt)}
                  </td>

                  <td className="px-4 py-3.5">
                    <Badge
                      title={sign_recipient_path ? "Finalizado" : "Pendiente"}
                      variant={sign_recipient_path ? "success" : "warning"}
                    />
                  </td>
                  <td className="px-4 py-3.5">{notes ? notes : "Sin notas"}</td>
                  <TableActions>
                    {/* <TableActionDetail
                    guard={guard}
                    title="Detalles de la Guardia"
                    readonly={!!readonly}
                    currentUserRole={userRole || ""}
                    currentUserId={isAdmin ? undefined : userId}
                  /> */}
                    <TableActionEdit editLink={`/${id}/edit`} />
                  </TableActions>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <TablePagination totalItems={totalRecords} />
    </main>
  );
}
