import { z } from "zod";

export const employeeSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^\d{10}$/, "Phone must be exactly 10 digits"),
  department: z.enum(["HR", "IT", "Finance", "Sales"], {
    message: "Select a department",
  }),
  designation: z.string().min(2, "Designation is required"),
  salary: z.number({ message: "Enter a valid salary" }).positive("Salary must be greater than 0"),
  joiningDate: z.string().min(1, "Joining date is required"),
  employeeStatus: z.enum(["Active", "Inactive"], {
    message: "Select a status",
  }),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Enter your username or email"),
  password: z.string().min(1, "Enter your password"),
});

export type LoginValues = z.infer<typeof loginSchema>;