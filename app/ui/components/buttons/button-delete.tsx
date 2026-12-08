"use client";

import { useActionState, useEffect } from "react";
import { TrashIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import clsx from "clsx";
import { StateType } from "@/app/lib/definitions";
import { Button } from "@/app/ui/components/buttons/button";
import ModalTrigger from "@/app/ui/components/buttons/button-modal";
import { STYLES } from "@/app/lib/config/constants";

type TableActionDeleteProps = {
  id: string;
  title: string;
  question?: string;
  details?: string;
  icon?: React.ElementType;
  actionDelete: (id: string, prevState: StateType<{}>) => Promise<void | any>;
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
  actionDelete: (id: string, prevState: StateType<{}>) => Promise<void | any>;
  onClose?: () => void;
}) {
  const initialState = { errors: {}, message: null };
  const deleteUserWithId = actionDelete.bind(null, id);
  const [state, formAction] = useActionState(deleteUserWithId, initialState);

  useEffect(() => {
    if (state.message) {
      toast.success(state.message);
      onClose && onClose();
    }
  }, [state.message]);

  useEffect(() => {
    state.errors?.success &&
      state.errors?.success.map((error: string) => toast.error(error));
  }, [state.errors?.success]);

  function handleSubmit() {
    formAction();
  }

  return (
    <form action={handleSubmit}>
      <div className="w-full flex justify-end gap-4">
        <Button
          type="reset"
          onMouseDown={onClose}
          className="text-white inline-flex items-center bg-red-500 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          id={`user-${id}-delete`}
          className="text-white inline-flex items-center bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Aceptar
        </Button>
      </div>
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
