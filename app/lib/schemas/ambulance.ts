import { z } from "zod";

const FormAmbulanceSchema = z.object({
  id: z.string().uuid(),
  number: z.string({
    invalid_type_error: "Por favor ingrese el número de la ambulancia.",
  }),
  brand: z.string({
    invalid_type_error: "Por favor ingrese la marca de la ambulancia.",
  }),
  model: z.string({
    invalid_type_error: "Por favor ingrese el modelo de la ambulancia.",
  }),
  delegationId: z.string({
    invalid_type_error: "Por favor seleccione una delegación.",
  }),
});

export const CreateAmbulance = FormAmbulanceSchema.omit({ id: true });
export const UpdateAmbulance = FormAmbulanceSchema.omit({ id: true });
