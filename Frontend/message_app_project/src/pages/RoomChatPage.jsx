
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import api from "../api";

import ChatForm from "../chatroom/ChatForm";
import UserJoiningRoom from "../chatroom/UserJoiningRoom";
import RoomMessages from "../chatroom/RoomMessages";
import ConversationAvatar from "../components/ConversationAvatar";

import "../styles/RoomChatPage.css";

export default function RoomChatPage() {
  const { roomChatId } = useParams();
  const navigate = useNavigate();

  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUsername, setCurrentUsername] = useState("");
  const [conversation, setConversation] = useState(null);

  // Fetch the authenticated user
  useEffect(() => {
    let isActive = true;

    const fetchCurrentUser = async () => {
      try {
        const response = await api.get("/users/me");

        if (isActive) {
          setCurrentUsername(response.data?.username || "");
        }
      } catch (error) {
        console.error("Unable to load current user:", error);
      }
    };

    fetchCurrentUser();

    return () => {
      isActive = false;
    };
  }, []);

  // Fetch conversation details
  useEffect(() => {
    let isActive = true;

    setConversation(null);

    const fetchConversation = async () => {
      try {
        const response = await api.get("/rooms");

        if (!Array.isArray(response.data)) {
          throw new Error("Invalid room list");
        }

        const currentRoom = response.data.find(
          (room) => String(room._id) === String(roomChatId)
        );

        if (isActive) {
          setConversation(currentRoom || null);
        }
      } catch (error) {
        console.error("Unable to load conversation:", error);
      }
    };

    if (roomChatId) {
      fetchConversation();
    }

    return () => {
      isActive = false;
    };
  }, [roomChatId]);

  // Initialize the socket connection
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

        {/* Conversation header */}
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

          <ConversationAvatar
            name={conversation?.name}
            image={conversation?.image}
            type={conversation?.type}
          />

          <div className="chat-header-details">
            <h1>
              {conversation?.name || "Conversation"}
            </h1>

            <span
              className={`chat-connection-status ${
                isConnected
                  ? "chat-connection-status--active"
                  : ""
              }`}
              role="status"
            >
              <span className="chat-status-dot" />

              {isConnected ? "Connected" : "Connecting..."}
            </span>
          </div>
        </header>

        {/* Conversation messages and composer */}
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
