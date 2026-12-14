
import { useState } from "react";
import api from "../api";

export function UserDisplay({
  username,
  userId,
  connectionStatus,
  onRequestSent,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const createConnection = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await api.post("/connection", {
        friendId: userId,
        connectionStatus: "PENDING",
      });

      if (response.data.error) {
        throw new Error("Connection request failed");
      }

      onRequestSent(userId);
    } catch (error) {
      setError("Unable to send request. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasConnection = Boolean(connectionStatus);

  const statusLabel =
    connectionStatus === "PENDING"
      ? "Pending"
      : "Connected";

  return (
    <article className="user-row">
      <div className="user-row-content">
        <div className="user-info">
          <div className="user-avatar" aria-hidden="true">
            {username.charAt(0).toUpperCase()}
          </div>

          <span className="user-name">{username}</span>
        </div>

        {hasConnection ? (
          <span className="user-status">
            {statusLabel}
          </span>
        ) : (
          <button
            type="button"
            className="user-connect-button"
            onClick={createConnection}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Connect"}
          </button>
        )}
      </div>

      {error && (
        <p className="user-error" role="alert">
          {error}
        </p>
      )}
    </article>
  );
}
