import type { EmployeeStatus } from "@/types/employee";

export default function StatusBadge({ status }: { status: EmployeeStatus }) {
  const styles =
    status === "Active"
      ? "bg-green-50 text-success"
      : "bg-red-50 text-danger";

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles}`}
    >
      {status}
    </span>
  );
}