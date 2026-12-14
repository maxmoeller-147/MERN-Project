
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import "../styles/ProfilePage.css";

export default function ProfilePage() {
  const { userId = "" } = useParams();
  const isOwnProfile = !userId;

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchProfile = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await api.get(`profiles/${userId}`);

        if (response.data?.error) {
          throw new Error("Profile not found");
        }

        if (isActive) {
          setProfile(response.data);
        }
      } catch (error) {
        if (isActive) {
          setError("Unable to load this profile.");
        }

        console.error(error);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isActive = false;
    };
  }, [userId]);

  return (
    <main className="main-profile">
      <div className="profile-container">
        <header className="profile-heading">
          <span className="profile-label">
            {isOwnProfile ? "YOUR ACCOUNT" : "YOUR COMMUNITY"}
          </span>

          <h1>
            {isOwnProfile ? "My profile" : "User profile"}
          </h1>

          <p>
            {isOwnProfile
              ? "Manage your personal information."
              : "Get to know this member of the community."}
          </p>
        </header>

        {isLoading ? (
          <p className="profile-feedback" role="status">
            Loading profile...
          </p>
        ) : error ? (
          <p className="profile-feedback profile-error" role="alert">
            {error}
          </p>
        ) : profile && (
          <article className="profile-card">
            <div className="profile-identity">
              <div className="profile-avatar">
                {profile.image ? (
                  <img
                    src={`http://localhost:3000/uploads/${profile.image}`}
                    alt={`${profile.username}'s profile`}
                  />
                ) : (
                  <span aria-hidden="true">
                    {profile.username?.charAt(0).toUpperCase() || "?"}
                  </span>
                )}
              </div>

              <h2>{profile.username}</h2>

              {isOwnProfile && profile.email && (
                <p className="profile-email">
                  {profile.email}
                </p>
              )}
            </div>

            <section className="user-description">
              <h3>About me</h3>

              <p>
                {profile.description?.trim() ||
                  "No bio added yet."}
              </p>
            </section>

            {isOwnProfile && (
              <Link
                to="/profiles/edit"
                className="profile-edit-button"
              >
                Edit profile
              </Link>
            )}
          </article>
        )}
      </div>
    </main>
  );
}
