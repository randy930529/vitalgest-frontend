import { Suspense } from "react";
import { Metadata } from "next";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { fetchAmbulances } from "@/app/lib/data/ambulances";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import AmbulanceTable from "@/app/ui/dashboard/ambulances/ambulance-table";
import AmbulanceForm from "@/app/ui/dashboard/ambulances/create/ambulance-form";
import { getPaginationParams } from "@/app/lib/utils";

export const metadata: Metadata = {
  title: "Gestión de Ambulancias",
};

export default async function AmbulancePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; display?: string }>;
}) {
  // (Página) Listado de ambulancias - [SSR]

  const { page, display } = await searchParams;
  const params = getPaginationParams(Number(page), Number(display));

  const fetchAmbulancesAndDelegations = async () =>
    await Promise.all([
      fetchAmbulances(params),
      fetchDelegations().then((result) => result.data),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          { label: "Ambulancias", href: "/dashboard/ambulances", active: true },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Ambulancia"
            modelContent={<AmbulanceForm />}
          />
        }
      >
        <WrapperTable
          fetchData={fetchAmbulancesAndDelegations}
          WrappedComponent={AmbulanceTable}
        />
      </Suspense>
    </section>
  );
}
