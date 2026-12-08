import { Suspense } from "react";
import { Metadata } from "next";
import { fetchOrders } from "@/app/lib/data/orders";
import { getPaginationParams } from "@/app/lib/utils";
import Breadcrumbs from "@/app/ui/components/breadcrumbs";
import { WrapperTable } from "@/app/ui/components/wrappers";
import OrdersTable from "@/app/ui/dashboard/orders/orders-table";
import { TableSkeletonBase } from "@/app/ui/components/skeletons";
import Filters from "@/app/ui/components/tables/table-filters";
import { QueryParamsType } from "@/app/lib/definitions";

export const metadata: Metadata = {
  title: "Pedidos a Farmacia",
};

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<QueryParamsType>;
}) {
  const { page, display, search = "" } = await searchParams;
  const pagination = getPaginationParams(Number(page), Number(display));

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
          <TableSkeletonBase>
            <Filters />
          </TableSkeletonBase>
        }
      >
        <WrapperTable
          fetchData={() => fetchOrders({ ...pagination, search })}
          WrappedComponent={OrdersTable}
        />
      </Suspense>
    </section>
  );
}
