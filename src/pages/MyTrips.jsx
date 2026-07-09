import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import useFetch from "../hooks/useFetch";
import "./MyTrips.css";

function MyTrips() {
  const [trips, setTrips] = useLocalStorage("trips", []);
  const { data: destinations } = useFetch("http://localhost:5000/destinations");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const getTripImage = (destinationName) => {
    const match = destinations.find(
      (d) => d.name.toLowerCase() === destinationName?.toLowerCase()
    );
    return match?.image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600";
  };

  const getDaysCount = (start, end) => {
    if (!start || !end) return null;
    const days = Math.ceil(
      (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)
    );
    return days > 0 ? days : null;
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this trip?");
    if (!confirmed) return;
    setTrips(trips.filter((trip) => trip.id !== id));
  };

  const startEdit = (trip) => {
    setEditingId(trip.id);
    setEditForm(trip);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    setTrips(trips.map((trip) => (trip.id === editingId ? editForm : trip)));
    setEditingId(null);
    setEditForm({});
  };

  if (trips.length === 0) {
    return (
      <div className="my-trips-empty">
        <h1>My Trips</h1>
        <p>No trips planned yet. Go to Trip Planner to add one!</p>
      </div>
    );
  }

  return (
    <div className="my-trips-container">
      

      <div className="trips-grid">
        {trips.map((trip) =>
          editingId === trip.id ? (
            <div key={trip.id} className="trip-card editing">
              <input
                name="destination"
                value={editForm.destination}
                onChange={handleEditChange}
                placeholder="Destination"
              />
              <div className="edit-row">
                <input
                  type="date"
                  name="departureDate"
                  value={editForm.departureDate}
                  onChange={handleEditChange}
                />
                <input
                  type="date"
                  name="returnDate"
                  value={editForm.returnDate}
                  onChange={handleEditChange}
                />
              </div>
              <div className="edit-row">
                <input
                  type="number"
                  name="travelers"
                  value={editForm.travelers}
                  onChange={handleEditChange}
                  placeholder="Travelers"
                />
                <input
                  type="number"
                  name="budget"
                  value={editForm.budget}
                  onChange={handleEditChange}
                  placeholder="Budget"
                />
              </div>
              <textarea
                name="notes"
                value={editForm.notes}
                onChange={handleEditChange}
                placeholder="Notes"
              />
              <textarea
                name="activities"
                value={editForm.activities}
                onChange={handleEditChange}
                placeholder="Activities"
              />

              <div className="trip-actions">
                <button className="save-btn" onClick={saveEdit}>Save</button>
                <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
              </div>
            </div>
          ) : (
            <div key={trip.id} className="trip-card">
              <div
                className="trip-banner"
                style={{ backgroundImage: `url(${getTripImage(trip.destination)})` }}
              >
                <div className="trip-banner-overlay">
                  <h2>{trip.destination}</h2>
                </div>
              </div>

              <div className="trip-body">
                <div className="trip-dates-row">
                  <span className="trip-date">
                    {trip.departureDate} → {trip.returnDate}
                  </span>
                  {getDaysCount(trip.departureDate, trip.returnDate) && (
                    <span className="trip-days-badge">
                      {getDaysCount(trip.departureDate, trip.returnDate)} days
                    </span>
                  )}
                </div>

                <div className="trip-stats">
                  <div className="trip-stat">
                    <span className="stat-label">Travelers</span>
                    <span className="stat-value">{trip.travelers}</span>
                  </div>
                  <div className="trip-stat">
                    <span className="stat-label">Budget</span>
                    <span className="stat-value">${trip.budget}</span>
                  </div>
                </div>

                {trip.activities && (
                  <div className="trip-tags">
                    {trip.activities.split(",").map((activity, i) => (
                      <span key={i} className="trip-tag">
                        {activity.trim()}
                      </span>
                    ))}
                  </div>
                )}

                {trip.notes && <p className="trip-notes">📝 {trip.notes}</p>}

                <div className="trip-actions">
                  <button className="edit-btn" onClick={() => startEdit(trip)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(trip.id)}>Delete</button>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default MyTrips;