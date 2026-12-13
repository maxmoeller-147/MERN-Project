
import { Link } from "react-router-dom";
import logo from "../assets/Logo.App.png";
import "../styles/WelcomePage.css";

export function WelcomePage() {
  return (
    <main className="welcome-container">
      <div className="welcome-image-section">
        <img src={logo} alt="BlahBlah! logo" />
      </div>

      <section className="welcome-section">
        <span className="welcome-label">
          CONNECT. CHAT. STAY CLOSE.
        </span>

        <h1>Good conversations start here.</h1>

        <p className="welcome-description">
          Connect with friends, meet new people and stay in touch.
          All in one place.
        </p>

        <div className="welcome-actions">
          <Link
            to="/users/login"
            className="welcome-button welcome-button--primary"
          >
            Sign In
          </Link>

          <Link
            to="/users/register"
            className="welcome-button welcome-button--secondary"
          >
            Create an Account
          </Link>
        </div>

        <p className="welcome-footer">
          Your next conversation is just a click away.
        </p>
      </section>
    </main>
  );
}
