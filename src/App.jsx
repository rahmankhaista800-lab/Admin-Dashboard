
// import React from 'react'
// import Sidebar from './components/layout/Sidebar'
// import Header from './components/layout/Header'
// import Dashboard from './components/layout/Dashboard/Dashboard';



// const App = () => {
  
//   const [sideBarCollapsed, setSideBarCollapsed] = React.useState(false);
//   const [currentPage, setCurrentPage] = React.useState('dashboard'); // match Sidebar ids

//   return (
//     <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:via-slate-900 transition-all duration-500'>
      
//       <div className='flex h-screen overflow-hidden'>
        
//         {/* Sidebar */}
//         <Sidebar
//           collapsed={sideBarCollapsed}
//           onToggleCollapse={() => setSideBarCollapsed(!sideBarCollapsed)}
//           currentPage={currentPage}
//           onPageChange={setCurrentPage}
//         />
        
//         {/* Main Content */}
//         <div className="flex-1 flex flex-col overflow-hidden">
          
//           <Header 
//             sideBarCollapsed={sideBarCollapsed}   // ✅ correct
//             onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)} // ✅ correct
//           />
//           {/* PAGE CONTENT (important to see layout working) */}
//           <main className="flex-1 p-6 text-slate-800 dark:text-white"> 
//              {currentPage === 'dashboard' && <Dashboard/>}
//           </main>
          
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App

import React from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./components/layout/Dashboard/Dashboard";

const App = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="flex h-screen overflow-hidden">

        <Sidebar
          collapsed={collapsed}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        <div className="flex-1 flex flex-col">

          <Header
            onToggleSidebar={() => setCollapsed(!collapsed)}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <main className="flex-1 overflow-y-auto p-6">
            {currentPage === 1 && <Dashboard />}
          </main>

        </div>
      </div>
    </div>
  );
};

export default App;