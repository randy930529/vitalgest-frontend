import { Suspense } from "react";
import { Metadata } from "next";
import { QueryParamsType } from "@/app/lib/definitions";
import { fetchDelegations } from "@/app/lib/data/delegations";
import { fetchUsers } from "@/app/lib/data/users";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { TableSkeleton } from "@/app/ui/components/skeletons";
import UserTable from "@/app/ui/dashboard/users/user-table";
import { WrapperTable } from "@/app/ui/components/wrappers";
import UserForm from "@/app/ui/dashboard/users/create/user-form";
import { TABLE_HEADERS } from "@/app/lib/config/constants";

export const metadata: Metadata = {
  title: "Gestión de Usuarios",
};

const customHeaders = TABLE_HEADERS.users;

export default async function UserPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  // (Página) Listado de usuarios - [SSR]

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const fetchDataUsersAndDelegations = async () =>
    await Promise.all([
      fetchUsers({ ...pagination, search }),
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
          <TableSkeleton
            title="Crear Usuario"
            customHeaders={customHeaders}
            modelContent={<UserForm />}
          />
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
