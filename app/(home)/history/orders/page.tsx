import { Suspense } from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/app/lib/dal";
import { fetchOrders } from "@/app/lib/data/orders";
import { getPaginationParams } from "@/app/lib/utils";
import { ROLE_MANAGER } from "@/app/lib/config/constants";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperTable } from "@/app/ui/components/wrappers";
import OrdersTable from "@/app/ui/dashboard/orders/orders-table";
import { TableSkeletonBase } from "@/app/ui/components/skeletons";
import Filters from "@/app/ui/components/tables/table-filters";
import { TABLE_HEADERS } from "@/app/lib/config/constants";
import { QueryParamsType } from "@/app/lib/definitions";

export const metadata: Metadata = {
  title: "Pedidos a Farmacia",
};

const customHeaders = TABLE_HEADERS.orders;

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

  const user = session.user;
  const readonly = !ROLE_MANAGER.isAdmin(user.role);

  return (
    <section className="vital-shell">
      <Breadcrumbs
        breadcrumbs={[
          { label: "", href: "/dashboard" },
          {
            label: "Pedidos",
            href: "/dashboard/orders",
            active: true,
          },
        ]}
      />
      <Suspense
        fallback={
          <TableSkeletonBase
            customHeaders={customHeaders}
            showSelection={false}
          >
            <Filters />
          </TableSkeletonBase>
        }
      >
        <WrapperTable
          fetchData={() => fetchOrders({ ...pagination, search })}
          WrappedComponent={OrdersTable}
          readonly={readonly}
        />
      </Suspense>
    </section>
  );
}
