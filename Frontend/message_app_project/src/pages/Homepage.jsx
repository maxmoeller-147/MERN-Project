
import { useEffect, useState } from "react";
import { RoomList } from "../components/RoomList";
import api from "../api";
import "../styles/HomePage.css";

export function Homepage() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchCurrentUser = async () => {
      try {
        const response = await api.get("/users/me");

        if (isActive) {
          setUsername(response.data?.username || "");
        }
      } catch (error) {
        console.error("Unable to load current user:", error);
      }
    };

    fetchCurrentUser();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main className="home-page">
      <div className="home-container">
        <header className="home-heading">
          <span className="home-label">
            YOUR WORKSPACE
          </span>

          <h1>
            Welcome back{username ? `, ${username}` : ""}.
          </h1>

          <p>
            Stay connected with the people that matter.
          </p>
        </header>

        <RoomList />
      </div>
    </main>
  );
}
