import { Suspense } from "react";
import { Metadata } from "next";
import { fetchDelegations } from "@/app/lib/data/delegations";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperForm } from "@/app/ui/components/wrappers";
import { FormSkeleton } from "@/app/ui/components/skeletons";
import AmbulanceEditForm from "@/app/ui/dashboard/ambulances/edit/ambulance-edit-form";
import { fetchAmbulanceById } from "@/app/lib/data/ambulances";

export const metadata: Metadata = {
  title: "Editar Ambulancia",
};

export default async function EditAmbulancePage(props: {
  params: Promise<{ id: string }>;
}) {
  // (Página) Editar Ambulancia - [SSR]
  const params = await props.params;
  const id = params.id;

  const fetchAmbulanceByIdAndDelegations = async () =>
    await Promise.all([
      fetchAmbulanceById(id),
      fetchDelegations().then((result) => result.data),
    ]);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          { label: "Ambulancias", href: "/dashboard/ambulances" },
          {
            label: "Editar Ambulancia",
            href: `/dashboard/ambulances/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Suspense fallback={<FormSkeleton goBackUrl="/dashboard/ambulances" />}>
        <WrapperForm
          fetchData={fetchAmbulanceByIdAndDelegations}
          WrappedComponent={AmbulanceEditForm}
        />
      </Suspense>
    </section>
  );
}
