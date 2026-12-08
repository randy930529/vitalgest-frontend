import { File } from "buffer";
import { z } from "zod";
import {
  FILE_UPLOAD,
} from "@/app/lib/config/constants";

const FormChecklistSchema = z.object({
  id: z.string().uuid(),
  recipientId: z.string().uuid(),
  ambulanceId: z
    .string({
      invalid_type_error: "Por favor seleccione una ambulancia.",
    })
    .uuid({ message: "Identificador de ambulancia inválido." }),
  shiftId: z
    .string({
      invalid_type_error: "Por favor seleccione un turno de guardia.",
    })
    .uuid({ message: "Identificador de turno inválido." }),
  km: z
    .number({
      invalid_type_error: "Por favor ingrese kilometraje actual.",
    })
    .min(1, { message: "El kilometraje no puede ser menor que 1." }),
  notes: z
    .string()
    .trim()
    .max(1000, { message: "Las notas no deben exceder los 1000 caracteres." })
    .optional()
    .nullable(),
  gasFile: z
    .instanceof(File, { message: "Por favor adjunte el vale de combustible." })
    .refine(
      (file: File) => !file || file.size <= FILE_UPLOAD.MAX_FILE_SIZE,
      "El archivo de combustible excede el tamaño máximo de 3 MB.",
    )
    .refine(
      (file: File) => FILE_UPLOAD.typeOfFile(file.type),
      "Formato no válido. Solo se permiten JPG, PNG o PDF.",
    ),
  signOperatorFile: z
    .instanceof(File, { message: "Por favor adjunte la firma del operador." })
    .refine(
      (file: File) => FILE_UPLOAD.typeOfFile(file.type),
      "Formato no válido. Solo se permiten JPG, PNG o PDF.",
    )
    .refine(
      (file: File) => !file || file.size <= FILE_UPLOAD.MAX_FILE_SIZE,
      "La firma del operador excede el tamaño máximo de 5 MB.",
    ),
  signRecipientFile: z
    .instanceof(File, { message: "Por favor adjunte la firma del receptor." })
    .refine((file: File) => FILE_UPLOAD.typeOfFile(file.type), {
      message: "Formato no válido. Solo se permiten JPG, PNG o PDF.",
    })
    .refine(
      (file: File) => !file || file.size <= FILE_UPLOAD.MAX_FILE_SIZE,
      "La firma del receptor excede el tamaño máximo de 5 MB.",
    ),
});

const FormChecklistSignSchema = z.object({
  recipientId: z.string().uuid(),
  delivererId: z.string().uuid(),
  notes: z
    .string()
    .trim()
    .max(1000, { message: "Las notas no deben exceder los 1000 caracteres." })
    .optional()
    .nullable(),
});

export const CreateChecklist = FormChecklistSchema.omit({
  id: true,
  recipientId: true,
  signOperatorFile: true,
  signRecipientFile: true,
});
export const UpdateChecklist = FormChecklistSchema.omit({
  id: true,
  recipientId: true,
  gasFile: true,
});
export const SignChecklist = FormChecklistSignSchema.omit({});

export const CreateChecklistSupplies = FormChecklistSchema.omit({
  id: true,
  recipientId: true,
  signOperatorFile: true,
  signRecipientFile: true,
  ambulanceId: true,
  gasFile: true,
  km: true,
  notes: true,
});

