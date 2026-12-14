"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks, isActive } from "@/lib/nav-links";

export default function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink hover:bg-surface"
      >
        <Menu size={20} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Dark area: tap to close */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          {/* Slide-in panel */}
          <aside className="relative flex h-full w-64 flex-col bg-sidebar p-4">
            <div className="mb-6 flex items-center justify-between px-3">
              <span className="font-heading text-lg font-semibold text-white">
                EmployeeHub
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-slate-300 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const active = isActive(href, pathname);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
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
          </aside>
        </div>
      )}
    </div>
  );
}