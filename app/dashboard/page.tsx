"use client";
import { useEffect, useState, useRef } from "react";

const DashboardPage = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{ user: string; text: string }[]>(
    []
  );
  const [username, setUsername] = useState("");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (socketRef.current) return;

    const socket = new WebSocket(
      "wss://s15421.blr1.piesocket.com/v3/1?api_key=rtYDDQB3m3OQ1iA7nrp6g3V7QXxvrT3C4Dddix0J&notify_self=0"
    );
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("✅ Connected to PieSocket");
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.message && data.user) {
          setMessages((prev) => [
            ...prev,
            { user: data.user, text: data.message },
          ]);
        }
      } catch (err) {
        console.error("Invalid message:", event.data);
      }
    };

    socket.onclose = () => {
      console.log("🔒 Socket closed");
    };

    return () => socket.close();
  }, []);

  useEffect(() => {
    const storedUsername = sessionStorage.getItem("username") ?? "";
    setUsername(storedUsername);
  }, []);

  const handleSend = () => {
    if (!message.trim() || !socketRef.current) return;

    const msgData = {
      user: username || "Anonymous",
      text: message,
    };

    socketRef.current.send(JSON.stringify({ user: msgData.user, message }));

    setMessages((prev) => [...prev, msgData]);
    setMessage("");
  };

  return (
    <div className="flex flex-col min-h-screen w-xl mx-auto">
      <h1 className="text-center font-bold text-2xl mt-4">{username} Chat</h1>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.map((msg, index) => {
          const isMine = msg.user === username;
          return (
            <div
              key={index}
              className={`flex mb-2 ${
                isMine ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-2 rounded-lg max-w-xs ${
                  isMine
                    ? "bg-[#800000] text-white"
                    : "bg-[#FFBBBB] text-gray-800"
                }`}
              >
                {!isMine && <i className="text-[10px]">{msg.user}</i>}
                <div>{msg.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-white border-t flex items-center gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 focus:outline-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white px-4 py-2 rounded-full cursor-pointer"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
