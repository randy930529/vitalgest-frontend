import { Suspense } from "react";
import { Metadata } from "next";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { fetchUsers } from "@/app/lib/data/users";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import UserTable from "@/app/ui/dashboard/users/user-table";
import { WrapperTable } from "@/app/ui/components/wrappers";
import UserForm from "@/app/ui/dashboard/users/create/user-form";

export const metadata: Metadata = {
  title: "Gestión de Usuarios",
};

export default async function UserPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; display?: string }>;
}) {
  // (Página) Listado de usuarios - [SSR]

  const { page, display } = await searchParams;
  const params = getPaginationParams(Number(page), Number(display));

  const fetchDataUsersAndDelegations = async () =>
    await Promise.all([
      fetchUsers(params),
      fetchDelegations().then((result) => result.data),
    ]);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          { label: "Usuarios", href: "/dashboard/users", active: true },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeleton title="Crear Usuario" modelContent={<UserForm />} />
        }
      >
        <WrapperTable
          fetchData={fetchDataUsersAndDelegations}
          WrappedComponent={UserTable}
        />
      </Suspense>
    </section>
  );
}
