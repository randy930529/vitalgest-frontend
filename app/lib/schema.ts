import { File } from "buffer";
import { z } from "zod";
import {
  CHECKLIST_RESPONSE_TYPE,
  CHECKLIST_RESPONSE_TYPES,
  FILE_UPLOAD,
} from "@/app/lib/config/constants";

export const FormUserSchema = z.object({
  id: z.string().uuid(),
  name: z
    .string({
      required_error: "Por favor ingrese el nombre del usuario.",
    })
    .min(2, { message: "El nombre debe tener al menos 2 caracteres." })
    .max(100, { message: "El nombre no debe exceder los 100 caracteres." })
    .regex(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]+$/, {
      message:
        "El nombre solo puede contener letras, espacios, guiones o apóstrofes",
    })
    .trim(),
  lastname: z
    .string({
      required_error: "Por favor ingrese los apellidos del usuario.",
    })
    .min(2, { message: "El apellido debe tener al menos 2 caracteres." })
    .max(250, { message: "El apellido no debe exceder los 250 caracteres." })
    .regex(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]+$/, {
      message:
        "El apellido solo puede contener letras, espacios, guiones o apóstrofes",
    })
    .trim(),
  email: z
    .string()
    .email({ message: "Por favor ingrese un correo electrónico válido." })
    .trim(),
  password: z
    .string({
      required_error: "La contraseña es obligatoria.",
    })
    .min(8, { message: "Debe tener al menos 8 caracteres." })
    .regex(/[a-zA-Z]/, {
      message: "Debe contener al menos una mayúscula y una minúscula.",
    })
    .regex(/[0-9]/, { message: "Debe contener al menos un número." })
    .regex(/[@$!%#?&]/, {
      message: "Debe contener al menos un carácter especial.",
    })
    .trim(),
  role: z.enum(
    ["admin", "paramedical", "vehicle_operator", "head_guard", "general_admin"],
    {
      invalid_type_error: "Por favor seleccione un rol de usuario.",
    },
  ),
  status: z.boolean({
    invalid_type_error: "Por favor seleccione el estado del usuario.",
  }),
  position: z.string({
    invalid_type_error: "Por favor ingrese el cargo del usuario.",
  }),
  delegationId: z.string({
    invalid_type_error: "Por favor seleccione una delegación.",
  }),
});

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
      invalid_type_error:
        "Por favor ingrese el identificador de la delegación.",
    })
    .optional(),
});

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

const FormQuestionCategorySchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1).max(150),
  order: z.number().int().min(1).optional(),
});

const FormQuestionSubcategorySchema = z.object({
  id: z.string().uuid(),
  categoryId: z.string().uuid(),
  name: z.string().trim().min(1).max(150),
  order: z.number().int().min(1).optional(),
});

export const CreateUser = FormUserSchema.omit({ id: true, status: true });
export const UpdateUser = FormUserSchema.omit({ id: true, password: true });

export const CreateDelegation = FormDelegationSchema.omit({ name: true });
export const UpdateDelegation = FormDelegationSchema.omit({});

export const CreateGuard = FormGuardSchema.omit({ id: true, state: true });
export const UpdateGuard = FormGuardSchema.omit({ id: true });

export const CreateAmbulance = FormAmbulanceSchema.omit({ id: true });
export const UpdateAmbulance = FormAmbulanceSchema.omit({ id: true });

export const CreateShift = FormShiftSchema.omit({ id: true, name: true });
export const UpdateShift = FormShiftSchema.omit({ id: true });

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

export const CreateQuestion = FormQuestionSchema.omit({
  id: true,
  order: true,
});
export const UpdateQuestion = FormQuestionSchema.omit({ id: true }).partial();
export const CreateQuestionCategory = FormQuestionCategorySchema.omit({
  id: true,
  order: true,
});
export const UpdateQuestionCategory = FormQuestionCategorySchema.omit({
  id: true,
}).partial();
export const CreateQuestionSubcategory = FormQuestionSubcategorySchema.omit({
  id: true,
  order: true,
});
export const UpdateQuestionSubcategory = FormQuestionSubcategorySchema.omit({
  id: true,
}).partial();
