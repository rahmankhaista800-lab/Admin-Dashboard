
import React from "react";
import { MoreHorizontal, TrendingUp } from "lucide-react";

const topProducts =[
    {
        name: 'MacBook Pro 16',
        sales : 1247,
        revenue: '$3,45,665',
        trend :'up',
        change :'+12'
    },
    {
        name: 'Iphone 16 Pro',
        sales : 2170,
        revenue: '$3,41,140',
        trend :'up',
        change :'+9'
    },
    {
        name: 'AirPod Pro ',
        sales : 3470,
        revenue: '$1,52,853',
        trend :'down',
        change :'-4'
    },
    {
        name: 'iPad Air',
        sales : 1150,
        revenue: '$92,853',
        trend :'up',
        change :'+8'
    }
];

const recentOrders = [
  {
    id: "#3847",
    customer: "John Smith",
    product: 'MacBook Pro 16"',
    amount: "$2,399",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "#3848",
    customer: "Sarah Johnson",
    product: "iPhone 15 Pro",
    amount: "$1,199",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "#3849",
    customer: "Mike Wilson",
    product: "AirPods Pro",
    amount: "$249",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "#3850",
    customer: "Emily Davis",
    product: "iPad Air",
    amount: "$599",
    status: "cancelled",
    date: "2024-01-14",
  },
];

const getStatusStyle = (status) => {
  switch (status) {
    case "completed":
      return "bg-emerald-100 text-emerald-600";
    case "pending":
      return "bg-yellow-100 text-yellow-600";
    case "cancelled":
      return "bg-red-100 text-red-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const TableSection = () => {
  return (
    <div className="main-w-0 space-y-6">

      {/* RECENT ORDERS */}
      <div className="w-full bg-white/70 backdrop-blur rounded-2xl border border-slate-200">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h3 className="text-base font-semibold text-slate-800">
              Recent Orders
            </h3>
            <p className="text-xs text-slate-500">
              Latest customer orders
            </p>
          </div>

          <button className="text-blue-600 text-sm font-medium hover:underline">
            View All
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-sm">

            <thead className="text-slate-500 text-xs">
              <tr>
                <th className="text-left px-6 py-3">Order</th>
                <th className="text-left px-6 py-3">Customer</th>
                <th className="text-left px-6 py-3">Product</th>
                <th className="text-left px-6 py-3">Amount</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Date</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4 text-blue-600 font-medium">
                    {order.id}
                  </td>

                  <td className="px-6 py-4 text-slate-700">
                    {order.customer}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {order.product}
                  </td>

                  <td className="px-6 py-4 font-medium text-slate-800">
                    {order.amount}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 text-[11px] rounded-full font-medium capitalize ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {order.date}
                  </td>

                  <td className="px-6 py-4 text-right text-slate-400 cursor-pointer">
                    <MoreHorizontal size={18} />
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* TOP ORDERS CARD */}
      <div className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50">

        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-800 dark:text-white">
              Top Orders
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 items-center">Best performing orders</p>
            <button className="text-blue-600 text-sm font-medium hover:underline">
              View All
            </button>
          </div>

          {/* Dynamic Data */}

          <div className="p-6 space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="p-3 bg-white/80 dark:bg-slate-900/80 flex items-center backdrop-xl  rounded-2xl justify-between overflow-hidden">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                    {product.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Product Sales</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">
                    {product.revenue}
                  </p>
                  <div className="flex items-center space-x-1">
                    {product.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <TrendingUp className="w-3 h-3 text-red-500 rotate-180" />
                    )}
                    <span>{product.change}</span> 
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>

      </div>

    </div>
  );
};

export default TableSection;
