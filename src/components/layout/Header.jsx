
import React from "react";

const Header = ({sideBarCollapsed,onToggleSidebar}) => {
  return (
    <div className= "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4">
      
      <div className="flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onToggleSidebar}>
            <i className="fa-solid fa-bars text-xl"></i>
          </button>

          <div className="hidden md:block">
            <h1 className="text-2xl font-black text-slate-800 dark:text-white">
              Dashboard
            </h1>
            <p className="text-sm text-slate-500">
              Welcome back John!
            </p>
          </div>
        </div>

        {/* CENTER */}
        <div className="flex-1 flex justify-center px-4">
          <div className="relative w-full max-w-md">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>

            <input
              type="text"
              placeholder="Search Anything"
              className="w-full pl-10 pr-10 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            />

            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600">
              <i className="fa-solid fa-filter"></i>
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center space-x-3">

          {/* NEW BUTTON */}
          <button className="flex items-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg">
            <i className="fa-solid fa-plus"></i>
            <span>New</span>
          </button>

          {/* DARK MODE */}
          <button className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <i className="fa-solid fa-sun"></i>
          </button>

          {/* NOTIFICATION */}
          <button className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <i className="fa-solid fa-bell"></i>
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              4
            </span>
          </button>

          {/* SETTINGS */}
          <button className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <i className="fa-solid fa-gear"></i>
          </button>

          {/* USER */}
          <div className="flex items-center space-x-2 pl-3 border-l border-slate-200 dark:border-slate-700">
            <img
            //   src="https://i.pravatar.cc/40"
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww"
              alt="user"
              className="w-8 h-8 rounded-full ring-2 ring-blue-500"
            />
            <div className="hidden md:block">
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <i className="fa-solid fa-chevron-down text-slate-400"></i>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Header;

// import React from "react";

// const Header = ({ onToggleSidebar, darkMode, setDarkMode }) => {
//   return (
//     <div className="flex justify-between items-center p-4 bg-white dark:bg-slate-900 border-b">

//       <button onClick={onToggleSidebar}>
//         <i className="fa-solid fa-bars text-xl"></i>
//       </button>

//       <h1 className="text-xl font-bold">Dashboard</h1>

//       <button onClick={() => setDarkMode(!darkMode)}>
//         <i className={`fa-solid ${darkMode ? "fa-moon" : "fa-sun"}`}></i>
//       </button>

//     </div>
//   );
// };

// export default Header;