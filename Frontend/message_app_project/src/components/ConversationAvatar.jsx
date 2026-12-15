
import { useState } from "react";
import "../styles/ConversationAvatar.css";

export default function ConversationAvatar({
  name = "",
  image,
  type,
  className = "",
}) {
  const [failedImage, setFailedImage] = useState("");

  const imageSource =
    typeof image === "string" && image
      ? image.startsWith("/defaults/")
        ? image
        : `http://localhost:3000/uploads/${image}`
      : "";

  const showImage =
    type === "DIRECT" &&
    imageSource &&
    failedImage !== imageSource;

  return (
    <div
      className={`shared-conversation-avatar ${className}`}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={imageSource}
          alt=""
          onError={() => setFailedImage(imageSource)}
        />
      ) : type === "DIRECT" ? (
        <span>
          {name.charAt(0).toUpperCase() || "?"}
        </span>
      ) : (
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
            a8.5 8.5 0 0 1 8 8v.5z"
          />
        </svg>
      )}
    </div>
  );
}
