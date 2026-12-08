import { Suspense } from "react";
import { Metadata } from "next";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { ChecklistCreateSkeleton } from "@/app/ui/components/skeletons";
import { WrapperForm } from "@/app/ui/components/wrappers";
import ChecklistSuppliesForm from "@/app/ui/checklists/supplies/create/checklist-supplies-form";
import { fetchShiftById } from "@/app/lib/data/shifts";

export const metadata: Metadata = {
  title: "Chequeo de Insumos",
};

export default async function CheckListSuppliesPage({
  params,
}: {
  params: Promise<{ guardId: string; id: string }>;
}) {
  // (Página) CheckList de Insumos - [SSR]

  const { id: shiftId, guardId } = await params;

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/" },
          {
            label: "Chequeo de Insumos",
            href: `/checklists/${guardId}/supplies/${shiftId}/create`,
            active: true,
          },
        ]}
      />
      <Suspense fallback={<ChecklistCreateSkeleton />}>
        <WrapperForm
          fetchData={async () => await fetchShiftById(shiftId)}
          WrappedComponent={ChecklistSuppliesForm}
        />
      </Suspense>
    </section>
  );
}
