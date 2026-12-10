"use client";

import { AlertCircle, PackageSearch, RefreshCw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProductsQuery } from "@/lib/redux/productsApi";
import { productColumns } from "./columns";
import { ProductDataTable } from "./ProductDataTable";

function TableLoadingState() {
  return (
    <div className="space-y-3" aria-label="Loading products">
      <Skeleton className="h-9 w-full max-w-sm" />
      <div className="overflow-hidden rounded-xl border bg-card">
        <Skeleton className="h-11 w-full rounded-none" />
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-t px-4 py-3"
          >
            <Skeleton className="size-12 shrink-0 rounded-lg" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductsView() {
  const { data = [], isLoading, isFetching, isError, refetch } =
    useGetProductsQuery();

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <AppHeader />
      <main className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-[#173c2d] text-white shadow-sm">
              <PackageSearch className="size-5" />
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Product catalog
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Browse, search, and sort every product from the iShop inventory.
            </p>
          </div>
          {data.length > 0 && (
            <Button
              variant="outline"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw className={isFetching ? "animate-spin" : ""} />
              {isFetching ? "Refreshing" : "Refresh"}
            </Button>
          )}
        </header>

        {isLoading ? (
          <TableLoadingState />
        ) : isError ? (
          <section className="rounded-xl border border-destructive/20 bg-card px-6 py-12 text-center shadow-sm">
            <AlertCircle className="mx-auto size-8 text-destructive" />
            <h2 className="mt-4 text-lg font-semibold">Products are unavailable</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              The product service could not be reached. Check your connection or try again.
            </p>
            <Button className="mt-5" onClick={() => refetch()}>
              <RefreshCw />
              Try again
            </Button>
          </section>
        ) : (
          <ProductDataTable columns={productColumns} data={data} />
        )}
      </div>
      </main>
    </div>
  );
}
