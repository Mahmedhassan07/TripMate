import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-hero">
      <h1 className="home-title">
        One app for all your travel planning needs
      </h1>
      <p className="home-subtitle">
        Create detailed itineraries, explore destinations, and manage
        your bookings seamlessly — all in one place.
      </p>
      <Link to="/trip-planner" className="home-cta-btn">
              Start Planning 
      </Link>
      <Link to="/Explore" className="explore-cta-btn">Explore</Link>
    </div>
  );
}

export default Home;