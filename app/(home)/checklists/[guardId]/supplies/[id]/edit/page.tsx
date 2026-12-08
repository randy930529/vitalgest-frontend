import { Suspense } from "react";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CustomOptions } from "@/app/lib/definitions";
import { getSession } from "@/app/lib/dal";
import {
  fetchAmbulanceAreasSteps,
  fetchChecklistSuppliesQuestions,
} from "@/app/lib/data/checklist";
import { fetchDelegationMembers } from "@/app/lib/data/delegations";
import Timeline from "@/app/ui/checklists/timeline";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import ChecklistSupplySign from "@/app/ui/checklists/supplies/edit/notes-signature-form";
import ChecklistQuestionsForm from "@/app/ui/checklists/supplies/edit/checklist-questions-form";
import {
  ChecklistNotesSkeleton,
  ChecklistQuestionsSkeleton,
} from "@/app/ui/components/skeletons";

export const metadata: Metadata = {
  title: "Área de Chequeo de Insumos",
};

export default async function EditCheckListInsumosPage({
  params,
  searchParams,
}: {
  params: Promise<{ guardId: string; id: string }>;
  searchParams: Promise<{
    shiftId: string | undefined;
    ambulance: string | undefined;
    step: string | undefined;
    notes: string | undefined;
  }>;
}) {
  // (Página) Editar el CheckList de Insumos - [SSR]

  const { guardId, id: checklistId } = await params;
  const { shiftId, ambulance, step, notes } = await searchParams;
  const editSearchParams = new URLSearchParams();
  if (shiftId) editSearchParams.set("shiftId", shiftId);
  if (ambulance) editSearchParams.set("ambulance", ambulance);
  if (step) editSearchParams.set("step", step);
  if (notes) editSearchParams.set("notes", notes);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/" },
          {
            label: "Chequeo de Ambulancia",
            href: shiftId
              ? `/checklists/${guardId}/supplies/${shiftId}/create`
              : "/history/guards",
          },
          {
            label: "Checklist",
            href: `/checklists/${guardId}/supplies/${checklistId}/edit?${editSearchParams.toString()}`,
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          notes ? <ChecklistNotesSkeleton /> : <ChecklistQuestionsSkeleton />
        }
      >
        <ChecklistSuppliesEditor
          ambulance={ambulance}
          step={step}
          notes={notes}
        />
      </Suspense>
    </section>
  );
}

async function ChecklistSuppliesEditor({
  ambulance,
  step,
  notes,
}: {
  ambulance?: string;
  step?: string;
  notes?: string;
}) {
  const areaId = Number(step) || 0;

  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  const authorizedUser = session.user;

  const data = !notes
    ? await fetchChecklistSuppliesQuestions(ambulance || "", areaId)
    : [];

  if (!notes && !areaId) {
    notFound();
  }

  const [[steps, maxSteps], users] = await Promise.all([
    fetchAmbulanceAreasSteps(),
    fetchDelegationMembers(authorizedUser.delegationId).then((res) => res.data),
  ]);
  const isLastQuestions = areaId >= maxSteps;

  const tmProgress = (areaId / maxSteps) * 100;

  const currentStep = steps.find(({ id }) => id === areaId);
  if (currentStep) {
    currentStep.status = "pending";
  }
  const title = currentStep?.label;
  const customUsers = users.map<
    CustomOptions & {
      position?: string;
      email?: string;
      role?: string;
    }
  >(({ id, name, lastname, position, email, role }) => ({
    id,
    label: `${name} ${lastname}`,
    value: id,
    position,
    email,
    role,
  }));

  return (
    <section className="md:space-y-0 p-4">
      {isLastQuestions && notes ? (
        <ChecklistSupplySign title={"Notas"} usersOptions={customUsers}>
          <Timeline
            key={"tm-progress-" + tmProgress}
            steps={steps}
            currentStepId={areaId}
            progress={tmProgress}
            showStatus
          />
        </ChecklistSupplySign>
      ) : (
        <ChecklistQuestionsForm
          data={data}
          isLastQuestions={isLastQuestions}
          title={title}
        >
          <Timeline
            key={"tm-progress-" + tmProgress}
            steps={steps}
            currentStepId={areaId}
            progress={tmProgress}
          />
        </ChecklistQuestionsForm>
      )}
    </section>
  );
}
