import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import "./Navbar.css";
import logo from "../../assets/logo_orange_transparent.png";
function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Trip Mate" className="navbar-logo" />
        <span className="navbar-brand">TripMate</span>
      </div>

      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/trip-planner">Trip Planner</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/my-trips">My Trips</NavLink>
      </div>

      <div className="navbar-right">
<button
  className={`theme-switch ${theme === "dark" ? "dark" : ""}`}
  onClick={toggleTheme}
  aria-label="Toggle theme"
>
  <span className="switch-circle">
    {theme === "light" ? "☀️" : "🌙"}
  </span>
</button>

        {currentUser ? (
          <>
            <span className="navbar-greeting">Hi, {currentUser.name}</span>
            <button className="nav-btn login-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn login-btn">Log in</Link>
            <Link to="/register" className="nav-btn register-btn">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;