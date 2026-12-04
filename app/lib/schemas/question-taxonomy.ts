import { z } from "zod";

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
