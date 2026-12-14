import { NextResponse } from "next/server";
import {
  deleteEmployee,
  getEmployee,
  StrapiError,
  updateEmployee,
} from "@/lib/strapi";
import { requireSession } from "@/lib/auth";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const denied = await requireSession();
  if (denied) return denied;

  try {
    const { id } = await params;
    const employee = await getEmployee(id);
    if (!employee) {
      return NextResponse.json({ message: "Employee not found" }, { status: 404 });
    }
    return NextResponse.json(employee);
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: Request, { params }: Context) {
  const denied = await requireSession();
  if (denied) return denied;

  try {
    const { id } = await params;
    const body = await request.json();
    const employee = await updateEmployee(id, body);
    return NextResponse.json(employee);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const denied = await requireSession();
  if (denied) return denied;

  try {
    const { id } = await params;
    await deleteEmployee(id);
    return NextResponse.json({ message: "Deleted" });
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