import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Electronics", value: 100, color: "#3B82F6" },
  { name: "Clothing", value: 100, color: "#8b5cf6" },
  { name: "Books", value: 100, color: "#10b981" },
  { name: "Other", value: 100, color: "#f59e0b" },
];

const SalesChart = () => {
  return (<>
    <div className=" w-full bg-white dark:bg-slate-900 backdrop-blur-2xl rounded-2xl p-6 border border-slate-200 dark:border-slate-700 h-[350px]">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">
          Sales by Category
        </h3>
        <p className="text-sm text-slate-500">
          Production Distribution
        </p>
      </div>

      <div className="flex items-center justify-between">

        {/* CHART */}
        <div className="w-[150px] h-[150px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                ex = '50%'
                ey = '50%'
                innerRadius={30}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((item, index) => (
                  <Cell key={index} fill={item.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* LEGEND */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-slate-600 dark:text-slate-300">
                {item.name}
              </span>
              <div className="text-sm font-semibold text-slate-800 dark:text-white">{item.value}</div>
            </div>
           
          ))}
        </div>

      </div>
    </div>
    </>
  );
};

export default SalesChart;

// import React from "react";
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// const data = [
//   { name: "A", value: 100 },
//   { name: "B", value: 200 },
// ];

// const SalesChart = () => {
//   return (
//     <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border h-64">
//       <ResponsiveContainer>
//         <PieChart>
//           <Pie data={data} dataKey="value" cx="50%" cy="50%">
//             {data.map((_, i) => (
//               <Cell key={i} fill={["#3b82f6", "#8b5cf6"][i]} />
//             ))}
//           </Pie>
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default SalesChart;