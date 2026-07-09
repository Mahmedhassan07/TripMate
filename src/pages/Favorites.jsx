import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/destination/DestinationCard";
import "./Favorites.css";

function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Favorites</h1>
        <p>No favorites yet. Go explore and tap the heart on a destination!</p>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="cards-grid">
        {favorites.map((place) => (
          <DestinationCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;