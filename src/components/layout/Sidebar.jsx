
import React from "react";

const menuItems = [
  { id: 1, label: "Dashboard", icon: "fa-solid fa-gauge" },

  {
    id: 2,
    label: "Users",
    icon: "fa-solid fa-users",
    badge: "New",
    hasDropdown: true,
    subItems: ["All Users", "Add User", "User Roles"],
  },

  {
    id: 3,
    label: "E-commerce",
    icon: "fa-solid fa-cart-shopping",
    count: 5,
    hasDropdown: true,
    subItems: ["Products", "Orders", "Customers"],
  },

  { id: 4, label: "Products", icon: "fa-solid fa-box" },

  {
    id: 5,
    label: "Analytics",
    icon: "fa-solid fa-chart-line",
    hasDropdown: true,
    subItems: ["Overview", "Reports", "Insights"],
  },

  { id: 6, label: "Messages", icon: "fa-solid fa-envelope", count: 2 },
  { id: 7, label: "Transaction", icon: "fa-solid fa-bank" },
  { id: 8, label: "Settings", icon: "fa-solid fa-gear" },
  { id: 9, label: "Reports", icon: "fa-solid fa-file-lines" },
  { id: 10, label: "Logout", icon: "fa-solid fa-right-from-bracket" },
];

const Sidebar = ({ collapsed, currentPage, onPageChange }) => {
  const [expandedItems, setExpandedItems] = React.useState(new Set());

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);

    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }

    setExpandedItems(newExpanded);
  };

  const getButtonClass = (item) => {
    const isActive =
      currentPage === item.id ||
      String(currentPage).startsWith(String(item.id));

    // ✅ Dashboard always gradient
    if (item.id === 1) {
      return "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25";
    }

    // ❌ No gradient for Users, E-commerce, Analytics
    if ([2, 3, 5].includes(item.id)) {
      return isActive
        ? "bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50";
    }

    // ✅ Default behavior for others
    return isActive
      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50";
  };

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-72"
      } bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r flex flex-col`}
    >
      {/* Logo */}
      <div className="p-6 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-bolt text-white"></i>
          </div>

          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold">Nexus</h1>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <div key={item.id}>
            {/* Main Item */}
            <button
              onClick={() => {
                onPageChange(item.id);

                if (item.hasDropdown) {
                  toggleExpanded(item.id);
                }
              }}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition ${getButtonClass(
                item
              )}`}
            >
              <div className="flex items-center space-x-3">
                <i className={`${item.icon} w-5 text-center`}></i>

                {!collapsed && (
                  <span className="font-medium">{item.label}</span>
                )}

                {!collapsed && item.badge && (
                  <span className="px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}

                {!collapsed && item.count && (
                  <span className="px-2 py-1 text-xs bg-blue-500 text-white rounded-full">
                    {item.count}
                  </span>
                )}
              </div>

              {item.hasDropdown && !collapsed && (
                <i
                  className={`fa-solid fa-chevron-down text-sm transition ${
                    expandedItems.has(item.id) ? "rotate-180" : ""
                  }`}
                ></i>
              )}
            </button>

            {/* Dropdown */}
            {item.hasDropdown &&
              expandedItems.has(item.id) &&
              !collapsed && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.subItems.map((sub, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        onPageChange(`${item.id}-${index}`)
                      }
                      className="block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-3">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200"
            alt="User"
            className="w-10 h-10 rounded-full"
          />

          {!collapsed && (
            <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

// import React from "react";

// const menuItems = [
//   { id: 1, label: "Dashboard", icon: "fa-gauge" },
//   { id: 2, label: "Users", icon: "fa-users" },
//   { id: 3, label: "Orders", icon: "fa-cart-shopping" },
//   { id: 4, label: "Products", icon: "fa-box" },
// ];

// const Sidebar = ({ collapsed, currentPage, onPageChange }) => {
//   return (
//     <div className={`${collapsed ? "w-20" : "w-64"} bg-white dark:bg-slate-900 border-r p-4`}>

//       <h1 className="text-xl font-bold mb-6">Nexus</h1>

//       {menuItems.map((item) => (
//         <button
//           key={item.id}
//           onClick={() => onPageChange(item.id)}
//           className={`w-full flex items-center gap-3 p-3 rounded-lg mb-2
//           ${currentPage === item.id ? "bg-blue-500 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}
//         >
//           <i className={`fa-solid ${item.icon}`}></i>
//           {!collapsed && item.label}
//         </button>
//       ))}

//     </div>
//   );
// };

// export default Sidebar;