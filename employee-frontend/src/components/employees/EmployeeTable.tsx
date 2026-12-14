"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Employee } from "@/types/employee";
import StatusBadge from "@/components/ui/StatusBadge";
import DeleteButton from "@/components/employees/DeleteButton";

export default function EmployeeTable({ employees }: { employees: Employee[] }) {
  const [search, setSearch] = useState("");

  const filtered = employees.filter((emp) => {
    const text = `${emp.fullName} ${emp.email} ${emp.department} ${emp.designation}`;
    return text.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, department..."
          className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary-light"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Department</th>
              <th className="px-6 py-3">Designation</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-muted">
                  No employees found.
                </td>
              </tr>
            ) : (
              filtered.map((emp) => (
                <tr key={emp.documentId} className="hover:bg-surface">
                  <td className="px-6 py-4">
                    <p className="font-medium text-ink">{emp.fullName}</p>
                    <p className="text-muted">{emp.email}</p>
                  </td>
                  <td className="px-6 py-4 text-ink">{emp.department}</td>
                  <td className="px-6 py-4 text-ink">{emp.designation}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={emp.employeeStatus} />
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-4">
                      <Link
                        href={`/employees/${emp.documentId}`}
                        className="font-medium text-primary hover:underline"
                      >
                        View
                      </Link>
                      <Link
                        href={`/employees/${emp.documentId}/edit`}
                        className="font-medium text-muted hover:text-ink hover:underline"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={emp.documentId} name={emp.fullName} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}