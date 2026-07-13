import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import "./Navbar.css";
import PlaneSwitch from "../common/PlaneSwitch";
import logo from "../../assets/logo_orange_transparent.png";

function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
<Link to="/explore" className="navbar-left" onClick={closeMenu}>
  <img src={logo} alt="Trip Mate" className="navbar-logo" />
  <span className="navbar-brand">TripMate</span>
</Link>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <div className="navbar-links">
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/explore" onClick={closeMenu}>Explore</NavLink>
          <NavLink to="/trip-planner" onClick={closeMenu}>Trip Planner</NavLink>
          <NavLink to="/favorites" onClick={closeMenu}>Favorites</NavLink>
          <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <NavLink to="/my-trips" onClick={closeMenu}>My Trips</NavLink>
        </div>

        <div className="navbar-right">
<PlaneSwitch checked={theme === "light"} onChange={toggleTheme} />

          {currentUser ? (
            <>
              <span className="navbar-greeting">Hi, {currentUser.name}</span>
              <button className="nav-btn login-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn login-btn" onClick={closeMenu}>Log in</Link>
              <Link to="/register" className="nav-btn register-btn" onClick={closeMenu}>Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;