
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/ProfilePage.css";
import "../styles/ProfileEditPage.css";

export default function ProfileEditPage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    username: "",
    email: "",
    image: "",
    description: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profiles");

        if (response.data?.error) {
          throw new Error("Unable to load profile");
        }

        setProfile({
          username: response.data?.username || "",
          email: response.data?.email || "",
          image: response.data?.image || "",
          description: response.data?.description || "",
        });
      } catch (error) {
        setLoadError("Unable to load your profile.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    if (!selectedImage) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(selectedImage);

    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [selectedImage]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    setError("");

    if (!file) {
      setSelectedImage(null);
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPEG or PNG image.");
      setSelectedImage(null);
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
  };

  const handleDescriptionChange = (e) => {
    setProfile((previous) => ({
      ...previous,
      description: e.target.value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setIsSaving(true);
    setError("");

    try {
      const response = await api.patch(
        "/profiles/edit",
        {
          image: selectedImage || profile.image || "",
          description: profile.description,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data?.error) {
        throw new Error("Unable to save profile");
      }

      navigate("/profiles");
    } catch (error) {
      setError("Unable to save your profile. Please try again.");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const avatarSource =
    imagePreview ||
    (profile.image
      ? `http://localhost:3000/uploads/${profile.image}`
      : "");

  return (
    <main className="main-profile">
      <div className="profile-container">
        <header className="profile-heading">
          <span className="profile-label">
            YOUR ACCOUNT
          </span>

          <h1>Edit profile</h1>

          <p>Update your photo and personal information.</p>
        </header>

        {isLoading ? (
          <p className="profile-feedback" role="status">
            Loading profile...
          </p>
        ) : loadError ? (
          <p className="profile-feedback profile-error" role="alert">
            {loadError}
          </p>
        ) : (
          <section className="profile-card edit-profile">
            <form onSubmit={handleSave}>
              <div className="profile-image-field">
                <div className="profile-avatar">
                  {avatarSource ? (
                    <img
                      src={avatarSource}
                      alt="Profile preview"
                    />
                  ) : (
                    <span aria-hidden="true">
                      {profile.username.charAt(0).toUpperCase() || "?"}
                    </span>
                  )}
                </div>

                <label htmlFor="avatar">
                  Profile image
                </label>

                <input
                  type="file"
                  id="avatar"
                  name="image"
                  accept="image/jpeg,image/png"
                  onChange={handleImageChange}
                  disabled={isSaving}
                />

                <p className="profile-field-hint">
                  Supported formats: JPEG and PNG.
                </p>
              </div>

              <div className="profile-field">
                <label htmlFor="username">Username</label>

                <input
                  type="text"
                  id="username"
                  value={profile.username}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label htmlFor="email">Email</label>

                <input
                  type="email"
                  id="email"
                  value={profile.email}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label htmlFor="description">About me</label>

                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  placeholder="Tell us a little about yourself..."
                  value={profile.description}
                  onChange={handleDescriptionChange}
                  disabled={isSaving}
                />
              </div>

              {error && (
                <p className="profile-form-error" role="alert">
                  {error}
                </p>
              )}

              <div className="profile-form-actions">
                <button
                  type="submit"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : "Save changes"}
                </button>

                <Link
                  to="/profiles"
                  className="profile-cancel-button"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}
