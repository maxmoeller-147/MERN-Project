
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function UserRegisterForm({ setError }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post(
        "http://localhost:3000/users/register",
        {
          username,
          email,
          password,
        }
      );

      if (response.data.error) {
        const errorResults = response.data.error;

        if (typeof errorResults === "string") {
          const formattedError = errorResults
            .replace("ValidationError:", "")
            .replace("password:", "")
            .replace("MongooseError:", "")
            .split(",");

          setError(formattedError[0].trim());
        } else {
          throw new Error("Invalid server response");
        }
      } else {
        navigate("/home");
      }
    } catch (error) {
      setError("An unexpected error occurred. Please try again.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="email">Email</label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="username">Username</label>

        <input
          type="text"
          id="username"
          name="username"
          placeholder="Choose a username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>

        <input
          type="password"
          id="password"
          name="password"
          placeholder="Create a password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit">Create an Account</button>
    </form>
  );
}
