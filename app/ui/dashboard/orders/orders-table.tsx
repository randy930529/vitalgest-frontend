"use client";

import clsx from "clsx";
import { Tooltip } from "react-tooltip";
import { CheckCircleIcon, EyeIcon } from "@heroicons/react/24/outline";
import {
  OrderType,
  PaginatedResult,
  ToneVariants,
} from "@/app/lib/definitions";
import { STYLES } from "@/app/lib/config/constants";
import { formatDateToDDMMYYYY } from "@/app/lib/utils";
import { attendOrder } from "@/app/lib/actions/order";
import { useTableSelection } from "@/app/lib/hooks/useTableSelection";
import Filters from "@/app/ui/components/tables/table-filters";
import TablePagination from "@/app/ui/components/pagination";
import TableActions from "@/app/ui/components/tables/tabla-actions";
import TableActionEdit from "@/app/ui/components/buttons/botton-edit";
import EmptyTableRow from "@/app/ui/components/tables/empty-table-row";
import TableCheckbox from "@/app/ui/components/tables/table-checkbox";
import TableActionDelete from "@/app/ui/components/buttons/button-delete";
import { Badge } from "@/app/ui/components/badges";

const customHeaders = [
  { id: 0, label: "Fecha" },
  { id: 1, label: "Ambulancia" },
  { id: 2, label: "Estado" },
  { id: 3, label: "Notas" },
];

export default function OrdersTable({
  data,
  readonly,
}: {
  data: PaginatedResult<OrderType>;
  readonly?: boolean;
}) {
  // (Component) Tabla interactiva de pedidos - [CSR]

  const { data: orders, totalRecords } = data;
  const {
    selectedIds,
    allSelected,
    handleCheckboxChange,
    handleSelectAllChange,
  } = useTableSelection(orders);
  const segment = readonly ? "history" : "dashboard";

  return (
    <main className={clsx(STYLES.mainTable)}>
      <Filters />
      {!readonly && (
        <p className="px-4 py-2 text-xs text-slate-500" aria-live="polite">
          {selectedIds.length > 0
            ? `${selectedIds.length} pedido(s) seleccionado(s)`
            : "Selecciona pedidos para acciones masivas"}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className={clsx(STYLES.table)}>
          <caption className="sr-only">
            Tabla de pedidos realizados a farmacia.
          </caption>
          <thead className={clsx(STYLES.headerTable)}>
            <tr>
              {!readonly && (
                <th scope="col" className="px-4 py-3">
                  <div className="flex items-center">
                    <input
                      id="checkbox-all"
                      type="checkbox"
                      className="h-4 w-4 rounded-sm border-slate-300 bg-white text-rose-600 focus:ring-2 focus:ring-rose-300"
                      data-tooltip-id="checkbox-all-tooltip"
                      checked={allSelected}
                      aria-label="Seleccionar todos los pedidos"
                      onChange={(event) => {
                        handleSelectAllChange(event.target.checked);
                      }}
                    />
                    <Tooltip
                      id="checkbox-all-tooltip"
                      content="Seleccionar Todos"
                      className="font-normal capitalize"
                    />
                    <label htmlFor="checkbox-all" className="sr-only">
                      checkbox
                    </label>
                  </div>
                </th>
              )}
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
              isListEmpty={!orders.length}
              colSpan={customHeaders.length + 2}
              message="No hay pedidos para mostrar."
            />
            {orders?.map(
              ({
                id,
                createdAt,
                ambulance,
                delegation,
                status,
                notes,
                areas,
              }) => (
                <tr key={id} className={clsx(STYLES.rowTable)}>
                  <td className="w-4 p-4">
                    <TableCheckbox
                      id={`checkbox-table-${id}`}
                      checked={selectedIds.includes(id)}
                      ariaLabel={`Seleccionar pedido ${id}`}
                      onChange={(checked) => handleCheckboxChange(id, checked)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    {formatDateToDDMMYYYY(createdAt)}
                  </td>
                  <td className="px-4 py-3.5">{ambulance.number}</td>
                  <td className="px-4 py-3.5">
                    <OrderStatusShow status={status} />
                  </td>
                  <td className="px-4 py-3.5">{notes}</td>
                  <TableActions>
                    <TableActionEdit
                      editLink={`/${segment}/orders/${id}/details`}
                      title="Editar Pedido"
                      icon={EyeIcon}
                      customStyle="border-sky-300 bg-sky-50 text-sky-700 transition hover:bg-sky-100"
                    />
                    {!readonly && status === "pending" && (
                      <TableActionDelete
                        id={id}
                        title="Atender Pedido"
                        question="¿Está seguro que desea marcar como atendido el pedido?"
                        actionDelete={() =>
                          attendOrder(
                            id,
                            ambulance.id,
                            delegation.pharmacy.id,
                            areas,
                          )
                        }
                        icon={CheckCircleIcon}
                      />
                    )}
                  </TableActions>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
      <TablePagination totalItems={totalRecords} />
    </main>
  );
}

export function OrderStatusShow({ status }: { status: OrderType["status"] }) {
  const variantMap: Record<
    OrderType["status"],
    { title: string; variant: ToneVariants }
  > = {
    pending: { title: "Pendiente", variant: "warning" },
    attended: { title: "Atendido", variant: "success" },
    cancelled: { title: "Cancelado", variant: "neutral" },
  };

  const { title, variant } = variantMap[status];
  return <Badge title={title} variant={variant} />;
}
