import Link from "next/link";
import { ArrowRight, LayoutDashboard, UserPlus, Users } from "lucide-react";

const shortcuts = [
  {
    href: "/employees",
    label: "View employees",
    text: "Search, edit and manage your team.",
    icon: Users,
  },
  {
    href: "/employees/new",
    label: "Add employee",
    text: "Register a new team member.",
    icon: UserPlus,
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    text: "See team numbers at a glance.",
    icon: LayoutDashboard,
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-sidebar p-8 text-white sm:p-10">
        <p className="text-sm font-medium text-indigo-300">EmployeeHub</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          Welcome to EmployeeHub
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Manage your team in one place: add people, update their details and
          keep everything organised.
        </p>
        <Link
          href="/employees"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          View employees
          <ArrowRight size={16} />
        </Link>
      </section>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shortcuts.map(({ href, label, text, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
              <Icon size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">{label}</h2>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}