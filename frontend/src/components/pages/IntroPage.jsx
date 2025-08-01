import React from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const IntroPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100 font-display px-4">
      <div className="bg-white bg-opacity-80 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-xl text-center relative border border-purple-200">

        {/* Avatar */}
        <div className="flex justify-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="avatar"
            className="w-24 h-24 rounded-full border-4 border-purple-400 shadow-md"
          />
        </div>

        {/* Welcome Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          👋 Welcome, {user?.name || "John Doe"}
        </h1>
        <p className="text-gray-600 mb-2">📧 {user?.email || "john.doe@example.com"}</p>
        <p className="text-lg text-indigo-700 font-semibold mb-4">🛠 Skill: {user?.skill || "Web Development"}</p>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4 mb-6 text-sm text-gray-700 font-medium">
          <div className="bg-white/60 p-3 rounded-lg shadow-md">
            🎓<br />
            Students Taught<br />
            <span className="text-xl font-bold text-indigo-600">12</span>
          </div>
          <div className="bg-white/60 p-3 rounded-lg shadow-md">
            📅<br />
            Member Since<br />
            <span className="text-xl font-bold text-indigo-600">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "5/15/2020"}
            </span>
          </div>
          <div className="bg-white/60 p-3 rounded-lg shadow-md">
            🔄<br />
            Swaps Done<br />
            <span className="text-xl font-bold text-indigo-600">8</span>
          </div>
        </div>

        {/* Quote */}
        <p className="italic text-gray-600 mb-6">
          "Knowledge shared is knowledge multiplied. Discover, learn, and grow with our vibrant skill swap community."
        </p>

        {/* Create Swap Button */}
        <Link
          to="/dashboard/create-swap"
          className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-indigo-500 hover:to-purple-500 text-white rounded-full text-lg font-semibold shadow-md transition-all"
        >
          ➕ Create a Swap
        </Link>
      </div>
    </div>
  );
};

export default IntroPage;
