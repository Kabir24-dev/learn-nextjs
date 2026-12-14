import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getEmployee } from "@/lib/strapi";
import EmployeeForm from "@/components/employees/EmployeeForm";

export const metadata = { title: "Edit Employee" };

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = await getEmployee(id);
  if (!employee) notFound();

  return (
    <div className="space-y-6">
      <Link
        href={`/employees/${id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to details
      </Link>
      <div>
        <h1 className="text-3xl font-bold text-ink">Edit Employee</h1>
        <p className="mt-1 text-muted">Update the details of {employee.fullName}.</p>
      </div>
      <EmployeeForm
        key={employee.documentId}
        mode="edit"
        employeeId={id}
        defaultValues={{
          fullName: employee.fullName,
          email: employee.email,
          phone: employee.phone,
          department: employee.department,
          designation: employee.designation,
          salary: employee.salary,
          joiningDate: employee.joiningDate,
          employeeStatus: employee.employeeStatus,
        }}
      />
    </div>
  );
}