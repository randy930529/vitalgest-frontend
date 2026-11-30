import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChevronRightIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

const frequentlyAskedQuestions = [
  {
    question: "¿Qué es una guardia?",
    answer:
      "Es el registro de un turno de trabajo, con su equipo, fecha y actividades operativas.",
  },
  {
    question: "¿Cómo completo un checklist?",
    answer:
      "Abre la guardia en curso, selecciona el checklist de ambulancia o de insumos, responde sus preguntas y guarda la información solicitada.",
  },
  {
    question: "¿Puedo editar una guardia?",
    answer:
      "La edición depende de tu rol y permisos. Si tienes acceso, puedes gestionar la guardia desde el historial.",
  },
  {
    question: "¿Qué insumos se registran?",
    answer:
      "Se registran los insumos incluidos en el checklist correspondiente; completa las cantidades y el estado que solicita cada pregunta.",
  },
];

export default function HomeHelpCard({ gridArea }: { gridArea?: string }) {
  return (
    <section
      aria-labelledby="home-help-title"
      className={`${gridArea} rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] sm:p-5 sm:min-h-full`}
    >
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <BookOpenIcon aria-hidden="true" className="h-8 w-8" />
        </span>
        <div className="min-w-0">
          <h2
            id="home-help-title"
            className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
          >
            ¿Cómo funciona una guardia?
          </h2>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            Una guardia te permite registrar tu turno, completar checklist de
            ambulancia e insumos, y llevar un control de la operación.
          </p>
          <Link
            href="/docs/manual-usuario.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg border border-blue-400 px-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Ver guía rápida
            <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-3">
          <QuestionMarkCircleIcon
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-slate-700"
          />
          <h3 className="text-sm font-semibold text-slate-900">
            Preguntas frecuentes
          </h3>
        </div>

        <div className="divide-y divide-slate-200">
          {frequentlyAskedQuestions.map(({ question, answer }) => (
            <details key={question} className="group px-4">
              <summary className="flex min-h-[38px] cursor-pointer list-none items-center gap-3 py-2 text-sm text-slate-600 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <ChevronRightIcon
                  aria-hidden="true"
                  className="ml-auto h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-90"
                />
              </summary>
              <p className="pb-3 pr-7 text-sm leading-5 text-slate-500">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
