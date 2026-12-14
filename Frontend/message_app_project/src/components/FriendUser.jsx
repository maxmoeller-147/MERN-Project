
import { FriendOptionsMenu } from "./FriendsOptionsMenu";

export function FriendUser({
  friend,
  isOpen,
  onToggle,
  onClose,
}) {
  const status = friend.connectionStatus || "UNKNOWN";
  const isPending = status === "PENDING";

  const statusLabel =
    status.charAt(0).toUpperCase() +
    status.slice(1).toLowerCase();

  return (
    <article className="friend-row">
      <div className="friend-row-content">
        <div className="friend-info">
          <div
            className="friend-avatar"
            aria-hidden="true"
          >
            {friend.username.charAt(0).toUpperCase()}
          </div>

          <div className="friend-details">
            <span className="friend-name">
              {friend.username}
            </span>

            <span
              className={`friend-status ${
                isPending ? "friend-status--pending" : ""
              }`}
            >
              <span
                className="friend-status-dot"
                aria-hidden="true"
              />

              {statusLabel}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="friend-options"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={`Options for ${friend.username}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <FriendOptionsMenu
          friend={friend}
          onClose={onClose}
        />
      )}
    </article>
  );
}
