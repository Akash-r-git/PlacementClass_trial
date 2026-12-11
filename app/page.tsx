import Link from "next/link";
import { ArrowRight, Users, ShieldCheck, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";

export default function HomePage() {
  return (
    <main className="min-h-screen px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Brand />
        <Link href="/login" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">Log in</Link>
      </div>

      <section className="mx-auto grid max-w-6xl items-center gap-14 pb-20 pt-20 md:grid-cols-[1.08fr_0.92fr] md:pt-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3.5 py-2 text-xs font-semibold text-indigo-700 shadow-sm">
            <Sparkles size={14} /> One place for everyone joining in
          </div>
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
            Your class, <span className="text-indigo-600">connected.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Enroll in a few simple steps and see who else has joined. A shared space for our student community.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700">
              Enroll now <ArrowRight size={17} />
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              I already enrolled
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" /> Secure sign-in</span>
            <span className="inline-flex items-center gap-2"><Users size={16} className="text-indigo-600" /> Shared student directory</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-200/60 to-sky-100/50 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Student community</p>
                <p className="mt-1 text-xs text-slate-500">A glimpse of your dashboard</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Preview</span>
            </div>
            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-sm text-slate-500">Enrolled students</p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-slate-950">Your people.</p>
              </div>
              <div className="flex -space-x-2">
                {["AR", "SK", "MP", "JD"].map((initials, index) => (
                  <div key={initials} className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold ${["bg-indigo-100 text-indigo-700", "bg-sky-100 text-sky-700", "bg-amber-100 text-amber-700", "bg-emerald-100 text-emerald-700"][index]}`}>{initials}</div>
                ))}
              </div>
            </div>
            <div className="mt-7 space-y-3">
              {[
                ["AR", "Alex Rivera", "alex@example.com", "bg-indigo-100 text-indigo-700"],
                ["SK", "Sam Kumar", "sam@example.com", "bg-sky-100 text-sky-700"],
                ["MP", "Maya Patel", "maya@example.com", "bg-amber-100 text-amber-700"],
              ].map(([initials, fullName, email, color]) => (
                <div key={email} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${color}`}>{initials}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{fullName}</p>
                    <p className="truncate text-xs text-slate-500">{email}</p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-xs text-slate-400">Illustrative preview · Real students appear after enrollment</p>
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-6xl border-t border-slate-200/80 py-6 text-center text-xs text-slate-400">
        Student Enrollment Portal
      </footer>
    </main>
  );
}
