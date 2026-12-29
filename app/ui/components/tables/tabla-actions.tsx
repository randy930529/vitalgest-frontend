/**
 * Componente para mostrar acciones en una tabla.
 */
export default function TableActions({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <td className="inline-flex w-full px-4 py-3.5 justify-end gap-2">
      {children}
    </td>
  );
}
