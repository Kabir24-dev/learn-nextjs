"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { loginSchema, type LoginValues } from "@/lib/validations";
import FormField, { inputClass } from "@/components/ui/FormField";

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    setServerError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setServerError(body?.message ?? "Login failed. Please try again.");
      return;
    }

    router.push("/dashboard");
    router.refresh(); // makes the Header re-read the cookie
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border border-border bg-white p-8 shadow-sm"
    >
      {serverError && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-danger">
          {serverError}
        </div>
      )}

      <FormField label="Username or email" error={errors.identifier?.message}>
        <input
          {...register("identifier")}
          className={inputClass}
          placeholder="kabir"
          autoComplete="username"
        />
      </FormField>

      <FormField label="Password" error={errors.password?.message}>
        <input
          {...register("password")}
          type="password"
          className={inputClass}
          placeholder="Your password"
          autoComplete="current-password"
        />
      </FormField>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
      >
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}