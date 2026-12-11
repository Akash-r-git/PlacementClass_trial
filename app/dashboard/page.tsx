import { redirect } from "next/navigation";
import { Users, LogOut, GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/dashboard/sign-out";

type Profile = {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
};

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "ST";
}

const avatarColors = [
  "bg-indigo-100 text-indigo-700",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) redirect("/login");

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, created_at")
    .order("created_at", { ascending: false });

  const profiles = (data ?? []) as Profile[];
  const currentName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Student";

  return (
    <main className="min-h-screen px-5 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><GraduationCap size={22} /></div>
            <div><p className="text-sm font-bold text-slate-900">Campus Connect</p><p className="text-xs text-slate-500">Student enrollment portal</p></div>
          </div>
          <form action={signOut}>
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50">
              <LogOut size={16} /> Log out
            </button>
          </form>
        </header>

        <section className="mt-12">
          <p className="text-sm font-semibold text-indigo-600">Your student community</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Welcome, {currentName}.</h1>
          <p className="mt-3 text-slate-500">Here are the students who have enrolled in the portal.</p>
        </section>

        <section className="mt-9 overflow-hidden rounded-3xl border border-white bg-white shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:px-8">
            <div>
              <h2 className="font-bold text-slate-900">Enrolled students</h2>
              <p className="mt-1 text-sm text-slate-500">Everyone who has joined the portal</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700">
              <Users size={16} /> {profiles.length} {profiles.length === 1 ? "student" : "students"}
            </div>
          </div>

          {error ? (
            <div className="px-6 py-12 text-center">
              <p className="font-semibold text-rose-700">Couldn't load the student directory.</p>
              <p className="mt-2 text-sm text-red-600">
                Error: {error.message}
              </p>
              <p className="mt-2 text-sm text-slate-500">Check that the Supabase SQL setup has been completed.</p>
            </div>
          ) : profiles.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><Users size={25} /></div>
              <h3 className="mt-4 font-semibold text-slate-900">You're the first one here!</h3>
              <p className="mt-1 text-sm text-slate-500">Other enrolled students will appear here.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {profiles.map((profile, index) => (
                <div key={profile.id} className="flex items-center gap-4 px-6 py-4 sm:px-8">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${avatarColors[index % avatarColors.length]}`}>
                    {initials(profile.full_name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{profile.full_name}</p>
                    <p className="truncate text-sm text-slate-500">{profile.email}</p>
                  </div>
                  <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 sm:inline-flex">Enrolled</span>
                </div>
              ))}
            </div>
          )}
        </section>
        <p className="mt-6 text-center text-xs text-slate-400">Student Enrollment Portal</p>
      </div>
    </main>
  );
}
