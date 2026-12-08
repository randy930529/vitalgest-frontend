"use client";

import { useEffect, useMemo, useState } from "react";
import {
  QuestionCategoryType,
  QuestionSubcategoryType,
} from "@/app/lib/definitions";
import { createQuestion } from "@/app/lib/actions/question";
import { QuestionState } from "@/app/lib/config/stateConfigs";
import { getFormConfigFields } from "@/app/lib/config/formConfigs";
import { FormSelect } from "@/app/ui/components/forms/form-fields";
import { GenericForm } from "@/app/ui/components/forms/generic-form";
import StepContent from "@/app/ui/components/step-content";
import { CategoryForm } from "@/app/ui/dashboard/questions/taxonomy/category-form";
import { SubcategoryForm } from "@/app/ui/dashboard/questions/taxonomy/subcategory-form";

export default function QuestionForm({
  categories = [],
  subcategories = [],
  onClose,
}: {
  categories?: QuestionCategoryType[];
  subcategories?: QuestionSubcategoryType[];
  onClose?: () => void;
}) {
  // (Component) Formulario de Pregunta de Checklist - [CSR]

  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showSubcategoryForm, setShowSubcategoryForm] = useState(false);
  const [isStepContentVisible, setIsStepContentVisible] = useState(false);
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    setIsStepContentVisible(false);
    const timeoutId = setTimeout(() => setIsStepContentVisible(true), 200);

    return () => clearTimeout(timeoutId);
  }, [showCategoryForm, showSubcategoryForm]);

  const fields = getFormConfigFields("question", [
    {
      type: "custom",
      name: "taxonomy",
      component: (
        <CustomFiles
          categories={categories}
          subcategories={subcategories}
          setShowCategoryForm={setShowCategoryForm}
          setShowSubcategoryForm={setShowSubcategoryForm}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
        />
      ),
    },
  ]);

  return (
    <>
      {showCategoryForm && (
        <StepContent isStepContentVisible={isStepContentVisible}>
          <h3 className="text-lg font-semibold text-gray-600 dark:text-white">
            Crear Categoría
          </h3>
          <CategoryForm onClose={() => setShowCategoryForm(false)} />
        </StepContent>
      )}
      {showSubcategoryForm && (
        <StepContent isStepContentVisible={isStepContentVisible}>
          <h3 className="text-lg font-semibold text-gray-600 dark:text-white">
            Crear Subcategoría
          </h3>
          <SubcategoryForm
            categories={categories}
            categoryId={categoryId}
            onClose={() => setShowSubcategoryForm(false)}
          />
        </StepContent>
      )}

      <GenericForm
        key="form-question"
        fields={fields}
        onSubmit={createQuestion}
        initialState={{ errors: {}, message: null }}
        onCancel={onClose}
      />
    </>
  );
}

function CustomFiles({
  categories = [],
  subcategories = [],
  categoryId,
  state,
  setCategoryId,
  setShowCategoryForm,
  setShowSubcategoryForm,
}: {
  categories?: QuestionCategoryType[];
  subcategories?: QuestionSubcategoryType[];
  categoryId?: string;
  state?: QuestionState;
  setCategoryId: (id: string) => void;
  setShowCategoryForm?: (show: boolean) => void;
  setShowSubcategoryForm?: (show: boolean) => void;
}) {
  const subcategoryOptions = useMemo(
    () => [
      { id: "", value: "", label: "Sin subcategoría" },
      ...subcategories
        .filter((subcategory) => subcategory.category_id === categoryId)
        .map((subcategory) => ({
          id: subcategory.id,
          value: subcategory.id,
          label: subcategory.name,
        })),
    ],
    [categoryId, subcategories],
  );

  return (
    <div key="custom-files" className="contents">
      <FormSelect
        name="categoryId"
        title="Categoría"
        required
        options={[
          { id: "", value: "", label: "Seleccione una categoría" },
          ...categories.map((category) => ({
            id: category.id,
            value: category.id,
            label: category.name,
          })),
        ]}
        errors={state?.errors?.categoryId}
        handleOption={(_, value) => setCategoryId(value)}
        handlePin={() => {
          setShowSubcategoryForm?.(false);
          setShowCategoryForm?.(true);
        }}
        titlePin="Crear Categoría"
      />
      <FormSelect
        name="subcategoryId"
        title="Subcategoría"
        options={subcategoryOptions}
        errors={state?.errors?.subcategoryId}
        handlePin={() => {
          setShowCategoryForm?.(false);
          setShowSubcategoryForm?.(true);
        }}
        titlePin="Crear Subcategoría"
      />
    </div>
  );
}
