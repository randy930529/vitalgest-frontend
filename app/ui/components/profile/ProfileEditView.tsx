import type { ReactNode } from "react";
import { UserIcon } from "@heroicons/react/24/outline";
import { ProfileFormData } from "@/app/lib/definitions";
import { ROLE_MANAGER } from "@/app/lib/config/constants";
import { UserState } from "@/app/lib/config/stateConfigs";
import { FormButtons } from "@/app/ui/components/buttons/button";
import { InlineErrors } from "@/app/ui/components/errors/custom-errors";
import { ImageUploader } from "@/app/ui/components/profile/ImageUploader";

interface ProfileEditViewProps {
  value: ProfileFormData;
  onFieldChange: <K extends keyof ProfileFormData>(
    field: K,
    nextValue: ProfileFormData[K],
  ) => void;
  onSubmit?: () => void;
  onCancel?: () => void;
  changePasswordButton?: ReactNode;
  isSubmitting?: boolean;
  state: UserState;
}

type FieldProps = {
  label: string;
  name: "name" | "lastname" | "email";
  value: string;
  placeholder: string;
  icon: ReactNode;
  onChange: (name: "name" | "lastname" | "email", value: string) => void;
};

function TextField({
  label,
  name,
  value,
  placeholder,
  icon,
  onChange,
}: FieldProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <span className="relative flex items-center">
        <span className="pointer-events-none absolute left-4 text-slate-400">
          {icon}
        </span>
        <input
          name={name}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          placeholder={placeholder}
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100"
        />
      </span>
    </label>
  );
}

export function ProfileEditView({
  value,
  state,
  onFieldChange,
  onSubmit,
  onCancel,
  changePasswordButton,
  isSubmitting,
}: ProfileEditViewProps) {
  const userPosition =
    value.position?.trim() || ROLE_MANAGER.getLabel(value.role);

  function handleTextFieldChange(
    name: "name" | "lastname" | "email",
    nextValue: string,
  ) {
    onFieldChange(name, nextValue as ProfileFormData[typeof name]);
  }

  return (
    <section className="min-h-screen px-3 pb-8 sm:px-5 md:gap-8 md:pb-12">
      <div className="grid gap-6 xl:grid-cols-[380px,minmax(0,1fr)]">
        <div className="space-y-6 rounded-[32px] border border-white/80 bg-white/90 p-5 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-[24px] border border-blue-100 bg-blue-50/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                Delegación
              </p>
              <p className="mt-3 text-sm font-medium text-slate-700 [overflow-wrap:anywhere]">
                {value.delegation || "Sin delegación definida"}
              </p>
            </div>
            <div className="rounded-[24px] border border-sky-100 bg-sky-50/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                Cargo
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
                {userPosition || "Cargo pendiente"}
              </p>
            </div>
            <div className="rounded-[24px] border border-emerald-100 bg-emerald-50/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Correo
              </p>
              <p className="mt-3 break-all text-sm font-medium text-slate-700">
                {value.email || "Sin correo definido"}
              </p>
            </div>
            <div className="space-y-6 rounded-[28px] border border-slate-100 bg-slate-50/60 p-5 mt-3">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-slate-900">
                  Cambiar contraseña
                </h2>
                <p className="text-sm text-slate-500">
                  Aqui puedes actualizar tu contraseña de acceso.
                </p>
              </div>

              <div className="grid gap-4">{changePasswordButton}</div>
              <p className="text-sm text-slate-500">
                {`Recuerda que debe tener mínimo 8 caracteres,
                    incluyendo al menos un(a): mayúscula, minúscula,
                    número y caracter especial.`}
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit?.();
          }}
          className="space-y-6 rounded-[32px] border border-white/80 bg-white/90 p-5 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-6 lg:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6 rounded-[28px] border border-slate-100 bg-slate-50/60 p-5">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-slate-900">
                  Informacion general
                </h2>
                <p className="text-sm text-slate-500">
                  Aqui puedes actualizar tu nombre y apellidos.
                </p>
              </div>

              <div className="grid gap-4">
                <TextField
                  label="Nombre"
                  name="name"
                  value={value.name}
                  placeholder="Ej. Juan"
                  icon={<UserIcon className="h-5 w-5" />}
                  onChange={handleTextFieldChange}
                />
                {state.errors?.name && (
                  <InlineErrors
                    key="name-error"
                    errorId="name-error"
                    errors={state.errors.name}
                  />
                )}
                <TextField
                  label="Apellidos"
                  name="lastname"
                  value={value.lastname}
                  placeholder="Ej. Perez Lopez"
                  icon={<UserIcon className="h-5 w-5" />}
                  onChange={handleTextFieldChange}
                />
                {state.errors?.lastname && (
                  <InlineErrors
                    key="lastname-error"
                    errorId="lastname-error"
                    errors={state.errors.lastname}
                  />
                )}
              </div>
            </div>
            <div className="rounded-[28px] border border-slate-100 bg-slate-50/60 p-5">
              <ImageUploader
                label="Firma digital"
                hint="Imagen que se imprimira en formatos y validaciones internas"
                value={value.signature}
                aspect="wide"
                emptyTitle="Sube tu firma aquí"
                emptyDescription="Usa fondo transparente o blanco para obtener mejor resultado al incrustarla en documentos."
                buttonLabel="Seleccionar firma"
                onChange={(file) =>
                  onFieldChange(
                    "signature",
                    file as ProfileFormData["signature"],
                  )
                }
                meta={
                  <p className="text-xs text-slate-400">
                    Formato recomendado: PNG horizontal
                  </p>
                }
              />
            </div>
          </div>
          <FormButtons
            onCancel={onCancel}
            submitText={"Guardar cambios"}
            isLoading={isSubmitting}
          />
        </form>
      </div>
    </section>
  );
}
