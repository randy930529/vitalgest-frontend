import { z } from "zod";

const FormDelegationSchema = z.object({
  name: z.string({
    invalid_type_error: "Por favor ingrese el nombre de la delegación.",
  }),
  state: z.string({
    invalid_type_error: "Por favor seleccione un estado.",
  }),
  municipality: z.string({
    invalid_type_error: "Por favor seleccione un municipio.",
  }),
  identifier: z
    .string({
      invalid_type_error: "Por favor ingrese el identificador de la delegación.",
    })
    .optional(),
});

export const CreateDelegation = FormDelegationSchema.omit({ name: true });
export const UpdateDelegation = FormDelegationSchema.omit({});
