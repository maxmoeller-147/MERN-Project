
import { useState } from "react";
import "../styles/Message.css";

export default function Message({
  message,
  isOwnMessage,
}) {
  const [failedImage, setFailedImage] = useState("");

  const username = message.username || "Unknown user";
  const initial = username.charAt(0).toUpperCase();

  const profilePic = message.profilePic;

  const avatarSource = profilePic
    ? profilePic.startsWith("/defaults/")
      ? profilePic
      : `http://localhost:3000/uploads/${profilePic}`
    : "";

  const showImage =
    avatarSource && failedImage !== avatarSource;

  return (
    <article
      className={`message-box ${
        isOwnMessage ? "message-box--own" : ""
      }`}
    >
      {!isOwnMessage && (
        <div className="message-avatar" aria-hidden="true">
          {showImage ? (
            <img
              src={avatarSource}
              alt=""
              onError={() => setFailedImage(avatarSource)}
            />
          ) : (
            <span>{initial}</span>
          )}
        </div>
      )}

      <div className="message-content">
        <span className="message-username">
          {isOwnMessage ? "You" : username}
        </span>

        <div className="message-bubble">
          {message.content}
        </div>
      </div>
    </article>
  );
}
