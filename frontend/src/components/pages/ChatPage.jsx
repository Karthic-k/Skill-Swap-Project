import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Chat Section */}
      <div className="bg-white shadow-lg rounded-xl p-4 flex flex-col">
        <h2 className="text-xl font-bold text-indigo-600 mb-4">💬 Chat Room</h2>
        <div className="flex-1 overflow-y-auto space-y-2 mb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-indigo-100 px-4 py-2 rounded-md shadow-md w-fit max-w-[75%]"
            >
              {msg.text}
            </div>
          ))}
        </div>
        <form
          onSubmit={handleSend}
          className="flex gap-2 border-t pt-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-md border border-gray-300"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Send
          </button>
        </form>
      </div>

      {/* Live Session Section */}
      <div className="bg-white shadow-lg rounded-xl p-4">
        <h2 className="text-xl font-bold text-purple-600 mb-4">📡 Live Session</h2>
        <div className="aspect-w-16 aspect-h-9">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Live Session"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full rounded-lg border"
          ></iframe>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Join a live workshop or host your own session to share skills in real time.
        </p>
      </div>
    </div>
  );
};

export default ChatPage;
