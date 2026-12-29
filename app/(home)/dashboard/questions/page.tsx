import { Suspense } from "react";
import { Metadata } from "next";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import { WrapperTable } from "@/app/ui/components/wrappers";
import QuestionForm from "@/app/ui/dashboard/questions/create/question-form";
import {
  fetchQuestionCategories,
  fetchQuestionSubcategories,
  fetchQuestions,
} from "@/app/lib/data/checklist";
import QuestionTable from "@/app/ui/dashboard/questions/question-table";
import { getPaginationParams } from "@/app/lib/utils";
import { QueryParamsType } from "@/app/lib/definitions";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Gestión de Preguntas",
};

type QuestionSearchParams = QueryParamsType & {
  categoryId?: string;
  subcategoryId?: string;
};

const customHeaders = TABLE_HEADERS.questions;

export default async function QuestionPage({
  searchParams,
}: {
  searchParams: Promise<QuestionSearchParams>;
}) {
  // (Página) Listado de preguntas - [SSR]

  const {
    page,
    display,
    categoryId,
    subcategoryId,
    search = "",
  } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));
  const fetchQuestionsAndCategories = async () =>
    await Promise.all([
      fetchQuestions({
        ...pagination,
        ...(categoryId ? { categoryId } : {}),
        ...(subcategoryId ? { subcategoryId } : {}),
        search,
      }),
      fetchQuestionCategories(),
      fetchQuestionSubcategories(),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          { label: "Preguntas", href: "/dashboard/questions", active: true },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton
            title="Crear Pregunta"
            customHeaders={customHeaders}
            modelContent={<QuestionForm categories={[]} subcategories={[]} />}
          />
        }
      >
        <WrapperTable
          fetchData={fetchQuestionsAndCategories}
          WrappedComponent={QuestionTable}
        />
      </Suspense>
    </section>
  );
}
