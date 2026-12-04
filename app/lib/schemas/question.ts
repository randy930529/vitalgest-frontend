import { z } from "zod";
import {
  CHECKLIST_RESPONSE_TYPE,
  CHECKLIST_RESPONSE_TYPES,
} from "@/app/lib/config/constants";

const typeResponseValues = Object.keys(CHECKLIST_RESPONSE_TYPES) as [
  string,
  ...CHECKLIST_RESPONSE_TYPE[],
];

const FormQuestionSchema = z.object({
  id: z.string().uuid(),
  question: z
    .string({ invalid_type_error: "Por favor ingrese la pregunta." })
    .trim()
    .min(1)
    .max(255),
  categoryId: z.string().uuid({
    message: "Por favor seleccione una categoría válida.",
  }),
  subcategoryId: z
    .union([z.string().uuid(), z.literal("")])
    .nullable()
    .transform((value) => (value === "" ? null : value))
    .optional(),
  typeResponse: z.enum(typeResponseValues, {
    invalid_type_error:
      "Por favor seleccione un tipo de respuesta para la pregunta.",
  }),
  order: z.number().int().min(1).optional(),
});

export const CreateQuestion = FormQuestionSchema.omit({
  id: true,
  order: true,
});
export const UpdateQuestion = FormQuestionSchema.omit({ id: true }).partial();
