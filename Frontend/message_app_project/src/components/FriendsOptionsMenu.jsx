
import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";

export function FriendOptionsMenu({ friend, onClose }) {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleUnfriend = async () => {
    const confirmed = window.confirm(
      "Do you want to remove this connection?"
    );

    if (!confirmed) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await api.delete(
        `/connection/${friend.connectionId}`
      );

      if (response.data?.error) {
        throw new Error("Unable to remove connection");
      }

      onClose();
      window.location.reload();
    } catch (error) {
      setError("Unable to remove connection. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const joinRoom = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const response = await api.post("rooms", {
        name: "New Room Chat",
        participants: [friend._id],
        type: "DIRECT",
      });

      if (!response.data?._id || response.data?.error) {
        throw new Error("Unable to open conversation");
      }

      onClose();
      navigate(`/rooms/${response.data._id}`);
    } catch (error) {
      setError("Unable to open conversation. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="drop-options">
      <button
        type="button"
        disabled={isSubmitting}
        onClick={() => navigate(`/profiles/${friend._id}`)}
      >
        View profile
      </button>

      <button
        type="button"
        disabled={isSubmitting}
        onClick={joinRoom}
      >
        Send message
      </button>

      <button
        type="button"
        className="friend-remove-button"
        disabled={isSubmitting}
        onClick={handleUnfriend}
      >
        Remove connection
      </button>

      {isSubmitting && (
        <p className="friend-action-feedback" role="status">
          Please wait...
        </p>
      )}

      {error && (
        <p className="friend-action-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}




