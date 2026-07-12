import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Available", value: 15 },
  { name: "Allocated", value: 10 },
  { name: "Maintenance", value: 5 },
];

export default function Charts() {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
      <h2 className="text-xl font-semibold mb-4">
        Asset Status
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            fill="#6366F1"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}