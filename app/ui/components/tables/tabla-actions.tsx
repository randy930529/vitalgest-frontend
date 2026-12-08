/**
 * Componente para mostrar acciones en una tabla.
 */
export default function TableActions({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <td className="inline-flex px-4 py-3.5 text-right md:block">{children}</td>
  );
}
