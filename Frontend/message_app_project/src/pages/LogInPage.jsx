import { useState } from "react";
import { Link } from "react-router-dom";
import UserLogInForm from "../components/UserLogInForm";
import "../styles/LogInPage.css";

export default function LogInPage() {
  const [error, setError] = useState("");

  return (
    <main className="login-page">
      <section className="SignInForm">
        <div className="login-heading">
          <span className="login-label">WELCOME BACK</span>

          <h1>Sign in</h1>

          <p>Enter your details to continue to BlahBlah!</p>
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <UserLogInForm setError={setError} />

        <div className="login-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/users/register">Create an account</Link>
          </p>

          <Link to="/" className="login-back">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
