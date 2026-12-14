import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { getEmployee } from "@/lib/strapi";
import { formatDate, formatSalary } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";
import DeleteButton from "@/components/employees/DeleteButton";

export default async function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const employee = await getEmployee(id);
  if (!employee) notFound();

  const details = [
    { label: "Email", value: employee.email },
    { label: "Phone", value: employee.phone },
    { label: "Department", value: employee.department },
    { label: "Designation", value: employee.designation },
    { label: "Salary", value: formatSalary(employee.salary) },
    { label: "Joining date", value: formatDate(employee.joiningDate) },
  ];

  return (
    <div className="space-y-6">
      <Link
        href="/employees"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to employees
      </Link>

      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light font-heading text-xl font-semibold text-primary">
              {employee.fullName.charAt(0)}
            </span>
            <div>
              <h1 className="text-2xl font-bold text-ink">
                {employee.fullName}
              </h1>
              <p className="text-muted">{employee.designation}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={employee.employeeStatus} />
            <Link
              href={`/employees/${employee.documentId}/edit`}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              <Pencil size={16} />
              Edit
            </Link>
            <DeleteButton
              id={employee.documentId}
              name={employee.fullName}
              redirectTo="/employees"
            />
          </div>
        </div>

        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          {details.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                {label}
              </dt>
              <dd className="mt-1 text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
