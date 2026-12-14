
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UserJoiningRoom({
  socket,
  roomChatId,
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleConnect = () => {
      socket.emit("joinRoom", roomChatId);
    };

    const handleForceDisconnect = (reason) => {
      alert(reason);
      navigate("/404");
    };

    socket.on("connect", handleConnect);
    socket.on("forceDisconnect", handleForceDisconnect);

    if (socket.connected) {
      handleConnect();
    } else {
      socket.connect();
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("forceDisconnect", handleForceDisconnect);
    };
  }, [socket, roomChatId, navigate]);

  return null;
}
