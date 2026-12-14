
import { useState } from "react";
import "../styles/ChatForm.css";

export default function ChatForm({
  socket,
  roomChatId,
  isConnected,
}) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const content = message.trim();

    if (!socket?.connected || !content) return;

    socket.emit("roomMessage", {
      roomId: roomChatId,
      msg: content,
    });

    setMessage("");
  };

  return (
    <div className="message-input-box">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          id="message"
          name="message"
          placeholder="Write a message..."
          aria-label="Write a message"
          autoComplete="off"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          type="submit"
          aria-label="Send message"
          disabled={!isConnected || !message.trim()}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
        </button>
      </form>
    </div>
  );
}
