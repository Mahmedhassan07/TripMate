import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useTrips } from "../context/TripsContext";
import Toast from "../components/common/Toast";
import "./TripPlanner.css";

function TripPlanner() {
  const { addTrip } = useTrips();
  const [trips, setTrips] = useLocalStorage("trips", []);
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    destination: "",
    departureDate: "",
    returnDate: "",
    travelers: 1,
    budget: "",
    notes: "",
    activities: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.destination || !form.departureDate || !form.returnDate) {
      setToast({ message: "Please fill destination, departure and return date.", type: "error" });
      return;
    }

    const newTrip = {
      id: Date.now(),
      ...form,
    };

    addTrip(newTrip);

    setForm({
      destination: "",
      departureDate: "",
      returnDate: "",
      travelers: 1,
      budget: "",
      notes: "",
      activities: "",
    });

    setToast({ message: "Trip added! Check My Trips page.", type: "success" });
  };

  return (
    <div className="trip-planner-container">
      <h1>Your next take off awaits</h1>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="trip-form-card">
        <div className="trip-form-row">
          <div className="field-box">
            <label>Destination</label>
            <input
              type="text"
              name="destination"
              value={form.destination}
              onChange={handleChange}
              placeholder="e.g. Paris"
            />
          </div>

          <div className="field-box">
            <label>Departure</label>
            <input
              type="date"
              name="departureDate"
              value={form.departureDate}
              onChange={handleChange}
            />
          </div>

          <div className="field-box">
            <label>Return</label>
            <input
              type="date"
              name="returnDate"
              value={form.returnDate}
              onChange={handleChange}
            />
          </div>

          <div className="field-box">
            <label>Travelers</label>
            <input
              type="number"
              name="travelers"
              min="1"
              value={form.travelers}
              onChange={handleChange}
            />
          </div>

          <div className="field-box">
            <label>Budget ($)</label>
            <input
              type="number"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              placeholder="0"
            />
          </div>
        </div>

        <div className="trip-form-row">
          <div className="field-box field-box-wide">
            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any special notes..."
              rows="2"
            />
          </div>

          <div className="field-box field-box-wide">
            <label>Activities</label>
            <textarea
              name="activities"
              value={form.activities}
              onChange={handleChange}
              placeholder="e.g. Hiking, Museum tour, Beach day"
              rows="2"
            />
          </div>
        </div>

        <div className="trip-form-footer">
          <button type="submit" className="search-btn">
            Add Trip
          </button>
        </div>
      </form>
    </div>
  );
}

export default TripPlanner;