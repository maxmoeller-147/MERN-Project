
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FriendUser } from "./FriendUser";
import { FriendDataContext } from "../Contexts/FriendDataContext";

export function FriendList() {
  const friendsContext = useContext(FriendDataContext);
  const friends = friendsContext?.friends || [];

  const [openFriendId, setOpenFriendId] = useState(null);

  const toggleOptions = (friendId) => {
    setOpenFriendId((previous) =>
      previous === friendId ? null : friendId
    );
  };

  if (friends.length === 0) {
    return (
      <div className="friends-empty">
        <h2>No connections yet</h2>

        <p>
          Find new people and start building your community.
        </p>

        <Link
          to="/friends/search"
          className="find-friends-button"
        >
          Discover people
        </Link>
      </div>
    );
  }

  return (
    <section
      className="friends-list"
      aria-label="Your connections"
    >
      <p className="friends-count">
        {friends.length}{" "}
        {friends.length === 1 ? "connection" : "connections"}
      </p>

      {friends.map((friend) => (
        <FriendUser
          key={friend.connectionId}
          friend={friend}
          isOpen={openFriendId === friend.connectionId}
          onToggle={() => toggleOptions(friend.connectionId)}
          onClose={() => setOpenFriendId(null)}
        />
      ))}
    </section>
  );
}
