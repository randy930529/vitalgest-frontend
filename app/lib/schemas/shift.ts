import { z } from "zod";

const FormShiftSchema = z.object({
  id: z.string().uuid(),
  name: z.string({
    invalid_type_error: "Por favor ingrese el nombre del turno.",
  }),
  ambulanceId: z.string({
    invalid_type_error: "Por favor seleccione una ambulancia.",
  }),
  guardId: z.string({
    invalid_type_error: "Por favor seleccione una guardia.",
  }),
  paramedicalId: z.string({
    invalid_type_error: "Por favor seleccione un paramédico.",
  }),
  driverId: z.string({
    invalid_type_error: "Por favor seleccione un chofer.",
  }),
});

export const CreateShift = FormShiftSchema.omit({ id: true, name: true });
export const UpdateShift = FormShiftSchema.omit({ id: true });
