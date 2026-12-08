import { Suspense } from "react";
import { Metadata } from "next";
import {
  fetchAmbulanceAreas,
  fetchAmbulances,
} from "@/app/lib/data/ambulances";
import {
  fetchSuppliesByAmbulanceId,
  fetchSuppliesByPharmacyId,
} from "@/app/lib/data/supplies";
import { QueryParamsType } from "@/app/lib/definitions";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import SupplyForm from "@/app/ui/dashboard/supplies/ambulances/create/supply-form";
import AmbulanceSuppliesTable from "@/app/ui/dashboard/supplies/ambulances/supplies-table";

export const metadata: Metadata = {
  title: "Gestión de Insumos en Ambulancias",
};

type AmbulancesSuppliesSearchParams = QueryParamsType & {
  ambulance: string;
  pharmacy: string;
};

export default async function AmbulancesSuppliesPage({
  searchParams,
}: {
  searchParams: Promise<AmbulancesSuppliesSearchParams>;
}) {
  // (Página) Gestionar insumos en ambulancias - [SSR]

  let {
    ambulance: ambulanceId,
    pharmacy: pharmacyId,
    page,
    display,
    search = "",
  } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchAmbulancesAndSupplies = async () =>
    await Promise.all([
      fetchAmbulances().then((result) => result.data),
      fetchSuppliesByAmbulanceId(ambulanceId, { ...pagination, search }),
      ambulanceId,
      fetchAmbulanceAreas().then((result) => result.data),
      fetchSuppliesByPharmacyId(pharmacyId).then((result) => result.data),
      fetchDelegations().then((result) => result.data),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          {
            label: "Insumos en Ambulancia",
            href: `/dashboard/supplies/pharmacies?ambulance=${ambulanceId}`,
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Ambulancia"
            modelContent={
              <SupplyForm ambulances={[]} areas={[]} suppliesPharmacy={[]} />
            }
          />
        }
      >
        <WrapperTable
          fetchData={fetchAmbulancesAndSupplies}
          WrappedComponent={AmbulanceSuppliesTable}
        />
      </Suspense>
    </section>
  );
}
