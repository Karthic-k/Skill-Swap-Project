import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ScheduleSessionPage = () => {
  const { swapId } = useParams();
  const navigate = useNavigate();

  const [swap, setSwap] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchSwap = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/swaps/${swapId}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch swap");
      const data = await res.json();
      setSwap(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSwap();
  }, [swapId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`http://localhost:5000/api/swaps/${swapId}/session`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ date, time, note }),
      });

      if (!res.ok) throw new Error("Failed to schedule session");

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading swap details...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="max-w-xl mx-auto p-6 mt-10 bg-white rounded-xl shadow-lg bg-opacity-90">
      <h2 className="text-2xl font-bold mb-4 text-purple-700">📅 Schedule a Session</h2>

      <p className="mb-2 text-gray-700">
        You're scheduling a session with: <strong>{swap.requesterId?.name}</strong>
      </p>
      <p className="mb-4 text-gray-600">
        Topic: <strong>{swap.recipientSkill}</strong>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Select Date:</label>
          <input
            type="date"
            className="w-full px-3 py-2 border rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Select Time:</label>
          <input
            type="time"
            className="w-full px-3 py-2 border rounded-lg"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Notes (optional):</label>
          <textarea
            rows="3"
            className="w-full px-3 py-2 border rounded-lg"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
        >
          {submitting ? "Scheduling..." : "Schedule Session"}
        </button>
      </form>
    </div>
  );
};

export default ScheduleSessionPage;
