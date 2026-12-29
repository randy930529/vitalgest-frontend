import { Suspense } from "react";
import { Metadata } from "next";
import { QueryParamsType } from "@/app/lib/definitions";
import { getPaginationParams } from "@/app/lib/utils";
import { fetchGuardsChecklistsUserMe } from "@/app/lib/data/guards";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperTable } from "@/app/ui/components/wrappers";
import Filters from "@/app/ui/components/tables/table-filters";
import { TABLE_HEADERS } from "@/app/lib/config/constants";
import { TableSkeletonBase } from "@/app/ui/components/skeletons";
import ChecklistHistoryTable from "@/app/ui/checklists/checklist-history-table";

export const metadata: Metadata = {
  title: "Historial de Checklists",
};

const customHeaders = TABLE_HEADERS.checklists;

export default async function ChecklistHistoryPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  // (Página) Listado de checklists - [SSR]

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchChecklistsHistory = async () =>
    await Promise.all([fetchGuardsChecklistsUserMe({ ...pagination, search })]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/" },
          { label: "Checklists", href: "/history/checklists", active: true },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeletonBase
            customHeaders={customHeaders}
            showSelection={false}
          >
            <Filters></Filters>
          </TableSkeletonBase>
        }
      >
        <WrapperTable
          fetchData={fetchChecklistsHistory}
          WrappedComponent={ChecklistHistoryTable}
        />
      </Suspense>
    </section>
  );
}
