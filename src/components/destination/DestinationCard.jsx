import { Link } from "react-router-dom";
import { memo } from "react";
import { useFavorites } from "../../context/FavoritesContext";
import "./DestinationCard.css";

function DestinationCard({ place }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(place.id);

  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img src={place.image} alt={place.name} className="card-image" />

        <div className="location-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="#ff5722">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
          </svg>
          <span>{place.city || place.name}, {place.country}</span>
        </div>
      </div>

      <div className="card-body">
        <h3>{place.name}</h3>
        <p className="card-description">{place.description}</p>

        <div className="card-divider"></div>

        <div className="card-price-row">
          <div>
            <span className="price-label">Starting From</span>
            <p className="price-value">${place.budget}</p>
          </div>

          <div className="card-actions">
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
            <Link to={`/destination/${place.id}`} className="view-details-btn">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(DestinationCard);