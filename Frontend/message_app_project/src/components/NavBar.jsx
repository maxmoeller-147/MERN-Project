
import { useLocation, NavLink } from "react-router-dom";
import { useState } from "react";
import { LogoutButton } from "./LogoutBttm";

const hideOnRoutes = ["/", "/users/login", "/users/register"];

const navigationLinks = [
  { label: "Home", path: "/home" },
  { label: "Profile", path: "/profiles" },
  { label: "Search", path: "/friends/search" },
  { label: "Friends", path: "/friends", end: true },
];

export function NavBar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  if (hideOnRoutes.includes(pathname)) {
    return null;
  }

  return (
    <div className="drop-container">
      <button
        type="button"
        className={`drop-button ${open ? "is-open" : ""}`}
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="navigation-menu"
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="navigation-menu"
        className={`drop-menu ${open ? "open" : ""}`}
        aria-label="Main navigation"
      >
        {navigationLinks.map(({ label, path, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}

        <div className="drop-menu-divider" />

        <LogoutButton />
      </nav>
    </div>
  );
}
