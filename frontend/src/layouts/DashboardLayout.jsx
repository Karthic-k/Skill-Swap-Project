import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-50 via-pink-50 to-yellow-50 font-sans">
      {/* Top Tab Bar */}
      <nav className="flex justify-center bg-white shadow-md px-4 py-3 sticky top-0 z-10">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `mx-4 text-lg font-medium transition-all duration-300 ${
              isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
            }`
          }
        >
          🧾 Intro
        </NavLink>

        <NavLink
          to="/dashboard/create-swap"
          className={({ isActive }) =>
            `mx-4 text-lg font-medium transition-all duration-300 ${
              isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
            }`
          }
        >
          ➕ Create Swap
        </NavLink>

        <NavLink
          to="/dashboard/my-swaps"
          className={({ isActive }) =>
            `mx-4 text-lg font-medium transition-all duration-300 ${
              isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
            }`
          }
        >
          📃 My Swaps
        </NavLink>

        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            `mx-4 text-lg font-medium transition-all duration-300 ${
              isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
            }`
          }
        >
          👤 Profile
        </NavLink>

        <NavLink
          to="/dashboard/chat"
          className={({ isActive }) =>
            `mx-4 text-lg font-medium transition-all duration-300 ${
              isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
            }`
          }
        >
          💬 Chat
        </NavLink>
        <NavLink
  to="/dashboard/received-requests"
  className={({ isActive }) =>
    `mx-4 text-lg font-medium transition-all duration-300 ${
      isActive ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-500"
    }`
  }
>
  📥 Received Requests
</NavLink>

      </nav>

      {/* Sub Page Content */}
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
