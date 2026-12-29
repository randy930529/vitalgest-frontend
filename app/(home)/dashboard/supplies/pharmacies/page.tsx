import { Suspense } from "react";
import { Metadata } from "next";
import { QueryParamsType } from "@/app/lib/definitions";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { fetchSuppliesByPharmacyId } from "@/app/lib/data/supplies";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import PharmacySuppliesTable from "@/app/ui/dashboard/supplies/pharmacies/supplies-table";
import SupplyForm from "@/app/ui/dashboard/supplies/pharmacies/create/supply-form";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Gestión de Insumos en Farmacia",
};

const customHeaders = TABLE_HEADERS.pharmacySupplies;

type PharmacySuppliesSearchParams = QueryParamsType & {
  pharmacy: string;
};

export default async function PharmacySuppliesPage({
  searchParams,
}: {
  searchParams: Promise<PharmacySuppliesSearchParams>;
}) {
  // (Página) Gestionar insumos en farmacia - [SSR]

  let { pharmacy: pharmacyId, page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchsuppliesByPharmacyId = async () =>
    Promise.all([
      fetchSuppliesByPharmacyId(pharmacyId, { ...pagination, search }),
      fetchDelegations().then((result) => result.data),
      pharmacyId,
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          {
            label: "Insumos en Farmacia",
            href: `/dashboard/supplies/pharmacies?pharmacy=${pharmacyId}`,
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Ambulancia"
            customHeaders={customHeaders}
            rowCount={1}
            modelContent={
              <SupplyForm pharmacyId={pharmacyId} delegations={[]} />
            }
          />
        }
      >
        <WrapperTable
          fetchData={fetchsuppliesByPharmacyId}
          WrappedComponent={PharmacySuppliesTable}
        />
      </Suspense>
    </section>
  );
}
