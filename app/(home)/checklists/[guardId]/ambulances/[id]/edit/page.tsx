import { Suspense } from "react";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CustomOptions } from "@/app/lib/definitions";
import { getSession } from "@/app/lib/dal";
import { fetchDelegationMembers } from "@/app/lib/data/delegations";
import {
  fetchChecklistQuestions,
  fetchChecklistSteps,
} from "@/app/lib/data/checklist";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import Timeline from "@/app/ui/checklists/timeline";
import ChecklistQuestionsForm from "@/app/ui/checklists/ambulances/edit/checklist-questions-form";
import ChecklistAmbulanceSign from "@/app/ui/checklists/ambulances/edit/notes-signature-form";
import {
  ChecklistNotesSkeleton,
  ChecklistQuestionsSkeleton,
} from "@/app/ui/components/skeletons";

export const metadata: Metadata = {
  title: "Área de Chequeo de Ambulancia",
};

export default async function EditCheckListAmbulancePage({
  params,
  searchParams,
}: {
  params: Promise<{ guardId: string; id: string }>;
  searchParams: Promise<{
    shiftId: string | undefined;
    step: string | undefined;
    notes: string | undefined;
  }>;
}) {
  // (Página) Editar el CheckList de Ambulancia - [SSR]

  const { guardId, id: checklistId } = await params;
  const { shiftId, step, notes } = await searchParams;
  const editSearchParams = new URLSearchParams();
  if (shiftId) editSearchParams.set("shiftId", shiftId);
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
              ? `/checklists/${guardId}/ambulances/${shiftId}/create`
              : "/history/guards",
          },
          {
            label: "Checklist",
            href: `/checklists/${guardId}/ambulances/${checklistId}/edit?${editSearchParams.toString()}`,
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          notes ? <ChecklistNotesSkeleton /> : <ChecklistQuestionsSkeleton />
        }
      >
        <ChecklistAmbulanceEditor step={step} notes={notes} />
      </Suspense>
    </section>
  );
}

async function ChecklistAmbulanceEditor({
  step,
  notes,
}: {
  step?: string;
  notes?: string;
}) {
  const param = Number(step) || undefined;

  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  const authorizedUser = session.user;

  const data = !notes
    ? await fetchChecklistQuestions(param).then((res) => res.data)
    : [];

  if (!notes && (!Number(step) || !data.length)) {
    notFound();
  }

  const [[steps, maxSteps], users] = await Promise.all([
    fetchChecklistSteps(),
    fetchDelegationMembers(authorizedUser.delegationId).then((res) => res.data),
  ]);
  const isLastQuestions = Number(step) >= maxSteps;

  const tmProgress = (Number(step) / maxSteps) * 100;

  const currentStep = steps.find(({ id }) => id === Number(step));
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
    email: email,
    position,
    role,
  }));

  return (
    <section className="md:space-y-0 p-4">
      {isLastQuestions && notes ? (
        <ChecklistAmbulanceSign title={"Notas"} usersOptions={customUsers}>
          <Timeline
            key={"tm-progress-" + tmProgress}
            steps={steps}
            currentStepId={Number(step)}
            progress={tmProgress}
            showStatus
          />
        </ChecklistAmbulanceSign>
      ) : (
        <ChecklistQuestionsForm
          data={data}
          isLastQuestions={isLastQuestions}
          title={title}
        >
          <Timeline
            key={"tm-progress-" + tmProgress}
            steps={steps}
            currentStepId={Number(step)}
            progress={tmProgress}
          />
        </ChecklistQuestionsForm>
      )}
    </section>
  );
}
