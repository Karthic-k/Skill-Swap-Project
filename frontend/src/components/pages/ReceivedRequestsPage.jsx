import React, { useEffect, useState } from "react";

const ReceivedRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRequests = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/swaps/received", {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`Error fetching requests: ${res.statusText}`);
      }

      const data = await res.json();
      setRequests(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load received requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdateStatus = async (swapId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/swaps/${swapId}/status`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      fetchRequests();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-center text-gray-600">Loading requests...</p>;

  if (error) return <p className="text-center text-red-600">❌ {error}</p>;

  return (
    <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 mt-4">
      <h3 className="text-xl font-semibold text-purple-700 mb-4">📥 Received Swap Requests</h3>
      {requests.length === 0 ? (
        <p className="text-gray-500">No one has requested a swap from you yet.</p>
      ) : (
        <ul className="space-y-4">
          {requests.map((swap) => (
            <li
              key={swap._id}
              className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gradient-to-br from-pink-50 to-purple-50"
            >
              <p className="text-gray-800">
                <strong>{swap?.requesterId?.name || "Unknown"}</strong> (
                {swap?.requesterId?.email || "N/A"}) wants to learn{" "}
                <strong>{swap?.recipientSkill}</strong> from you, offering{" "}
                <strong>{swap?.requesterSkill || "N/A"}</strong>.
              </p>
              <p className="text-xs text-gray-400 mt-1">
                🕒 {new Date(swap.createdAt).toLocaleString()}
              </p>

              <p className="mt-2">
                Status: <strong>{swap.status}</strong>
              </p>

              {swap.status === "pending" && (
                <div className="space-x-2 mt-2">
                  <button
                    className="bg-green-500 text-white px-3 py-1 rounded"
                    onClick={() => handleUpdateStatus(swap._id, "accepted")}
                  >
                    Accept
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => handleUpdateStatus(swap._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReceivedRequestsPage;
