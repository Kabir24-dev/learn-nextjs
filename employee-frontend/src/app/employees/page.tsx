import Link from "next/link";
import { UserPlus } from "lucide-react";
import { getEmployees } from "@/lib/strapi";
import EmployeeTable from "@/components/employees/EmployeeTable";

export const metadata = { title: "Employees" };

export default async function EmployeesPage() {
  const employees = await getEmployees();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ink">Employees</h1>
          <p className="mt-1 text-muted">{employees.length} people in your team</p>
        </div>
        <Link
          href="/employees/new"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          <UserPlus size={16} />
          Add Employee
        </Link>
      </div>

      <EmployeeTable employees={employees} />
    </div>
  );
}