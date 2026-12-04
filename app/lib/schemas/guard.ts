import { z } from "zod";

const FormGuardSchema = z.object({
  id: z.string().uuid(),
  guardChief: z.string({
    invalid_type_error: "Por favor seleccione el jefe de guardia.",
  }),
  date: z.date({
    invalid_type_error: "Formato de fecha inválido.",
    message: "Por favor seleccione un fecha.",
  }),
  delegationId: z.string({
    invalid_type_error: "Por favor seleccione una delegación.",
  }),
  state: z
    .enum(["En curso", "Nueva", "Cerrada"], {
      invalid_type_error: "Por favor seleccione un estado.",
    })
    .optional(),
});

export const CreateGuard = FormGuardSchema.omit({ id: true, state: true });
export const UpdateGuard = FormGuardSchema.omit({ id: true });
