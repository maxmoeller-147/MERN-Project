
import { useState } from "react";
import { Link } from "react-router-dom";
import UserRegisterForm from "../components/UserRegisterForm";
import "../styles/LogInPage.css";

export default function Register() {
  const [error, setError] = useState("");

  return (
    <main className="login-page">
      <section className="SignInForm">
        <div className="login-heading">
          <span className="login-label">
            JOIN THE CONVERSATION
          </span>

          <h1>Create an account</h1>

          <p>Get started and connect with your friends.</p>
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <UserRegisterForm setError={setError} />

        <div className="login-footer">
          <p>
            Already have an account?{" "}
            <Link to="/users/login">Sign in</Link>
          </p>

          <Link to="/" className="login-back">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
