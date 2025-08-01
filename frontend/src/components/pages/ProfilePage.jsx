import React from "react";
import { useAuth } from "../../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-90 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-2xl w-full text-center relative">
        {/* Top Decoration */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-200 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-40 animate-pulse" />

        {/* Profile Picture */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Profile"
          className="w-28 h-28 rounded-full mx-auto border-4 border-blue-400 shadow-lg mb-4"
        />

        {/* User Info */}
        <h2 className="text-3xl font-bold text-blue-800 mb-1">{user?.name || "Your Name"}</h2>
        <p className="text-gray-600 mb-2">{user?.email || "email@example.com"}</p>
        <p className="text-lg font-medium text-green-600 mb-4">Skill: {user?.skill || "Skill Name"}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-indigo-600">3</p>
            <p className="text-sm text-gray-500">Students</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-indigo-600">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Joined"}
            </p>
            <p className="text-sm text-gray-500">Since</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-indigo-600">8</p>
            <p className="text-sm text-gray-500">Swaps</p>
          </div>
        </div>

        {/* Bio Section */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-inner text-left">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">About Me</h3>
          <p className="text-gray-600">
            I'm passionate about sharing my skills and helping others grow. Whether it's coding, art, or any craft — I'm here to mentor and collaborate!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
