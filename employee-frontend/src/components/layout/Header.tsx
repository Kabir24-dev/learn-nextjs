import Link from "next/link";
import { LogIn } from "lucide-react";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/auth/LogoutButton";
import MobileMenu from "@/components/layout/MobileMenu";

export default async function Header() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white px-6">
      {/* Left: menu button (phones) + logo + name */}
      <div className="flex items-center gap-3">
        <MobileMenu />
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-white">
            EM
          </span>
          <span className="font-heading text-lg font-semibold text-ink">
            EmployeeHub
          </span>
        </Link>
      </div>

      {/* Right: depends on login state */}
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-sm font-semibold uppercase text-primary">
                {session.username.charAt(0)}
              </span>
              <span className="text-sm font-medium text-ink">
                {session.username}
              </span>
            </div>
            <LogoutButton />
          </>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
          >
            <LogIn size={16} />
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
