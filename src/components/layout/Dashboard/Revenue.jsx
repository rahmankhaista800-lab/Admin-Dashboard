import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Revenue = () => {
  const data = [
    { name: "Jan", revenue: 32000, expense: 25000 },
    { name: "Feb", revenue: 45000, expense: 30000 },
    { name: "Mar", revenue: 30000, expense: 28000 },
    { name: "Apr", revenue: 60000, expense: 40000 },
    { name: "May", revenue: 52000, expense: 38000 },
    { name: "Jun", revenue: 55000, expense: 22000 },
    { name: "Jul", revenue: 70000, expense: 46000 },
    { name: "Aug", revenue: 68000, expense: 44000 },
    { name: "Sep", revenue: 75000, expense: 50000 },
    { name: "Oct", revenue: 72000, expense: 48000 },
    { name: "Nov", revenue: 80000, expense: 55000 },
    { name: "Dec", revenue: 90000, expense: 60000 },
  ];

  return (
    <div className="
     w-full bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 h-[350px]">

      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Revenue Chart
          </h3>
          <p className="text-sm text-slate-500">
            Monthly revenue and expenses
          </p>
        </div>

        {/* LEGEND */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            <span className="text-xs text-slate-600">Revenue</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <span className="text-xs text-slate-600">Expenses</span>
          </div>
        </div>
      </div>

      {/* CHART */}
      <div className="h-[250px]">
        <ResponsiveContainer>
          <BarChart data={data} barGap={8}>
            <defs>
              <linearGradient id="barRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => `$${v / 1000}k`} />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />

            <Bar
              dataKey="revenue"
              fill="url(#barRevenue)"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="expense"
              fill="#94a3b8"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Revenue;

// import React from "react";
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// const data = [
//   { name: "Jan", revenue: 4000 },
//   { name: "Feb", revenue: 3000 },
//   { name: "Mar", revenue: 5000 },
// ];

// const Revenue = () => {
//   return (
//     <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border h-64">
//       <ResponsiveContainer>
//         <BarChart data={data}>
//           <XAxis dataKey="name" />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="revenue" fill="#3b82f6" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default Revenue;
