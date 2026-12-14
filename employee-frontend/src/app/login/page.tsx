import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "Login" };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/dashboard"); // already logged in

  return (
    <div className="mx-auto mt-8 w-full max-w-md space-y-6">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary font-heading text-lg font-bold text-white">
          EM
        </span>
        <h1 className="mt-4 text-3xl font-bold text-ink">Welcome back</h1>
        <p className="mt-1 text-muted">Sign in to manage your employees.</p>
      </div>
      <LoginForm />
    </div>
  );
}