import React from "react";

const stats = [
  {
    title: "Total Revenue",
    value: "$2,733,455",
    change: "+12.5%",
    trend: "up",
    icon: "fa-solid fa-dollar-sign",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Active Users",
    value: "2,735",
    change: "+8.5%",
    trend: "up",
    icon: "fa-solid fa-user",
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Total Orders",
    value: "2,135",
    change: "+15.4%",
    trend: "up",
    icon: "fa-solid fa-cart-shopping",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Page Views",
    value: "45,935",
    change: "-3.4%",
    trend: "down",
    icon: "fa-solid fa-eye",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    textColor: "text-orange-600 dark:text-orange-400",
  },
];

const StateGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 group"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                {stat.title}
              </p>

              <p className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                {stat.value}
              </p>

              <div className="flex items-center space-x-2">
                <i
                  className={`${
                    stat.trend === "up"
                      ? "fa-solid fa-arrow-up text-green-500"
                      : "fa-solid fa-arrow-down text-red-500"
                  }`}
                ></i>

                <span className={`text-sm font-semibold ${stat.textColor}`}>
                  {stat.change}
                </span>

                <span className="text-sm text-slate-500 dark:text-slate-400">
                  vs last month
                </span>
              </div>
            </div>

            {/* ICON BOX */}
            <div
              className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-all duration-200`}
            >
              <i className={`${stat.icon} text-xl ${stat.textColor}`}></i>
            </div>
          </div>

          {/* PROGRESS BAR */}
          <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${stat.color}`}
              style={{
                width: stat.trend === "up" ? "70%" : "40%",
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StateGrid;

// import React from "react";

// const stats = [
//   { title: "Revenue", value: "$45K" },
//   { title: "Users", value: "2.3K" },
//   { title: "Orders", value: "1.2K" },
//   { title: "Growth", value: "+12%" },
// ];

// const StateGrid = () => {
//   return (
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//       {stats.map((s, i) => (
//         <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-xl border">
//           <p>{s.title}</p>
//           <h2 className="text-xl font-bold">{s.value}</h2>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StateGrid;