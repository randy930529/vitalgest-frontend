import { z } from "zod";

const FormSupplySchema = z.object({
  id: z.string().uuid(),
  pharmacyId: z
    .string({
      invalid_type_error: "Por favor seleccione una farmacia.",
    })
    .uuid(),
  ambulanceId: z
    .string({
      invalid_type_error: "Por favor seleccione una ambulancia.",
    })
    .uuid(),
  supplyId: z
    .string({
      invalid_type_error: "Por favor seleccione un insumo.",
    })
    .uuid(),
  areaId: z.number({
    invalid_type_error: "Por favor seleccione un insumo.",
  }),
  category: z.string({
    invalid_type_error: "Por favor seleccione una categoria.",
  }),
  specification: z.string({
    invalid_type_error: "Por favor seleccione la especificación.",
  }),
  avaibleQuantity: z
    .number({
      invalid_type_error: "Por favor ingrese un cantidad.",
    })
    .min(0, { message: "La cantidad no puede ser negativa." }),
  minQuantity: z
    .number({
      invalid_type_error: "Por favor ingrese un cantidad mínima.",
    })
    .min(1, { message: "La cantidad mínima no puede ser menor que 1." }),
  expirationDate: z.date({
    invalid_type_error: "Formato de fecha inválido.",
    message: "Por favor seleccione un fecha de vencimiento.",
  }),
  measurementUnit: z.string({
    invalid_type_error: "Por favor seleccione la unidad de medida.",
  }),
  notes: z
    .string()
    .trim()
    .max(1000, { message: "Las notas no deben exceder los 1000 caracteres." })
    .optional()
    .nullable(),
});

export const CreateSupplyPharmacy = FormSupplySchema.omit({
  id: true,
  supplyId: true,
  ambulanceId: true,
  areaId: true,
  minQuantity: true,
  pharmacyId: true,
});
export const UpdateSupplyPharmacy = FormSupplySchema.omit({
  id: true,
  supplyId: true,
  ambulanceId: true,
  areaId: true,
  minQuantity: true,
});

export const CreateSupplyAmbulance = FormSupplySchema.omit({
  id: true,
  category: true,
  expirationDate: true,
  measurementUnit: true,
  notes: true,
  specification: true,
});
export const UpdateSupplyAmbulance = FormSupplySchema.omit({
  id: true,
  category: true,
  expirationDate: true,
  measurementUnit: true,
  notes: true,
  specification: true,
  supplyId: true,
  pharmacyId: true,
});
