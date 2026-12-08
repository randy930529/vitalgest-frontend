"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import {
  CustomOptions,
  DelegationType,
  GuardType,
  ShiftType,
  StepItemType,
  UserType,
} from "@/app/lib/definitions";
import { Button } from "@/app/ui/components/buttons/button";
import { GuardDisplayInfo } from "./guard-info-card";
import StepIndicator from "@/app/ui/dashboard/guards/create/step-indicator";
import GuardCreationStep from "@/app/ui/dashboard/guards/create/steps/guard-creation-step";
import ShiftsAssignmentStep from "@/app/ui/dashboard/guards/create/steps/shifts-assignment-step";
import GuardSummaryStep from "@/app/ui/dashboard/guards/create/steps/guard-summary-step";
import StepContent from "@/app/ui/components/step-content";

type WizardStepType = 1 | 2 | 3;

interface GuardCreationWizardProps {
  guardChiefs: UserType[];
  delegations: DelegationType[];
  ambulances: CustomOptions[];
  drivers: UserType[];
  paramedicals: UserType[];
  defaultDelegationId?: string;
  defaultGuardChiefId?: string;
  onClose?: () => void;
}
export default function GuardCreationWizard({
  guardChiefs,
  delegations,
  ambulances,
  drivers,
  paramedicals,
  defaultDelegationId,
  defaultGuardChiefId,
  onClose,
}: GuardCreationWizardProps) {
  // (Component) Asistente de creación de guardias - [CSR]

  const [currentStep, setCurrentStep] = useState<WizardStepType>(1);
  const [guard, setGuard] = useState<GuardType | null>(null);
  const [guardDisplayInfo, setGuardDisplayInfo] = useState<GuardDisplayInfo>();
  const [isLoading, setIsLoading] = useState(false);
  const [shifts, setShifts] = useState<ShiftType[]>([]);
  const [isStepContentVisible, setIsStepContentVisible] = useState(false);
  const wizardRootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsStepContentVisible(false);
    const timeoutId = setTimeout(() => setIsStepContentVisible(true), 30);

    return () => clearTimeout(timeoutId);
  }, [currentStep]);

  useEffect(() => {
    const animationFrameId = requestAnimationFrame(() => {
      const modalBody = wizardRootRef.current?.closest(".modal-body");

      if (modalBody instanceof HTMLElement) {
        modalBody.scrollTo({ top: 0, behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });

    return () => cancelAnimationFrame(animationFrameId);
  }, [currentStep]);

  const steps: StepItemType[] = [
    {
      id: 1,
      label: "Crear Guardia",
      details: "Información básica",
      status: guard ? "completed" : "pending",
    },
    {
      id: 2,
      label: "Asignar Turnos",
      details: "Ambulancias y personal",
      status:
        guard && shifts.length > 0
          ? "completed"
          : guard
            ? "pending"
            : "pending",
    },
    {
      id: 3,
      label: "Resumen",
      details: "Confirmación final",
      status:
        guard && shifts.length > 0 ? "pending" : guard ? "pending" : "pending",
    },
  ];

  const handleNextStep = () => {
    if (currentStep === 1 && !guard) {
      toast.error("Debes crear la guardia primero");
      return;
    }
    if (currentStep === 2 && shifts.length === 0) {
      toast.error("Debes asignar al menos un turno");
      return;
    }
    if (currentStep < 3) {
      setCurrentStep((prev) => (prev + 1) as WizardStepType);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as WizardStepType);
    }
  };

  const handleGuardCreated = (
    newGuard: GuardType,
    displayInfo?: GuardDisplayInfo,
  ) => {
    setGuard(newGuard);
    setGuardDisplayInfo(displayInfo);
    setCurrentStep(2);
  };

  const handleShiftAdded = (newShift: ShiftType) => {
    setShifts((prev) => {
      const existingIndex = prev.findIndex((shift) => shift.id === newShift.id);

      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = newShift;
        return next;
      }

      return [...prev, newShift];
    });
  };

  const handleShiftRemoved = (shiftId: string, message: string) => {
    setShifts((prev) => prev.filter((s) => s.id !== shiftId));
    toast.success(message);
  };

  const handleWizardComplete = () => {
    toast.success("¡Guardia creada exitosamente!");
    onClose?.();
  };

  return (
    <div
      ref={wizardRootRef}
      className="w-full space-y-6 rounded-[24px] border border-white/80 bg-white/90 p-4 pt-0 backdrop-blur-sm sm:p-6 sm:pt-0"
    >
      <div className="flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-slate-50 via-white to-blue-50/70 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex max-w-max items-center rounded-full border border-primary-100 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.55)] bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
          Paso {currentStep} de {steps.length}
        </span>
      </div>

      {/* Step Indicator */}
      <StepIndicator
        steps={steps}
        currentStepId={currentStep}
        progress={((currentStep - 1) / (steps.length - 1)) * 100}
      />

      {/* Step Content */}
      <StepContent isStepContentVisible={isStepContentVisible}>
        {currentStep === 1 && (
          <GuardCreationStep
            guardChiefs={guardChiefs}
            delegations={delegations}
            onGuardCreated={handleGuardCreated}
            defaultDelegationId={defaultDelegationId}
            defaultGuardChiefId={defaultGuardChiefId}
            existingGuard={guard || undefined}
            existingDisplayInfo={guardDisplayInfo}
          />
        )}

        {currentStep === 2 && guard && (
          <ShiftsAssignmentStep
            guard={guard}
            guardDisplayInfo={guardDisplayInfo}
            ambulances={ambulances}
            drivers={drivers}
            paramedics={paramedicals}
            shifts={shifts}
            onShiftAdded={handleShiftAdded}
            onShiftRemoved={handleShiftRemoved}
            setIsLoading={setIsLoading}
          />
        )}

        {currentStep === 3 && guard && (
          <GuardSummaryStep
            guard={guard}
            guardDisplayInfo={guardDisplayInfo}
            shifts={shifts}
            onComplete={handleWizardComplete}
          />
        )}
      </StepContent>

      {/* Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
        <Button
          onClick={handlePreviousStep}
          disabled={currentStep === 1}
          variant="formSecondary"
          additionalClassName="h-11 rounded-xl px-4 text-sm"
        >
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Anterior
        </Button>

        <Button
          onClick={() => onClose?.()}
          variant="formSecondary"
          additionalClassName="h-11 rounded-xl px-4 text-sm"
        >
          Cancelar
        </Button>

        {currentStep < 3 && (
          <Button
            onClick={handleNextStep}
            disabled={
              (currentStep === 1 && !guard) ||
              (currentStep === 2 && shifts.length === 0) ||
              isLoading
            }
            variant="formPrimary"
            additionalClassName="h-11 rounded-xl px-2 text-sm"
          >
            Siguiente
            <ArrowRightIcon className="ml-1 h-4 w-4 sm:ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
