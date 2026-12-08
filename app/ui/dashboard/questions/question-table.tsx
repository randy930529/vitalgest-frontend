"use client";

import clsx from "clsx";
import { Tooltip } from "react-tooltip";
import {
  ChecklistQuestionsType,
  QuestionCategoryType,
  QuestionSubcategoryType,
  PaginatedResult,
} from "@/app/lib/definitions";
import { STYLES, CHECKLIST_RESPONSE_TYPES } from "@/app/lib/config/constants";
import { useTableSelection } from "@/app/lib/hooks/useTableSelection";
import { modalComponents } from "@/app/lib/config/modalConfig";
import { deleteQuestion } from "@/app/lib/actions/question";
import ModalTrigger from "@/app/ui/components/buttons/button-modal";
import Filters from "@/app/ui/components/tables/table-filters";
import TablePagination from "@/app/ui/components/pagination";
import TableActions from "@/app/ui/components/tables/tabla-actions";
import TableActionEdit from "@/app/ui/components/buttons/botton-edit";
import TableActionDelete from "@/app/ui/components/buttons/button-delete";
import TableActionDeleteAllSelected from "@/app/ui/components/buttons/button-delete-all";
import { runBulkDeleteWithFeedback } from "@/app/lib/bulk-delete-feedback";
import EmptyTableRow from "@/app/ui/components/tables/empty-table-row";
import TableCheckbox from "@/app/ui/components/tables/table-checkbox";

const ModalComponent = modalComponents.questionForm;
const customHeaders = [
  { id: 0, label: "Pregunta" },
  { id: 1, label: "Categoría" },
  { id: 2, label: "Subcategoría" },
  { id: 3, label: "Tipo de Respuesta" },
];

export default function QuestionTable({
  data,
  isSuperUser,
}: {
  data: [
    PaginatedResult<ChecklistQuestionsType>,
    QuestionCategoryType[],
    QuestionSubcategoryType[],
  ];
  isSuperUser?: boolean;
}) {
  // (Component) Tabla interactiva de preguntas - [CSR]

  const [{ data: questions, totalRecords }, categories, subcategories] = data;
  const {
    selectedIds,
    setSelectedIds,
    allSelected,
    handleCheckboxChange,
    handleSelectAllChange,
  } = useTableSelection(questions);

  return (
    <main className={clsx(STYLES.mainTable)}>
      <Filters>
        {isSuperUser && (
          <>
            {selectedIds.length > 0 && (
              <TableActionDeleteAllSelected
                selectedIds={selectedIds}
                actionDelete={async (ids: string[]) => {
                  return runBulkDeleteWithFeedback({
                    ids,
                    deleteAction: deleteQuestion,
                    setFailedSelection: setSelectedIds,
                    pluralLabel: "pregunta(s)",
                    singularLabel: "la pregunta",
                  });
                }}
              />
            )}
            <ModalTrigger
              title="Crear Pregunta"
              modelContent={
                <ModalComponent
                  categories={categories}
                  subcategories={subcategories}
                />
              }
            />
          </>
        )}
      </Filters>
      <p className="px-4 py-2 text-xs text-slate-500" aria-live="polite">
        {selectedIds.length > 0
          ? `${selectedIds.length} pregunta(s) seleccionada(s)`
          : "Selecciona preguntas para acciones masivas"}
      </p>
      <div className="overflow-x-auto">
        <table className={clsx(STYLES.table)}>
          <caption className="sr-only">
            Tabla de preguntas con selección y acciones de edición o
            eliminación.
          </caption>
          <thead className={clsx(STYLES.headerTable)}>
            <tr>
              <th scope="col" className="px-4 py-3">
                <div className="flex items-center">
                  <input
                    id="checkbox-all"
                    type="checkbox"
                    className="h-4 w-4 rounded-sm border-slate-300 bg-white text-rose-600 focus:ring-2 focus:ring-rose-300"
                    data-tooltip-id="checkbox-all-tooltip"
                    checked={allSelected}
                    aria-label="Seleccionar todas las preguntas"
                    onChange={(event) => {
                      handleSelectAllChange(event.target.checked);
                    }}
                  />
                  <Tooltip
                    id="checkbox-all-tooltip"
                    content="Seleccionar Todos"
                    className="font-normal capitalize"
                  />
                  <label htmlFor="checkbox-all" className="sr-only">
                    checkbox
                  </label>
                </div>
              </th>
              {customHeaders.map((header) => (
                <th key={header.id} scope="col" className="px-4 py-3">
                  {header.label}
                </th>
              ))}
              {isSuperUser && (
                <th scope="col" className="px-4 py-3 text-right">
                  Acciones
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            <EmptyTableRow
              isListEmpty={!questions.length}
              colSpan={customHeaders.length + 2}
            />
            {questions?.map((question) => (
              <tr key={question.id} className={clsx(STYLES.rowTable)}>
                <td className="w-4 p-4">
                  <TableCheckbox
                    id={`checkbox-table-${question.id}`}
                    checked={selectedIds.includes(question.id)}
                    ariaLabel={`Seleccionar pregunta ${question.question}`}
                    onChange={(checked) =>
                      handleCheckboxChange(question.id, checked)
                    }
                  />
                </td>
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900"
                >
                  {question.question}
                </th>
                <td className="px-4 py-3.5">{question.name_category}</td>
                <td className="px-4 py-3.5">{question.name_subcategory}</td>
                <td className="px-4 py-3.5">
                  {CHECKLIST_RESPONSE_TYPES[question.type_response]}
                </td>
                {isSuperUser && (
                  <TableActions>
                    <TableActionEdit
                      editLink={`/dashboard/questions/${question.id}/edit`}
                    />
                    <TableActionDelete
                      id={question.id}
                      title="Eliminar Pregunta"
                      question={`¿Está seguro que desea eliminar la pregunta: ${question.question}?`}
                      actionDelete={deleteQuestion}
                    />
                  </TableActions>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TablePagination totalItems={totalRecords} />
    </main>
  );
}
