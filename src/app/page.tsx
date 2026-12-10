import { ShieldCheck } from "lucide-react";
import { AuthCard } from "@/components/AuthCard";

export default function Home() {
  const configuredProviders = {
    google: Boolean(
      process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
    ),
    github: Boolean(
      process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET,
    ),
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-neutral-50 px-5 py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(23,60,45,0.10),transparent_65%)]" />

      <section className="relative w-full max-w-sm">
        <div className="mb-7 flex flex-col items-center">
          <div className="grid size-11 place-items-center rounded-2xl bg-[#173c2d] text-base font-semibold text-white shadow-lg shadow-emerald-950/15">
            N
          </div>
          <p className="mt-3 text-sm font-semibold tracking-[0.18em] text-[#173c2d]">
            NEXTSPACE
          </p>
        </div>

        <AuthCard configuredProviders={configuredProviders} />

        <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-neutral-500">
          <ShieldCheck className="size-3.5" />
          Secure authentication powered by Better Auth
        </p>
      </section>
    </main>
  );
}
