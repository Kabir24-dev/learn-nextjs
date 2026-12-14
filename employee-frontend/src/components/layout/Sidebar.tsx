"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, isActive } from "@/lib/nav-links";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col bg-sidebar p-4 md:flex">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Menu
      </p>

      <nav className="flex flex-col gap-1">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const active = isActive(href, pathname);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-auto px-3 text-xs text-slate-500">EmployeeHub v1.0</p>
    </aside>
  );
}