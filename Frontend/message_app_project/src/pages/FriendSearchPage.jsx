
import { useContext, useEffect, useState } from "react";
import api from "../api";
import { UserDisplay } from "../components/UsersDisplay";
import { FriendDataContext } from "../Contexts/FriendDataContext";
import "../styles/FriendsSearchPage.css";

export default function FriendSearchPage() {
  const [allOtherUsers, setAllOtherUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [sentRequests, setSentRequests] = useState([]);

  const { friends = [] } = useContext(FriendDataContext);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        setAllOtherUsers(response.data);
      } catch (error) {
        setError("Unable to load users. Please try again.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = allOtherUsers.filter((user) =>
    user.username
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  const handleRequestSent = (userId) => {
    setSentRequests((previous) => [...previous, userId]);
  };

  return (
    <main className="main-search">
      <div className="search-friends">
        <header className="search-heading">
          <span className="search-label">YOUR COMMUNITY</span>

          <h1>Discover people</h1>

          <p>Find new friends and start a conversation.</p>
        </header>

        <div className="search-input-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>

          <input
            type="search"
            placeholder="Search by username..."
            aria-label="Search by username"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {isLoading ? (
          <p className="search-feedback" role="status">
            Loading people...
          </p>
        ) : error ? (
          <p className="search-feedback search-error" role="alert">
            {error}
          </p>
        ) : (
          <>
            <p className="search-results-count" aria-live="polite">
              {filteredUsers.length}{" "}
              {filteredUsers.length === 1 ? "person" : "people"} found
            </p>

            <section
              className="search-results"
              aria-label="Search results"
            >
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const connection = friends.find(
                    (friend) => friend._id === user.userId
                  );

                  const connectionStatus =
                    connection?.connectionStatus ??
                    (sentRequests.includes(user.userId)
                      ? "PENDING"
                      : null);

                  return (
                    <UserDisplay
                      key={user.userId}
                      username={user.username}
                      userId={user.userId}
                      connectionStatus={connectionStatus}
                      onRequestSent={handleRequestSent}
                    />
                  );
                })
              ) : (
                <p className="search-feedback">
                  No people found.
                </p>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
