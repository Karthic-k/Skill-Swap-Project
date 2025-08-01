import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import IntroPage from "./components/pages/IntroPage";
import CreateSwapPage from "./components/pages/CreateSwapPage";
import ProfilePage from "./components/pages/ProfilePage";
import ChatPage from "./components/pages/ChatPage";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import PrivateRoute from "./components/auth/PrivateRoute";
import MySwapsPage from "./components/pages/MySwapsPage";
import ReceivedRequestsPage from "./components/pages/ReceivedRequestsPage";
import DashboardPage from "./components/pages/DashboardPage";
import ScheduleSessionPage from "./components/pages/ScheduleSessionPage"; 

function App() {
  return (
    <Routes>
      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Dashboard Routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        {/* Dashboard landing */}
        <Route index element={<DashboardPage />} />

        {/* Other sub-routes */}
        <Route path="create-swap" element={<CreateSwapPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="my-swaps" element={<MySwapsPage />} />
        <Route path="received-requests" element={<ReceivedRequestsPage />} />
        <Route path="swap/:swapId/schedule" element={<ScheduleSessionPage />} />
      </Route>
    </Routes>
  );
}

export default App;
