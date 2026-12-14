import { NextResponse } from "next/server";
import { createEmployee, getEmployees, StrapiError } from "@/lib/strapi";

// GET /api/employees  → list all
export async function GET() {
  try {
    const employees = await getEmployees();
    return NextResponse.json(employees);
  } catch (error) {
    return handleError(error);
  }
}

// POST /api/employees  → create one
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const employee = await createEmployee(body);
    return NextResponse.json(employee, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}

function handleError(error: unknown) {
  if (error instanceof StrapiError) {
    return NextResponse.json({ message: error.message }, { status: error.status });
  }
  return NextResponse.json({ message: "Server error" }, { status: 500 });
}