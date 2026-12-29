import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { QueryParamsType, UserType } from "@/app/lib/definitions";
import { fetchGuardsUserMe } from "@/app/lib/data/guards";
import { getSession } from "@/app/lib/dal";
import { getPaginationParams } from "@/app/lib/utils";
import { ROLE_MANAGER } from "@/app/lib/config/constants";
import { fetchStaffMembers } from "@/app/lib/data/users";
import {
  fetchAmbulances,
  fetchAmbulancesByDelegationId,
} from "@/app/lib/data/ambulances";
import {
  fetchDelegations,
  fetchDelegationsByIds,
} from "@/app/lib/data/delegations";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import GuardsTable from "@/app/ui/dashboard/guards/guards-table";
import { TableSkeletonBase } from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import Filters from "@/app/ui/components/tables/table-filters";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Historial de Guardias",
};

const customHeaders = TABLE_HEADERS.guards;

export default async function GuardsPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  // (Página) Gestionar guardias - [SSR]

  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const user = session.user;
  const isAdmin = ROLE_MANAGER.isAdmin(user.role);
  const readonly = !ROLE_MANAGER.isHeadGuard(user.role) && !isAdmin;

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const getAmbulances = isAdmin
    ? () => fetchAmbulances()
    : () => fetchAmbulancesByDelegationId(user.delegationId);
  const getDelegations = isAdmin
    ? () => fetchDelegations()
    : () => fetchDelegationsByIds([user.delegationId]);

  const fetchGuardsGuardChiefsAndDelegations = async () =>
    await Promise.all([
      fetchGuardsUserMe({ ...pagination, search }),
      getAmbulances().then((result) => result.data),
      getDelegations().then((result) => result.data),
      fetchStaffMembers(user.delegationId, isAdmin).then<
        [UserType[], UserType[], UserType[]]
      >(([guardChiefs, drivers, paramedicals]) =>
        isAdmin
          ? [guardChiefs, drivers, paramedicals]
          : [
              guardChiefs.filter((g) => g.id === user.id),
              drivers,
              paramedicals,
            ],
      ),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/" },
          { label: "Guardias", href: "/history/guards", active: true },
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
          fetchData={fetchGuardsGuardChiefsAndDelegations}
          WrappedComponent={GuardsTable}
          readonly={readonly}
          route="/history/guards"
        />
      </Suspense>
    </section>
  );
}
