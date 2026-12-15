import { Users, UserCheck, UserX } from "lucide-react";
import { getEmployees } from "@/lib/strapi";
import DepartmentChart from "@/components/dashboard/DepartmentChart";

export const metadata = { title: "Dashboard" };

const departments = ["HR", "IT", "Finance", "Sales"];

export default async function DashboardPage() {
  const employees = await getEmployees(); 
  const total = employees.length;
  const active = employees.filter((e) => e.employeeStatus === "Active").length;
  const inactive = total - active;

  const stats = [
    { label: "Total employees", value: total, icon: Users, color: "text-primary bg-primary-light" },
    { label: "Active", value: active, icon: UserCheck, color: "text-success bg-green-50" },
    { label: "Inactive", value: inactive, icon: UserX, color: "text-danger bg-red-50" },
  ];

  // [{ name: "IT", value: 3 }, ...]
  const byDepartment = departments.map((name) => ({
    name,
    value: employees.filter((e) => e.department === name).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink">Dashboard</h1>
        <p className="mt-1 text-muted">A quick overview of your team.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-xl border border-border bg-white p-6 shadow-sm"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-lg ${color}`}>
              <Icon size={22} />
            </span>
            <div>
              <p className="text-sm text-muted">{label}</p>
              <p className="font-heading text-2xl font-semibold text-ink">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-ink">Employees by department</h2>
        <DepartmentChart data={byDepartment} />
      </section>
    </div>
  );
}