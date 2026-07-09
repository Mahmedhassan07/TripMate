import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>TripMate</h3>
          <p>Your all-in-one travel planning companion.</p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/trip-planner">Trip Planner</Link>
          <Link to="/favorites">Favorites</Link>
        </div>

        <div className="footer-links">
          <h4>Account</h4>
          <Link to="/profile">Profile</Link>
          <Link to="/my-trips">My Trips</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Sign Up</Link>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:support@tripmate.com">support@tripmate.com</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} TripMate. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;