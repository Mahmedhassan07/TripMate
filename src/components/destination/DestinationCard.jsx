import { Link } from "react-router-dom";
import { memo } from "react";
import { useFavorites } from "../../context/FavoritesContext";
import "./DestinationCard.css";

function DestinationCard({ place }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(place.id);

  return (
    <div className="card">
      <img src={place.image} alt={place.name} className="card-image" />
      <h3>{place.name}</h3>
      <p>{place.country}</p>
      <p className="budget">Est. Budget: ${place.budget}</p>

      <div className="card-footer">
        <img
          src={favorited
            ? "https://cdn-icons-png.flaticon.com/512/2107/2107845.png"
            : "https://cdn-icons-png.flaticon.com/512/1077/1077035.png"
          }
          alt="favorite"
          width="20"
          height="20"
          onClick={() => toggleFavorite(place)}
          className="favorite-icon"
        />
        <Link to={`/destination/${place.id}`}>View Details</Link>
      </div>
    </div>
  );
}

export default memo(DestinationCard);