import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

const CreateSwapPage = () => {
  const { user } = useAuth();
  const [skills, setSkills] = useState([]);
  const [recipientSkill, setRecipientSkill] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [availableUsers, setAvailableUsers] = useState([]);
  const [status, setStatus] = useState(null);
  const [noMentors, setNoMentors] = useState(false);

  // ✅ Fetch list of unique skills (corrected endpoint)
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/skills", {
          credentials: "include",
        });
        const data = await res.json();
        setSkills(data);
      } catch (err) {
        console.error("❌ Error fetching skills:", err);
      }
    };
    fetchSkills();
  }, []);

  // Fetch users who have the selected skill
  useEffect(() => {
    const fetchUsers = async () => {
      if (!recipientSkill) return;
      try {
        const res = await fetch(`http://localhost:5000/api/users/skill/${recipientSkill}`, {
          credentials: "include",
        });
        const data = await res.json();
        console.log("👥 Users with skill:", recipientSkill, data);
        setAvailableUsers(data);
        setNoMentors(data.length === 0);
      } catch (err) {
        console.error("❌ Error fetching users:", err);
      }
    };

    fetchUsers();
  }, [recipientSkill]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recipientId || !recipientSkill || !user?.skill) {
      setStatus("❗ Please complete all fields before submitting.");
      return;
    }

    console.log("📦 Submitting swap:", {
      recipientId,
      recipientSkill,
      requesterSkill: user?.skill,
    });

    try {
      const res = await fetch("http://localhost:5000/api/swaps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          recipientId,
          requesterSkill: user.skill,
          recipientSkill,
        }),
      });

      if (!res.ok) throw new Error("Swap creation failed");
      setStatus("✅ Swap created successfully!");
      setRecipientSkill("");
      setRecipientId("");
      setAvailableUsers([]);
      setNoMentors(false);
    } catch (err) {
      setStatus("❌ " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-90 shadow-xl rounded-3xl p-10 max-w-xl w-full relative">
        <h2 className="text-2xl font-bold text-purple-700 text-center mb-6">Create a Skill Swap</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-700">Your Skill</label>
            <input
              type="text"
              value={user?.skill || ""}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Skill You Want to Learn</label>
            <select
              value={recipientSkill}
              onChange={(e) => setRecipientSkill(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="">-- Select Skill --</option>
              {skills.map((skill, idx) => (
                <option key={idx} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          {noMentors && (
            <p className="text-sm text-red-600">No mentors found for this skill. Try a different one. 😢</p>
          )}

          {availableUsers.length > 0 && (
            <div>
              <label className="block mb-1 text-gray-700">Select a User</label>
              <select
                value={recipientId}
                onChange={(e) => setRecipientId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              >
                <option value="">-- Choose a Mentor --</option>
                {availableUsers.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={!recipientId || !recipientSkill || !user?.skill}
            className={`w-full py-3 rounded-full font-semibold transition
              ${!recipientId || !recipientSkill || !user?.skill
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90"}`}
          >
            ➕ Send Swap Request
          </button>

          {status && <p className="text-center mt-4 text-sm text-gray-700">{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default CreateSwapPage;
