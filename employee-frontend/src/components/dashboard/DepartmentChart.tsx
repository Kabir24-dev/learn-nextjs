"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS: Record<string, string> = {
  IT: "#2563eb",
  HR: "#7c3aed",
  Finance: "#d97706",
  Sales: "#0d9488",
};

export default function DepartmentChart({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  // hide departments with 0 employees
  const visible = data.filter((d) => d.value > 0);

  if (visible.length === 0) {
    return <p className="py-10 text-center text-muted">No employees yet.</p>;
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={visible}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
          >
            {visible.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] ?? "#4f46e5"} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}