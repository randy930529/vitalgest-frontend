import { Suspense } from "react";
import { Metadata } from "next";
import { QueryParamsType } from "@/app/lib/definitions";
import { fetchGuards } from "@/app/lib/data/guards";
import { fetchAmbulances } from "@/app/lib/data/ambulances";
import { fetchStaffMembers } from "@/app/lib/data/users";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import GuardsTable from "@/app/ui/dashboard/guards/guards-table";
import {
  GuardFormSkeleton,
  TableSkeleton,
} from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Gestión de Guardias",
};

const customHeaders = TABLE_HEADERS.guards;

export default async function GuardsPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  // (Página) Gestionar guardias - [SSR]

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchGuardsGuardChiefsAndDelegations = async () =>
    await Promise.all([
      fetchGuards({ ...pagination, search }),
      fetchAmbulances().then((result) => result.data),
      fetchDelegations().then((result) => result.data),
      fetchStaffMembers("", true),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          { label: "Guardias", href: "/dashboard/guards", active: true },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Guardia"
            customHeaders={customHeaders}
            modelContent={<GuardFormSkeleton />}
          />
        }
      >
        <WrapperTable
          fetchData={fetchGuardsGuardChiefsAndDelegations}
          WrappedComponent={GuardsTable}
        />
      </Suspense>
    </section>
  );
}
