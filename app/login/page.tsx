import Link from "next/link";
import { Brand } from "@/components/brand";
import { AuthForm } from "@/components/auth-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen flex-col px-5 py-6 sm:px-8">
      <div className="mx-auto w-full max-w-6xl"><Brand /></div>
      <div className="flex flex-1 items-center justify-center py-12">
        <section className="w-full max-w-md rounded-3xl border border-white bg-white p-7 shadow-soft sm:p-9">
          <Link href="/" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">← Back to home</Link>
          <h1 className="mt-7 text-3xl font-bold tracking-tight text-slate-950">Welcome back</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Log in to see the students who have enrolled.</p>
          <div className="mt-8"><AuthForm mode="login" initialMessage={params.message} /></div>
        </section>
      </div>
    </main>
  );
}
