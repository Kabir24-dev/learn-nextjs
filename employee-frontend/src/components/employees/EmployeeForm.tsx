"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { employeeSchema, type EmployeeFormValues } from "@/lib/validations";
import FormField, { inputClass } from "@/components/ui/FormField";
import Modal from "@/components/ui/Modal";

interface Props {
  mode: "create" | "edit";
  employeeId?: string; // documentId, only for edit
  defaultValues?: EmployeeFormValues;
}

export default function EmployeeForm({ mode, employeeId, defaultValues }: Props) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [pending, setPending] = useState<EmployeeFormValues | null>(null); // waiting for confirm
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: defaultValues ?? {
      fullName: "",
      email: "",
      phone: "",
      designation: "",
      employeeStatus: "Active",
    },
  });

  // Runs only when validation passes
  function onSubmit(values: EmployeeFormValues) {
    setServerError("");
    if (mode === "edit") {
      setPending(values); // ask "Are you sure?" first
    } else {
      save(values);
    }
  }

  async function save(values: EmployeeFormValues) {
    setSaving(true);
    const url = mode === "create" ? "/api/employees" : `/api/employees/${employeeId}`;
    const res = await fetch(url, {
      method: mode === "create" ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    setPending(null);

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setServerError(body?.message ?? "Something went wrong");
      return;
    }
    setSuccess(true); // show the success popup
  }

  function finish() {
    router.push("/employees");
    router.refresh();
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-border bg-white p-6 shadow-sm"
      >
        {serverError && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-danger">
            {serverError}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField label="Full name" error={errors.fullName?.message}>
            <input {...register("fullName")} className={inputClass} placeholder="Aman Sharma" />
          </FormField>

          <FormField label="Email" error={errors.email?.message}>
            <input {...register("email")} type="email" className={inputClass} placeholder="aman@company.com" />
          </FormField>

          <FormField label="Phone" error={errors.phone?.message}>
            <input {...register("phone")} className={inputClass} placeholder="10 digit number" maxLength={10} />
          </FormField>

          <FormField label="Department" error={errors.department?.message}>
            <select {...register("department")} className={inputClass}>
              <option value="">Select department</option>
              <option value="HR">HR</option>
              <option value="IT">IT</option>
              <option value="Finance">Finance</option>
              <option value="Sales">Sales</option>
            </select>
          </FormField>

          <FormField label="Designation" error={errors.designation?.message}>
            <input {...register("designation")} className={inputClass} placeholder="Developer" />
          </FormField>

          <FormField label="Salary (INR)" error={errors.salary?.message}>
            <input
              {...register("salary", { valueAsNumber: true })}
              type="number"
              className={inputClass}
              placeholder="50000"
            />
          </FormField>

          <FormField label="Joining date" error={errors.joiningDate?.message}>
            <input {...register("joiningDate")} type="date" className={inputClass} />
          </FormField>

          <FormField label="Status" error={errors.employeeStatus?.message}>
            <select {...register("employeeStatus")} className={inputClass}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </FormField>
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => router.push("/employees")}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
          >
            {mode === "create" ? "Add Employee" : "Update Employee"}
          </button>
        </div>
      </form>

      {/* Popup 1: confirm before updating (edit only) */}
      {pending && (
        <Modal>
          <h3 className="text-lg font-semibold text-ink">Update employee?</h3>
          <p className="mt-2 text-sm text-muted">
            Are you sure you want to save the changes to{" "}
            <strong className="text-ink">{pending.fullName}</strong>?
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setPending(null)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              Cancel
            </button>
            <button
              onClick={() => save(pending)}
              disabled={saving}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Yes, update"}
            </button>
          </div>
        </Modal>
      )}

      {/* Popup 2: success message (create and edit) */}
      {success && (
        <Modal>
          <div className="flex flex-col items-center text-center">
            <CheckCircle2 size={48} className="text-success" />
            <h3 className="mt-3 text-lg font-semibold text-ink">
              {mode === "create" ? "Employee added" : "Employee updated"}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {mode === "create"
                ? "The new employee was saved successfully."
                : "The changes were saved successfully."}
            </p>
            <button
              onClick={finish}
              className="mt-6 rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white hover:bg-primary-dark"
            >
              OK
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}