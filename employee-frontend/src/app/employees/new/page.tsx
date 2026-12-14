import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EmployeeForm from "@/components/employees/EmployeeForm";

export const metadata = { title: "Add Employee" };

export default function NewEmployeePage() {
  return (
    <div className="space-y-6">
      <Link
        href="/employees"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to employees
      </Link>
      <div>
        <h1 className="text-3xl font-bold text-ink">Add Employee</h1>
        <p className="mt-1 text-muted">Fill in the details to register a new employee.</p>
      </div>
      <EmployeeForm mode="create" />
    </div>
  );
}