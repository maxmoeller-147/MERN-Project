
import { Link } from "react-router-dom";
import { FriendList } from "../components/FriendsList";
import "../styles/FriendsPage.css";

export function FriendsPage() {
  return (
    <main className="friends-main">
      <div className="friends-container">
        <header className="friends-heading">
          <span className="friends-label">
            YOUR COMMUNITY
          </span>

          <h1>Your friends</h1>

          <p>
            Manage your connections and stay in touch.
          </p>
        </header>

        <div className="friends-toolbar">
          <h2>Connections</h2>

          <Link
            to="/friends/search"
            className="find-friends-button"
          >
            Find friends
          </Link>
        </div>

        <FriendList />
      </div>
    </main>
  );
}
