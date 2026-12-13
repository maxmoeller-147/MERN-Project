
import { useContext } from "react";
import { RoomDataContext } from "../Contexts/RoomDataContext";
import { useNavigate } from "react-router-dom";

export function RoomList() {
  const roomsContext = useContext(RoomDataContext);
  const rooms = roomsContext?.rooms || [];
  const navigate = useNavigate();

  const onSubmit = (_id) => {
    navigate(`/rooms/${_id}`);
  };

  if (rooms.length === 0) {
    return <p>You are not in any groups yet.</p>;
  }

  return (
    <section className="rooms-list">
      {rooms.map((room) => (
        <div key={room._id}>
          <p>{room.name}</p>

          <button onClick={() => onSubmit(room._id)}>
            Go to room
          </button>
        </div>
      ))}
    </section>
  );
}
