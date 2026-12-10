import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Suspense } from "react";
import { ProductsView } from "@/components/products/ProductsView";
import { StoreProvider } from "@/lib/redux/StoreProvider";
import { requireUser } from "@/lib/require-user";

export const metadata: Metadata = {
  title: "Products | NextSpace",
  description: "Browse and manage products from the iShop catalog.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto h-96 max-w-6xl animate-pulse rounded-xl border bg-card" />
        </main>
      }
    >
      <AuthenticatedProducts />
    </Suspense>
  );
}

async function AuthenticatedProducts() {
  const user = await requireUser();

  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f8f8f6] px-5">
        <section className="w-full max-w-md rounded-3xl border bg-white p-8 text-center shadow-xl shadow-neutral-950/5">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#dcebe2] text-[#245540]">
            <LockKeyhole className="size-5" />
          </div>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">
            Your session has expired
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Sign in again to continue to the product catalog.
          </p>
          <Link
            href="/"
            className="mt-6 flex h-10 items-center justify-center rounded-lg bg-[#173c2d] px-4 text-sm font-medium text-white hover:bg-[#245540]"
          >
            Return to sign in
          </Link>
        </section>
      </main>
    );
  }

  return (
    <StoreProvider>
      <ProductsView />
    </StoreProvider>
  );
}
