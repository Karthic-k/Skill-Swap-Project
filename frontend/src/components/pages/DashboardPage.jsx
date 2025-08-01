// frontend/pages/DashboardPage.jsx
import React, { useState } from "react";
import MySwapsPage from "./MySwapsPage";
import ReceivedRequestsPage from "./ReceivedRequestsPage";
import ProfilePage from "./ProfilePage"; // ⬅️ Create this shortly

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState("mySwaps");

  const renderTab = () => {
    switch (activeTab) {
      case "mySwaps":
        return <MySwapsPage />;
      case "received":
        return <ReceivedRequestsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <MySwapsPage />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">📊 Dashboard</h2>

      {/* Top Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab("mySwaps")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "mySwaps" ? "bg-purple-600 text-white" : "bg-purple-100"
          }`}
        >
          📃 My Swaps
        </button>
        <button
          onClick={() => setActiveTab("received")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "received" ? "bg-purple-600 text-white" : "bg-purple-100"
          }`}
        >
          📥 Received
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "profile" ? "bg-purple-600 text-white" : "bg-purple-100"
          }`}
        >
          🧑‍💼 Profile
        </button>
      </div>

      {/* Tab Content */}
      {renderTab()}
    </div>
  );
};

export default DashboardPage;
