"use client";

import { useState } from "react";
import clsx from "clsx";
import toast from "react-hot-toast";
import { TrashIcon } from "@heroicons/react/24/outline";
import { STYLES } from "@/app/lib/config/constants";
import { StateType } from "@/app/lib/definitions";
import { FormButtons } from "@/app/ui/components/buttons/button";
import ModalTrigger from "@/app/ui/components/buttons/button-modal";

type TableActionDeleteProps = {
  id: string;
  title: string;
  question?: string;
  details?: string;
  icon?: React.ElementType;
  actionDelete: (
    id: string,
    prevState: StateType<{ success?: string[] }>,
  ) => Promise<StateType<{ success?: string[] }> | void>;
};

export default function TableActionDelete({
  id,
  title,
  question,
  details,
  actionDelete,
  icon: Icon,
}: TableActionDeleteProps) {
  return (
    <ModalTrigger
      title={title}
      type="delete"
      question={question}
      details={details}
      modelContent={<DeleteForm actionDelete={actionDelete} id={id} />}
      buttonToggle={<ButtonToggleDelete icon={Icon} title={title} />}
    />
  );
}

function DeleteForm({
  id,
  actionDelete,
  onClose,
}: {
  id: string;
  actionDelete: (
    id: string,
    prevState: StateType<{ success?: string[] }>,
  ) => Promise<StateType<{ success?: string[] }> | void>;
  onClose?: () => void;
}) {
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsPending(true);
    try {
      const state = await actionDelete(id, { errors: {}, message: null });
      if (state?.message) {
        toast.success(state.message);
        onClose?.();
      } else {
        state?.errors?.success?.forEach((error) => toast.error(error));
      }
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormButtons
        onCancel={onClose}
        submitText="Aceptar"
        submitIcon={<TrashIcon className="h-4 w-4" />}
        isLoading={isPending}
      />
    </form>
  );
}

function ButtonToggleDelete({
  title,
  onClose,
  icon: Icon,
}: {
  title?: string;
  onClose?: () => void;
  icon?: React.ElementType;
}) {
  return (
    <button
      type="submit"
      className={clsx(
        STYLES.buttonTableAction,
        "border border-rose-300 bg-rose-50 text-rose-700 transition hover:bg-rose-100",
      )}
      onClick={onClose}
      aria-label={title || "Eliminar registro"}
      title={title || "Eliminar"}
    >
      <span className="sr-only">Eliminar</span>
      {Icon ? <Icon className="w-4" /> : <TrashIcon className="w-4" />}
    </button>
  );
}
