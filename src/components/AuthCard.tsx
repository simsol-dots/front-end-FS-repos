"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, LogOut } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";

type Provider = "google" | "github";
type PendingAction = Provider | "email" | "sign-out" | null;

type AuthCardProps = {
  configuredProviders: Record<Provider, boolean>;
};

const GoogleIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.91h5.38a4.6 4.6 0 0 1-2 3.02v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.4Z" />
    <path fill="#34A853" d="M12 22c2.7 0 4.98-.9 6.63-2.42l-3.24-2.54c-.9.6-2.05.96-3.39.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z" />
    <path fill="#FBBC05" d="M6.39 13.87A6 6 0 0 1 6.07 12c0-.65.11-1.29.32-1.87V7.51H3.04A10 10 0 0 0 2 12c0 1.61.39 3.14 1.04 4.49l3.35-2.62Z" />
    <path fill="#EA4335" d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.88A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.96 5.51l3.35 2.62C7.18 7.76 9.39 6 12 6Z" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 7.01c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);

export function AuthCard({ configuredProviders }: AuthCardProps) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPendingAction("email");

    const result =
      mode === "sign-up"
        ? await authClient.signUp.email({
            name: name.trim(),
            email: email.trim(),
            password,
            callbackURL: "/products",
          })
        : await authClient.signIn.email({
            email: email.trim(),
            password,
            callbackURL: "/products",
          });

    if (result.error) {
      setError(result.error.message ?? "Unable to continue. Please try again.");
      setPendingAction(null);
      return;
    }

    router.push("/products");
    router.refresh();
  }

  async function signIn(provider: Provider) {
    setError("");

    if (!configuredProviders[provider]) {
      setError(
        `${provider === "google" ? "Google" : "GitHub"} sign-in needs OAuth credentials in .env.local.`,
      );
      return;
    }

    setPendingAction(provider);
    const result = await authClient.signIn.social({ provider, callbackURL: "/products" });
    if (result.error) {
      setError(result.error.message ?? "Unable to start sign in. Please try again.");
      setPendingAction(null);
    }
  }

  async function signOut() {
    setError("");
    setPendingAction("sign-out");
    const result = await authClient.signOut();
    if (result.error) setError(result.error.message ?? "Unable to sign out. Please try again.");
    setPendingAction(null);
  }

  if (isPending) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-xl shadow-neutral-950/5" aria-label="Loading your session">
        <Skeleton className="mx-auto h-7 w-40" />
        <Skeleton className="mx-auto mt-3 h-4 w-56" />
        <Skeleton className="mt-7 h-10 w-full" />
        <Skeleton className="mt-3 h-10 w-full" />
      </div>
    );
  }

  if (session?.user) {
    const initial = session.user.name?.charAt(0).toUpperCase() ?? "U";
    return (
      <div className="rounded-2xl border bg-white p-6 text-center shadow-xl shadow-neutral-950/5">
        <div className="mx-auto grid size-14 place-items-center overflow-hidden rounded-full bg-[#e3eee7] text-lg font-semibold text-[#245540]">
          {session.user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={session.user.image} alt="" className="size-full object-cover" />
          ) : initial}
        </div>
        <p className="mt-4 text-xs font-medium text-[#327256]">Signed in</p>
        <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-[#15251d]">Welcome, {session.user.name?.split(" ")[0] ?? "there"}</h1>
        <p className="mt-1 truncate text-sm text-neutral-500">{session.user.email}</p>
        <Link href="/products" className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#173c2d] px-4 text-sm font-medium text-white transition-colors hover:bg-[#245540] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-800/20">
          Open product catalog <ArrowRight className="size-4" />
        </Link>
        <Button className="mt-3 w-full" variant="ghost" disabled={pendingAction !== null} onClick={signOut}>
          <LogOut />{pendingAction === "sign-out" ? "Signing out…" : "Sign out"}
        </Button>
        {error ? <p className="mt-4 text-sm text-destructive" role="alert">{error}</p> : null}
      </div>
    );
  }

  const noProviderIsConfigured = !configuredProviders.google && !configuredProviders.github;
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-xl shadow-neutral-950/5">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {mode === "sign-in" ? "Welcome back" : "Create an account"}
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          {mode === "sign-in"
            ? "Enter your details to continue"
            : "Start managing your product catalog"}
        </p>
      </div>

      <form className="mt-6 space-y-4" onSubmit={submitCredentials}>
        {mode === "sign-up" ? (
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-sm font-medium text-neutral-800">
              Name
            </label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
        ) : null}
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-neutral-800">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium text-neutral-800">
            Password
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            placeholder="At least 8 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            required
          />
        </div>
        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}
        <Button
          className="h-10 w-full bg-[#173c2d] text-white hover:bg-[#245540]"
          type="submit"
          disabled={pendingAction !== null}
        >
          {pendingAction === "email" ? (
            <LoaderCircle className="animate-spin" />
          ) : null}
          {pendingAction === "email"
            ? "Please wait…"
            : mode === "sign-in"
              ? "Sign in"
              : "Create account"}
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-neutral-500">
        {mode === "sign-in" ? "New to NextSpace?" : "Already have an account?"}{" "}
        <button
          type="button"
          className="font-medium text-[#245540] hover:underline"
          onClick={() => {
            setMode(mode === "sign-in" ? "sign-up" : "sign-in");
            setError("");
          }}
        >
          {mode === "sign-in" ? "Create account" : "Sign in"}
        </button>
      </p>

      <div className="my-5 flex items-center gap-3 text-xs text-neutral-400 before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200">
        OR CONTINUE WITH
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          variant="outline"
          disabled={pendingAction !== null}
          onClick={() => signIn("google")}
        >
          <GoogleIcon /> Google
        </Button>
        <Button
          variant="outline"
          disabled={pendingAction !== null}
          onClick={() => signIn("github")}
        >
          <GitHubIcon /> GitHub
        </Button>
      </div>
      {noProviderIsConfigured ? (
        <p className="mt-5 text-center text-xs leading-5 text-neutral-400">
          Social sign-in creates an account automatically after OAuth setup.
        </p>
      ) : null}
    </div>
  );
}
