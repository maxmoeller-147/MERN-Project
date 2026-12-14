
import { useEffect, useRef, useState } from "react";
import Message from "./Message";

export default function RoomMessages({
  socket,
  currentUsername,
}) {
  const [loadedMessages, setLoadedMessages] = useState([]);
  const messagesRef = useRef(null);
  const shouldScrollRef = useRef(true);

  useEffect(() => {
    const handleRoomMessage = (message) => {
      setLoadedMessages((previous) => [
        ...previous,
        message,
      ]);
    };

    const handleRestore = (messageHistory) => {
      shouldScrollRef.current = true;
      setLoadedMessages(messageHistory);
    };

    socket.on("roomMessage", handleRoomMessage);
    socket.on("restoreChatHistory", handleRestore);

    return () => {
      socket.off("roomMessage", handleRoomMessage);
      socket.off("restoreChatHistory", handleRestore);
    };
  }, [socket]);

  useEffect(() => {
    const container = messagesRef.current;

    if (container && shouldScrollRef.current) {
      container.scrollTop = container.scrollHeight;
    }
  }, [loadedMessages]);

  const handleScroll = () => {
    const container = messagesRef.current;

    if (!container) return;

    const distanceFromBottom =
      container.scrollHeight -
      container.scrollTop -
      container.clientHeight;

    shouldScrollRef.current = distanceFromBottom < 100;
  };

  return (
    <div
      className="message-container"
      ref={messagesRef}
      onScroll={handleScroll}
      role="log"
      aria-label="Conversation messages"
      aria-live="polite"
    >
      {loadedMessages.length === 0 ? (
        <div className="chat-empty">
          <h2>Start a conversation</h2>

          <p>
            Say hello and send your first message.
          </p>
        </div>
      ) : (
        <>
          <p className="chat-history-label">
            Beginning of conversation
          </p>

          {loadedMessages.map((message, index) => (
            <Message
              key={message._id || index}
              message={message}
              isOwnMessage={
                Boolean(currentUsername) &&
                message.username === currentUsername
              }
            />
          ))}
        </>
      )}
    </div>
  );
}
