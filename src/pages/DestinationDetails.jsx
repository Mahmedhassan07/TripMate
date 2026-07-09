import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import "./DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();
  const { data: destination, loading, error } = useFetch(
    `http://localhost:5000/destinations/${id}`
  );

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading destination...</h2>;
  }

  if (error || !destination) {
    return <h2 style={{ padding: "20px" }}>Destination not found</h2>;
  }

  const mapQuery = encodeURIComponent(
    `${destination.city || destination.name}, ${destination.country}`
  );

  return (
    <div className="details-split">
      <div className="details-left">
        <div
          className="details-image-half"
          style={{ backgroundImage: `url(${destination.image})` }}
        ></div>

        <div className="details-info">
          <h1>{destination.name}</h1>
          <h3>{destination.country}</h3>

          <p className="details-description">{destination.description}</p>

          <div className="details-meta">
            <div className="meta-item">
              <span className="meta-label">Estimated Budget</span>
              <span className="meta-value">${destination.budget}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Best Time to Visit</span>
              <span className="meta-value">{destination.bestTimeToVisit}</span>
            </div>
          </div>

          {destination.attractions && (
            <>
              <h3>Popular Attractions</h3>
              <ul className="attractions-list">
                {destination.attractions.map((attraction, index) => (
                  <li key={index}>{attraction}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="details-right">
        <iframe
          title="destination-map"
          className="details-map"
          src={`https://maps.google.com/maps?q=${mapQuery}&z=12&output=embed`}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default DestinationDetails;
