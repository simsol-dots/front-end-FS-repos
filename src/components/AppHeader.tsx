"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Package } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function AppHeader() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOut() {
    setIsSigningOut(true);
    const result = await authClient.signOut();
    if (!result.error) {
      router.replace("/");
      router.refresh();
    }
    setIsSigningOut(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="NextSpace home">
            <span className="grid size-9 place-items-center rounded-xl bg-[#173c2d] text-sm font-semibold text-white shadow-sm">N</span>
            <span className="hidden text-sm font-semibold tracking-[0.15em] text-[#173c2d] sm:inline">NEXTSPACE</span>
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/products" className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium text-foreground">
              <Package className="size-4" /> Products
            </Link>
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-2">
          {session?.user ? (
            <>
              <div className="hidden min-w-0 text-right sm:block">
                <p className="max-w-44 truncate text-sm font-medium">{session.user.name}</p>
                <p className="max-w-44 truncate text-xs text-muted-foreground">{session.user.email}</p>
              </div>
              <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#dcebe2] text-sm font-semibold text-[#245540]">
                {session.user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={session.user.image} alt="" className="size-full object-cover" />
                ) : session.user.name?.charAt(0).toUpperCase() ?? "U"}
              </div>
              <Button variant="ghost" size="icon" aria-label="Sign out" disabled={isSigningOut} onClick={signOut}>
                <LogOut />
              </Button>
            </>
          ) : isPending ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-muted" />
          ) : (
            <Link href="/" className="rounded-lg bg-[#173c2d] px-3 py-2 text-sm font-medium text-white hover:bg-[#245540]">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  );
}
