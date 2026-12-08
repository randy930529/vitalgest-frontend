import { Suspense } from "react";
import { Metadata } from "next";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperForm } from "@/app/ui/components/wrappers";
import { ChecklistCreateSkeleton } from "@/app/ui/components/skeletons";
import ChecklistAmbulanceForm from "@/app/ui/checklists/ambulances/create/checklist-ambulance-form";
import { fetchShiftById } from "@/app/lib/data/shifts";

export const metadata: Metadata = {
  title: "Chequeo de Ambulancia",
};

export default async function CheckListAmbulancePage(props: {
  params: Promise<{ guardId: string; id: string }>;
}) {
  // (Página) CheckList de Ambulancia - [SSR]

  const { guardId, id: shiftId } = await props.params;

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/" },
          {
            label: "Chequeo de Ambulancia",
            href: `/checklists/${guardId}/ambulances/${shiftId}/create`,
            active: true,
          },
        ]}
      />
      <Suspense fallback={<ChecklistCreateSkeleton />}>
        <WrapperForm
          fetchData={async () => await fetchShiftById(shiftId)}
          WrappedComponent={ChecklistAmbulanceForm}
        />
      </Suspense>
    </section>
  );
}
