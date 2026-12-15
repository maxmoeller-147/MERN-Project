
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { RoomDataContext } from "../Contexts/RoomDataContext";

export function RoomList() {
  const { rooms, isLoading, error } = useContext(RoomDataContext);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = rooms.filter((room) =>
    (room.name || "Conversation")
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  return (
    <section
      className="conversations-card"
      aria-labelledby="conversations-title"
    >
      <header className="conversations-header">
        <div>
          <h2 id="conversations-title">Messages</h2>

          <p>
            {isLoading || error
              ? "Your conversations"
              : `${rooms.length} ${
                  rooms.length === 1
                    ? "conversation"
                    : "conversations"
                }`}
          </p>
        </div>

        <Link to="/friends" className="new-chat-button">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>

          New chat
        </Link>
      </header>

      <div className="conversation-search">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="search"
          placeholder="Search conversations..."
          aria-label="Search conversations"
          value={searchQuery}
          onChange={(event) =>
            setSearchQuery(event.target.value)
          }
        />
      </div>

      {isLoading ? (
        <div className="conversations-feedback" role="status">
          Loading conversations...
        </div>
      ) : error ? (
        <div className="conversations-feedback" role="alert">
          {error}
        </div>
      ) : rooms.length === 0 ? (
        <div className="conversations-empty">
          <div className="conversations-empty-icon">
            <ChatIcon />
          </div>

          <h3>No conversations yet</h3>

          <p>
            Find your friends and start your first conversation.
          </p>

          <Link to="/friends/search" className="new-chat-button">
            Find friends
          </Link>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="conversations-empty">
          <h3>No matching conversations</h3>
          <p>Try searching for a different name.</p>

          <button
            type="button"
            className="clear-search-button"
            onClick={() => setSearchQuery("")}
          >
            Clear search
          </button>
        </div>
      ) : (
        <ul className="rooms-list">
          {filteredRooms.map((room) => (
            <li key={room._id}>
              <Link
                to={`/rooms/${room._id}`}
                className="conversation-item"
              >
                <div className="conversation-avatar" aria-hidden="true">
                  {room.type === "DIRECT" ? (
                    <span>
                      {room.name?.charAt(0).toUpperCase() || "?"}
                    </span>
                  ) : (
                    <ChatIcon />
                  )}
                </div>

                <div className="conversation-details">
                  <h3>{room.name || "Conversation"}</h3>

                  <p>
                    {room.type === "DIRECT"
                      ? "Direct conversation"
                      : room.type === "GROUP"
                        ? "Group conversation"
                        : "Conversation"}
                  </p>
                </div>

                <svg
                  className="conversation-arrow"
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
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ChatIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8
        8.5 8.5 0 0 1-7.6 4.7
        8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7
        a8.4 8.4 0 0 1-.9-3.8
        8.5 8.5 0 0 1 4.7-7.6
        8.4 8.4 0 0 1 3.8-.9h.5
        a8.5 8.5 0 0 1 8 8v.5z"
      />
    </svg>
  );
}
