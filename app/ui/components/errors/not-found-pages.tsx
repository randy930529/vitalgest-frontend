import { FaceFrownIcon } from "@heroicons/react/24/outline";
import { Notfound404 } from "@/app/ui/components/errors/page-error";

function NotFoundPage({
  className,
  message,
  goBack,
}: {
  className: string;
  message: string;
  goBack: string;
}) {
  return (
    <main className={className}>
      <FaceFrownIcon className="w-10 text-gray-400" />
      <Notfound404 error={404} message={message} goBack={goBack} />
    </main>
  );
}

export function GuardChecklistNotFound() {
  return (
    <NotFoundPage
      className="flex h-full flex-col items-center justify-center gap-2 p-6"
      message="No se encontró la guardia solicitada."
      goBack="/"
    />
  );
}

export function ChecklistNotFound() {
  return (
    <NotFoundPage
      className="flex h-full flex-col items-center justify-center gap-2 p-6"
      message="No se encontró la lista de chequeo solicitada."
      goBack="/"
    />
  );
}

export function ChecklistReportNotFound() {
  return (
    <NotFoundPage
      className="flex h-full flex-col items-center justify-center gap-2 bg-white mt-7 p-10 dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden"
      message="No se encontró el checklist solicitado."
      goBack="/dashboard/guards"
    />
  );
}
