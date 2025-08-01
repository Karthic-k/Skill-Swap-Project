import React, { useEffect, useState } from "react";

const MySwapsPage = () => {
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSwaps = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/swaps/me", {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      setSwaps(data);
    } catch (err) {
      console.error("❌ Failed to load swaps", err);
      setError("Failed to fetch swaps");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSwaps();
  }, []);

  const handleCancelSwap = async (swapId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/swaps/${swapId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to cancel swap");

      // Refresh list after cancel
      fetchSwaps();
    } catch (err) {
      console.error("❌ Error canceling swap", err);
    }
  };

  if (loading) return <p className="text-center text-gray-600">⏳ Loading swaps...</p>;
  if (error) return <p className="text-center text-red-600">❌ {error}</p>;

  return (
    <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 mt-4">
      <h3 className="text-xl font-semibold text-purple-700 mb-4">📃 My Swap Requests</h3>
      {swaps.length === 0 ? (
        <p className="text-gray-500">You haven't created any swaps yet.</p>
      ) : (
        <ul className="space-y-4">
          {swaps.map((swap) => (
            <li
              key={swap._id}
              className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gradient-to-br from-purple-50 to-pink-50"
            >
              <p className="text-gray-800">
                ✍️ You offered <strong>{swap.requesterSkill}</strong> and want to learn{" "}
                <strong>{swap.recipientSkill}</strong> from{" "}
                <strong>{swap.recipientId?.name || "Unknown"}</strong> (
                {swap.recipientId?.email || "N/A"})
              </p>
              <p className="text-xs text-gray-400 mt-1">
                🕒 {new Date(swap.createdAt).toLocaleString()}
              </p>
              <p className="mt-2">
                🏷️ Status:{" "}
                <span
                  className={`font-semibold ${
                    swap.status === "accepted"
                      ? "text-green-600"
                      : swap.status === "rejected"
                      ? "text-red-500"
                      : "text-yellow-500"
                  }`}
                >
                  {swap.status}
                </span>
              </p>

              {swap.status === "pending" && (
                <button
                  className="mt-3 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={() => handleCancelSwap(swap._id)}
                >
                  ❌ Cancel Request
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MySwapsPage;
