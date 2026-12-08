import { Suspense } from "react";
import { fetchAmbulanceSupplyById } from "@/app/lib/data/supplies";
import {
  fetchAmbulanceAreas,
  fetchAmbulances,
} from "@/app/lib/data/ambulances";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperForm } from "@/app/ui/components/wrappers";
import { FormSkeleton } from "@/app/ui/components/skeletons";
import SupplyEditForm from "@/app/ui/dashboard/supplies/ambulances/edit/supply-edit-form";

export default async function AmbulanceSupplyEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    ambulance: string;
  }>;
}) {
  const { id } = await params;
  let { ambulance: ambulanceId } = await searchParams;

  if (!ambulanceId) {
    const ambulances = await fetchAmbulances().then((result) => result.data);
    ambulanceId = ambulances[0]?.id || "";
  }

  const fetchSupplyByIdAndAmbulances = async () =>
    await Promise.all([
      fetchAmbulanceSupplyById(id),
      ambulanceId,
      fetchAmbulances().then((result) => result.data),
      fetchAmbulanceAreas().then((result) => result.data),
    ]);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          {
            label: "Insumos en Ambulancia",
            href: `/dashboard/supplies/ambulances`,
          },
          {
            label: "Editar Insumo",
            href: `/dashboard/supplies/ambulances/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={<FormSkeleton goBackUrl={`/dashboard/supplies/pharmacies`} />}
      >
        <WrapperForm
          fetchData={fetchSupplyByIdAndAmbulances}
          WrappedComponent={SupplyEditForm}
        />
      </Suspense>
    </section>
  );
}
