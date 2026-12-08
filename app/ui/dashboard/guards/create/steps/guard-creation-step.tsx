"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { SaveIcon } from "@/app/ui/components/icons";
import {
  CustomOptions,
  DelegationType,
  GuardType,
  UserType,
} from "@/app/lib/definitions";
import { createGuard } from "@/app/lib/actions/guard";
import { GuardState } from "@/app/lib/config/stateConfigs";
import { Button } from "@/app/ui/components/buttons/button";
import GuardInfoCard, {
  GuardDisplayInfo,
} from "@/app/ui/dashboard/guards/create/guard-info-card";
import {
  FormDatepicker,
  FormSelect,
} from "@/app/ui/components/forms/form-fields";
import { useFormNotifications } from "@/app/lib/hooks/useFormNotifications";

interface GuardCreationStepProps {
  guardChiefs: UserType[];
  delegations: DelegationType[];
  onGuardCreated: (guard: GuardType, displayInfo?: GuardDisplayInfo) => void;
  existingGuard?: GuardType;
  existingDisplayInfo?: GuardDisplayInfo;
  defaultDelegationId?: string;
  defaultGuardChiefId?: string;
}

export default function GuardCreationStep({
  guardChiefs,
  delegations,
  onGuardCreated,
  existingGuard,
  existingDisplayInfo,
  defaultDelegationId,
  defaultGuardChiefId,
}: GuardCreationStepProps) {
  // (Component) Paso 1: Crear guardia - [CSR]

  const initialState: GuardState = { errors: {}, message: null };
  const dateStart = new Date().toISOString().split("T")[0];
  const [state, formAction, isLoading] = useActionState(
    createGuard,
    initialState,
  );
  const [isMounted, setIsMounted] = useState(false);
  const [guardDisplayInfo, setGuardDisplayInfo] = useState<GuardDisplayInfo>();
  const guardToDisplay = state.guard || existingGuard;
  const displayInfoToShow = guardDisplayInfo || existingDisplayInfo;

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsMounted(true), 20);
    return () => clearTimeout(timeoutId);
  }, []);

  useFormNotifications({
    state,
    onClose: () => {},
    onSuccess: () => {
      if (state.guard) {
        onGuardCreated(state.guard, guardDisplayInfo);
      }
    },
  });

  const captureDisplayInfo = (event: React.FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const delegationSelect = form.elements.namedItem(
      "delegation",
    ) as HTMLSelectElement | null;
    const guardChiefSelect = form.elements.namedItem(
      "guardChief",
    ) as HTMLSelectElement | null;
    const dateInput = form.elements.namedItem(
      "date",
    ) as HTMLInputElement | null;

    const delegationName =
      delegationSelect?.selectedOptions?.[0]?.text?.trim() || "-";
    const guardChiefName =
      guardChiefSelect?.selectedOptions?.[0]?.text?.trim() || "Sin asignar";

    setGuardDisplayInfo({
      delegationName,
      guardChiefName,
      date: dateInput?.value || dateStart,
      state: "Nueva",
    });
  };

  return (
    <div className="space-y-6">
      <form
        action={formAction}
        onSubmitCapture={captureDisplayInfo}
        className={`space-y-4 transition-all delay-75 duration-300 ${
          isMounted ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {!guardToDisplay && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              Datos Generales
            </h4>

            <DelegationGuardChiefSelector
              delegations={delegations}
              guardChiefs={guardChiefs}
              defaultDelegationId={defaultDelegationId}
              defaultGuardChiefId={defaultGuardChiefId}
              state={state}
            />

            <div className="relative max-w-sm mt-4 mb-2">
              <FormDatepicker
                name="date"
                title="Fecha"
                initialDate={dateStart}
                dateStart={dateStart}
                errors={state.errors?.date}
                required
              />
            </div>
          </div>
        )}

        {/* Guard Status Display */}
        {guardToDisplay && (
          <GuardInfoCard
            guard={guardToDisplay}
            display={displayInfoToShow}
            title="Informacion de la Guardia"
          />
        )}

        {!guardToDisplay && (
          <div className="flex justify-center">
            <Button
              type="submit"
              variant="formPrimary"
              isLoading={isLoading}
              additionalClassName="h-11 rounded-xl px-6 text-sm"
            >
              <SaveIcon className="mr-2 h-4 w-4" />
              Crear Guardia
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

interface DelegationGuardChiefSelectorProps {
  delegations: DelegationType[];
  defaultDelegationId?: string;
  defaultGuardChiefId?: string;
  guardChiefs: UserType[];
  state: GuardState;
}

export function DelegationGuardChiefSelector({
  delegations,
  guardChiefs,
  state,
  defaultDelegationId,
  defaultGuardChiefId,
}: DelegationGuardChiefSelectorProps) {
  const [delegationId, setDelegation] = useState(
    defaultDelegationId || state.guard?.delegation?.id || "",
  );
  const [guardChiefId, setGuardChief] = useState(
    defaultGuardChiefId || state.guard?.guardChief?.id || "",
  );

  const selectedGuardChiefs = () =>
    guardChiefs.reduce((acc: CustomOptions[], { id, delegation, name }) => {
      if (delegation.id === delegationId) {
        acc.push({
          id,
          value: id,
          label: name,
        });
      }
      return acc;
    }, [] as CustomOptions[]);

  const guardChiefsDelegations = useMemo(
    () => [
      {
        id: 0,
        value: "",
        label: "Seleccione Jefe de Guardia",
      },
      ...selectedGuardChiefs(),
    ],
    [delegationId, guardChiefs],
  );

  function handleOption(_name: string, value: string) {
    setDelegation(value);
    setGuardChief("");
  }

  return (
    <>
      <FormSelect
        key={`delegation-select-${delegationId}`}
        name="delegation"
        title="Delegación"
        options={[
          { id: 0, label: "Seleccione la Delegación", value: "" },
          ...delegations.map((delegation) => ({
            id: delegation.id,
            label: delegation.name,
            value: delegation.id,
          })),
        ]}
        handleOption={handleOption}
        defaultValue={delegationId}
        errors={state.errors?.delegationId}
        disabled={!!defaultDelegationId}
        required
      />
      {defaultDelegationId && (
        <input type="hidden" name="delegation" value={delegationId} />
      )}

      <FormSelect
        key={`guardChief-select-${guardChiefId}`}
        name="guardChief"
        title="Jefe de Guardia"
        defaultValue={guardChiefId}
        options={guardChiefsDelegations}
        handleOption={(_name, value) => setGuardChief(value)}
        errors={state.errors?.guardChief}
        disabled={!delegationId || !!defaultGuardChiefId}
        required
      />
      {defaultGuardChiefId && (
        <input type="hidden" name="guardChief" value={guardChiefId} />
      )}
    </>
  );
}
