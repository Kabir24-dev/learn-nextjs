export type Department = "HR" | "IT" | "Finance" | "Sales";
export type EmployeeStatus = "Active" | "Inactive";

export interface Employee {
  id: number;
  documentId: string;
  fullName: string;
  email: string;
  phone: string;
  department: Department;
  designation: string;
  salary: number;
  joiningDate: string; // "2024-01-15"
  employeeStatus: EmployeeStatus;
}

// What the form sends (no id / documentId, Strapi creates those)
export type EmployeeInput = Omit<Employee, "id" | "documentId">;