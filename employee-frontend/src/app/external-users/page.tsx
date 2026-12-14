import { Mail, Phone, Globe, MapPin, Building2, Database } from "lucide-react";
import type { ExternalUser } from "@/types/external-user";

export const metadata = { title: "External Users" };

async function getExternalUsers(): Promise<ExternalUser[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Could not load external users");
  return res.json();
}

function initials(name: string) {
  // "Mrs. Dennis Schulist" -> "DS" (skips titles like Mr., Mrs., Dr.)
  const parts = name.split(" ").filter((p) => !p.endsWith("."));
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0))
    .join("")
    .toUpperCase();
}

export default async function ExternalUsersPage() {
  const users = await getExternalUsers();

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-ink">External Users</h1>
          <p className="mt-1 text-muted">
            People fetched from a third-party API, separate from your own
            employee data.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm shadow-sm">
          <Database size={16} className="text-primary" />
          <span className="font-medium text-ink">{users.length} users</span>
          <span className="text-muted">· jsonplaceholder.typicode.com</span>
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {users.map((user) => (
          <article
            key={user.id}
            className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Banner */}
            <div className="h-16 bg-primary" />

            <div className="px-6 pb-6">
              {/* Avatar overlaps the banner */}
              <span className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-primary-light font-heading text-xl font-semibold text-primary shadow-sm">
                {initials(user.name)}
              </span>

              <h2 className="mt-3 text-lg font-semibold text-ink">
                {user.name}
              </h2>
              <p className="text-sm text-muted">@{user.username}</p>

              {/* Contact details */}
              <ul className="mt-5 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <Mail size={16} className="shrink-0 text-primary" />
                  <a
                    href={`mailto:${user.email}`}
                    className="min-w-0 truncate text-ink hover:text-primary hover:underline"
                  >
                    {user.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="shrink-0 text-primary" />
                  <span className="min-w-0 truncate text-ink">{user.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe size={16} className="shrink-0 text-primary" />
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 truncate text-ink hover:text-primary hover:underline"
                  >
                    {user.website}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-primary" />
                  <span className="text-ink">{user.address.city}</span>
                </li>
              </ul>

              {/* Company badge */}
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                <Building2 size={16} className="shrink-0 text-muted" />
                <span className="truncate rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">
                  {user.company.name}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}