import { useMemo } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#6366f1", "#a855f7", "#ec4899", "#f97316", "#14b8a6", "#eab308", "#64748b"];

const SpendingBreakdownChart = ({ data }) => {
  const total = useMemo(() => data.reduce((sum, d) => sum + d.value, 0), [data]);

  if (!data?.length) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Spending by category</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">No expense data yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 pb-2 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Spending by category</h3>
      <div className="h-[min(22rem,55vw)] min-h-[260px] w-full sm:min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="48%"
              innerRadius="38%"
              outerRadius="72%"
              paddingAngle={2}
              label={false}
              labelLine={false}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`₹${Number(value).toLocaleString("en-IN")}`, name]}
              contentStyle={{ borderRadius: "12px" }}
            />
            <Legend
              verticalAlign="bottom"
              align="center"
              layout="horizontal"
              wrapperStyle={{ paddingTop: 12, paddingBottom: 4 }}
              formatter={(value) => {
                const v = data.find((d) => d.name === value)?.value ?? 0;
                const pct = total ? ((v / total) * 100).toFixed(0) : "0";
                return `${value} · ${pct}%`;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SpendingBreakdownChart;
