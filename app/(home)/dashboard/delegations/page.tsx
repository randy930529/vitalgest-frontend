import { Suspense } from "react";
import { Metadata } from "next";
import { QueryParamsType } from "@/app/lib/definitions";
import { fetchMxStates } from "@/app/lib/data/locations";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperTable } from "@/app/ui/components/wrappers";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import DelegationTable from "@/app/ui/dashboard/delegations/delegation-table";
import DelegationForm from "@/app/ui/dashboard/delegations/create/delegation-form";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Gestión de Delegaciones",
};

const customHeaders = TABLE_HEADERS.delegations;

export default async function DelegationsPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  // (Página) Gestionar delegaciones - [SSR]

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchDataDelegationsAndMXStates = async () =>
    await Promise.all([
      fetchDelegations({ ...pagination, search }),
      fetchMxStates(),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          {
            label: "Delegaciones",
            href: "/dashboard/delegations",
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Delegación"
            customHeaders={customHeaders}
            modelContent={<DelegationForm customMxStates={[]} />}
          />
        }
      >
        <WrapperTable
          fetchData={fetchDataDelegationsAndMXStates}
          WrappedComponent={DelegationTable}
        />
      </Suspense>
    </section>
  );
}
