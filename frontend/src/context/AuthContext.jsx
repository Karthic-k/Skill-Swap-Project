// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [skills, setSkills] = useState([]); // ✅ Add this to fix the error

  // Fetch skills on initial load
  useEffect(() => {
    const fetchSkills = async () => {
      console.log("📡 Fetching skills from backend...");
      try {
        const res = await fetch("http://localhost:5000/api/users/skills", {
          method: "GET",
          credentials: "include",
        });

        console.log("📥 Response object:", res);

        const data = await res.json();
        console.log("🎯 Skills data received:", data);
        setSkills(data); // ✅ This now works
      } catch (err) {
        console.error("❌ Error fetching skills:", err);
      }
    };

    fetchSkills();
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("❌ Error during logout:", err);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, skills }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  console.log("✅ useAuth loaded");
  return useContext(AuthContext);
};
