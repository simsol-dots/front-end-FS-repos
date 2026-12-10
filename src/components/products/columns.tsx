"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types/productType";
import type { ProductTableFeatures } from "./data-table-features";

const columnHelper = createColumnHelper<ProductTableFeatures, Product>();

function SortableHeader({
  label,
  toggle,
}: {
  label: string;
  toggle: () => void;
}) {
  return (
    <Button variant="ghost" className="-ml-2" onClick={toggle}>
      {label}
      <ArrowUpDown data-icon="inline-end" />
    </Button>
  );
}

export const productColumns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "Product",
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex min-w-64 items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
          {row.original.image ? (
            // Product hosts are dynamic, so the image cannot use a fixed Next.js allowlist.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={row.original.image}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          ) : (
            <ImageIcon className="size-5 text-muted-foreground" />
          )}
        </div>
        <div className="min-w-0">
          <p className="max-w-80 truncate font-medium text-foreground">
            {row.original.title}
          </p>
          <p className="max-w-80 truncate text-xs text-muted-foreground">
            {row.original.description}
          </p>
        </div>
      </div>
    ),
  }),
  columnHelper.accessor("category", {
    header: ({ column }) => (
      <SortableHeader
        label="Category"
        toggle={() => column.toggleSorting(column.getIsSorted() === "asc")}
      />
    ),
    cell: ({ getValue }) => (
      <Badge variant="secondary" className="capitalize">
        {getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("price", {
    header: ({ column }) => (
      <div className="flex justify-end">
        <SortableHeader
          label="Price"
          toggle={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      </div>
    ),
    cell: ({ getValue }) => (
      <div className="text-right font-semibold tabular-nums">
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(getValue())}
      </div>
    ),
  }),
]);
