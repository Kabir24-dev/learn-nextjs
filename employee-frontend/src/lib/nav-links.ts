import { Home, LayoutDashboard, Users, UserPlus, Globe } from "lucide-react";

export const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/employees", label: "Employees", icon: Users },
  { href: "/employees/new", label: "Add Employee", icon: UserPlus },
  { href: "/external-users", label: "External Users", icon: Globe },
];

export function isActive(href: string, pathname: string) {
  // "Employees" stays highlighted on detail and edit pages,
  // but not on /employees/new (it has its own link)
  if (href === "/employees") {
    return (
      pathname === "/employees" ||
      (pathname.startsWith("/employees/") && pathname !== "/employees/new")
    );
  }
  return pathname === href;
}