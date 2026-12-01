"use client";

import { cloneElement, useActionState } from "react";
import type { FormFieldType, StateType } from "@/app/lib/definitions";
import { useFormNotifications } from "@/app/lib/hooks/useFormNotifications";
import {
  FormInput,
  FormSelect,
  FormDatepicker,
} from "@/app/ui/dashboard/form-fields";
import { FormButtons } from "@/app/ui/button";
import { PasswordInput } from "@/app/ui/components/password-input";

export interface GenericFormProps<
  T extends StateType<Record<string, string[]>>,
> {
  /** Array de campos a renderizar */
  fields: FormFieldType[];

  /** Acción del servidor para manejar el submit */
  onSubmit: (prevState: T, formData: FormData) => Promise<T>;

  /** Estado inicial */
  initialState: T;

  /** Callback cuando se completa exitosamente */
  onSuccess?: () => void;

  /** Callback para cerrar modal/diálogo */
  onCancel?: () => void;

  /** Mostrar botones de acción */
  showButtons?: boolean;

  /** Texto personalizado de botones */
  submitText?: string;
  cancelText?: string;
  submitIcon?: React.ReactNode;
  cancelIcon?: React.ReactNode;

  /** Campos condicionales basados en estado */
  conditionalFields?: Record<string, (state: T) => boolean>;

  /** Callback personalizado para validación cliente */
  onValidate?: (data: Record<string, any>) => Record<string, string>;
}

/**
 * Componente de formulario genérico reutilizable
 */
export function GenericForm<T extends StateType<Record<string, string[]>>>({
  fields,
  onSubmit,
  initialState,
  onSuccess,
  onCancel,
  showButtons = true,
  submitText = "Guardar",
  cancelText = "Cancelar",
  submitIcon,
  cancelIcon,
  conditionalFields = {},
  onValidate,
}: GenericFormProps<T>) {
  const [state, formAction, isLoading] = useActionState<T, FormData>(
    onSubmit,
    initialState as Awaited<T>,
  );

  const getFormValue = (name: string) => {
    const value = state.formData?.get(name);
    return typeof value === "string" ? value : undefined;
  };

  const formKey = state.formData
    ? Array.from(state.formData.entries())
        .map(
          ([name, value]) =>
            `${name}:${typeof value === "string" ? value : value.name}`,
        )
        .join("|")
    : "initial";

  // Usar hook de notificaciones
  useFormNotifications({
    state,
    onClose: onCancel,
    onSuccess: () => {
      onSuccess?.();
    },
  });

  const renderField = (field: FormFieldType, fieldError?: string[]) => {
    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return (
          <FormInput
            key={field.name}
            name={field.name}
            errors={fieldError}
            customFormInput={{
              [field.name]: {
                type: field.type,
                title: field.title || field.name,
                required: field.required,
                placeholder: field.placeholder,
              },
            }}
            initialValue={getFormValue(field.name) ?? field.defaultValue}
          />
        );

      case "password":
        return (
          <PasswordInput
            key={field.name}
            id={field.name}
            name={field.name}
            label={field.title}
            minLength={6}
            errors={fieldError}
            placeholder={field.placeholder}
            required={field.required}
            requiredShow={field.required}
            defaultValue={getFormValue(field.name) ?? field.defaultValue}
            classNameLabel="block mt-4 mb-2 text-sm font-medium text-gray-900 dark:text-white"
            classNameInput="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full py-[9px] pl-10 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          />
        );

      case "select":
        return (
          <FormSelect
            key={field.name}
            name={field.name}
            title={field.title}
            options={field.options}
            defaultValue={getFormValue(field.name) ?? field.defaultValue}
            errors={fieldError}
            required={field.required}
          />
        );

      case "date":
        const dateStart = new Date().toISOString().split("T")[0];
        return (
          <FormDatepicker
            key={field.name}
            name={field.name}
            title={field.title}
            initialDate={
              getFormValue(field.name) || field.defaultValue || dateStart
            }
            errors={fieldError}
            required={field.required}
          />
        );

      case "custom":
        const CustomComponent = cloneElement(field.component, { state });
        return (
          <div className="contents" key={field.name}>
            {CustomComponent}
          </div>
        );

      default:
        return null;
    }
  };

  const visibleFields = fields.filter((field) =>
    conditionalFields[field.name] ? conditionalFields[field.name](state) : true,
  );

  return (
    <form key={formKey} action={formAction}>
      <div className="grid gap-4 mb-4 sm:grid-cols-2">
        {visibleFields.map((field) =>
          renderField(field, (state.errors as any)?.[field.name as any]),
        )}
      </div>

      {showButtons && (
        <FormButtons
          onCancel={onCancel}
          submitText={submitText}
          cancelText={cancelText}
          submitIcon={submitIcon}
          cancelIcon={cancelIcon}
          isLoading={isLoading}
        />
      )}
    </form>
  );
}
