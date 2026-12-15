
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import api from "../api";

import ChatForm from "../chatroom/ChatForm";
import UserJoiningRoom from "../chatroom/UserJoiningRoom";
import RoomMessages from "../chatroom/RoomMessages";

import "../styles/RoomChatPage.css";

export default function RoomChatPage() {
  const { roomChatId } = useParams();
  const navigate = useNavigate();

  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUsername, setCurrentUsername] = useState("");

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await api.get("/users/me");

        setCurrentUsername(response.data?.username || "");
      } catch (error) {
        console.error("Unable to load current user:", error);
      }
    };

    fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (!roomChatId) {
      navigate("/404");
      return;
    }

    const newSocket = io("http://localhost:3000", {
      withCredentials: true,
      autoConnect: false,
      transports: ["websocket"],
    });

    const handleConnect = () => {
      setIsConnected(true);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleConnectionError = (error) => {
      setIsConnected(false);
      console.error("Connection error:", error);
    };

    newSocket.on("connect", handleConnect);
    newSocket.on("disconnect", handleDisconnect);
    newSocket.on("connect_error", handleConnectionError);

    setSocket(newSocket);

    return () => {
      newSocket.off("connect", handleConnect);
      newSocket.off("disconnect", handleDisconnect);
      newSocket.off("connect_error", handleConnectionError);

      newSocket.disconnect();
    };
  }, [roomChatId, navigate]);

  return (
    <main className="chat-page">
      <section className="chat-shell">
        <header className="chat-header">
          <Link
            to="/home"
            className="chat-back-button"
            aria-label="Back to conversations"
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
              <path d="m12 19-7-7 7-7" />
              <path d="M5 12h14" />
            </svg>
          </Link>

          <div className="chat-header-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8
                8.5 8.5 0 0 1-7.6 4.7
                8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7
                a8.4 8.4 0 0 1-.9-3.8
                8.5 8.5 0 0 1 4.7-7.6
                8.4 8.4 0 0 1 3.8-.9h.5
                a8.5 8.5 0 0 1 8 8z"
              />
            </svg>
          </div>

          <div className="chat-header-details">
            <h1>Conversation</h1>

            <span
              className={`chat-connection-status ${
                isConnected ? "chat-connection-status--active" : ""
              }`}
              role="status"
            >
              <span className="chat-status-dot" />

              {isConnected ? "Connected" : "Connecting..."}
            </span>
          </div>
        </header>

        {socket ? (
          <>
            <RoomMessages
              socket={socket}
              currentUsername={currentUsername}
            />

            <UserJoiningRoom
              socket={socket}
              roomChatId={roomChatId}
            />

            <ChatForm
              socket={socket}
              roomChatId={roomChatId}
              isConnected={isConnected}
            />
          </>
        ) : (
          <div className="chat-loading" role="status">
            Connecting to conversation...
          </div>
        )}
      </section>
    </main>
  );
}
