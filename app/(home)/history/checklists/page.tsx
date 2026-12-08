import { Suspense } from "react";
import { Metadata } from "next";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeletonBase } from "@/app/ui/components/skeletons";
import { getPaginationParams } from "@/app/lib/utils";
import { WrapperTable } from "@/app/ui/components/wrappers";
import { fetchGuardsChecklistsUserMe } from "@/app/lib/data/guards";
import ChecklistHistoryTable from "@/app/ui/checklists/checklist-history-table";
import Filters from "@/app/ui/components/tables/table-filters";

export const metadata: Metadata = {
  title: "Historial de Checklists",
};

export default async function ChecklistHistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; display?: string }>;
}) {
  // (Página) Listado de checklists - [SSR]

  const { page, display } = await searchParams;
  const params = getPaginationParams(Number(page), Number(display));

  const fetchChecklistsHistory = async () =>
    await Promise.all([fetchGuardsChecklistsUserMe(params)]);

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
          <TableSkeletonBase>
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
