import { NextResponse } from "next/server";
import { createEmployee, getEmployees, StrapiError } from "@/lib/strapi";
import { requireSession } from "@/lib/auth";

export async function GET() {
  const denied = await requireSession();
  if (denied) return denied;

  try {
    const employees = await getEmployees();
    return NextResponse.json(employees);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  const denied = await requireSession();
  if (denied) return denied;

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