import type { Employee, EmployeeInput } from "@/types/employee";

const STRAPI_URL = process.env.STRAPI_URL ?? "http://127.0.0.1:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;

export class StrapiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// One function that every request goes through
async function strapiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${STRAPI_URL}/api${path}`, {
    ...options,
    cache: "no-store", // always fresh data
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${TOKEN}`,
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = `Strapi request failed (${res.status})`;
    try {
      const body = await res.json();
      message = body?.error?.message ?? message;
    } catch {
      // response had no JSON body
    }
    throw new StrapiError(message, res.status);
  }

  if (res.status === 204) return null; // DELETE returns no content
  return res.json();
}

// ---------- The 5 CRUD functions ----------

export async function getEmployees(): Promise<Employee[]> {
  const json = await strapiFetch(
    "/employees?sort=createdAt:desc&pagination[pageSize]=100"
  );
  return json.data;
}

export async function getEmployee(documentId: string): Promise<Employee | null> {
  try {
    const json = await strapiFetch(`/employees/${documentId}`);
    return json.data;
  } catch (error) {
    if (error instanceof StrapiError && error.status === 404) return null;
    throw error;
  }
}

export async function createEmployee(data: EmployeeInput): Promise<Employee> {
  const json = await strapiFetch("/employees", {
    method: "POST",
    body: JSON.stringify({ data }),
  });
  return json.data;
}

export async function updateEmployee(
  documentId: string,
  data: Partial<EmployeeInput>
): Promise<Employee> {
  const json = await strapiFetch(`/employees/${documentId}`, {
    method: "PUT",
    body: JSON.stringify({ data }),
  });
  return json.data;
}

export async function deleteEmployee(documentId: string): Promise<void> {
  await strapiFetch(`/employees/${documentId}`, { method: "DELETE" });
}