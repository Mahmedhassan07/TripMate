import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import "./TripPlanner.css";

function TripPlanner() {
  const [trips, setTrips] = useLocalStorage("trips", []);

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
      alert("Please fill destination, departure and return date.");
      return;
    }

    const newTrip = {
      id: Date.now(),
      ...form,
    };

    setTrips([...trips, newTrip]);

    setForm({
      destination: "",
      departureDate: "",
      returnDate: "",
      travelers: 1,
      budget: "",
      notes: "",
      activities: "",
    });

    alert("Trip added! Check My Trips page.");
  };

  return (
    <div className="trip-planner-container">
      <h1>Plan a New Trip</h1>

      <form onSubmit={handleSubmit} className="trip-form">
        <label>Destination</label>
        <input
          type="text"
          name="destination"
          value={form.destination}
          onChange={handleChange}
          placeholder="e.g. Paris"
        />

        <label>Departure Date</label>
        <input
          type="date"
          name="departureDate"
          value={form.departureDate}
          onChange={handleChange}
        />

        <label>Return Date</label>
        <input
          type="date"
          name="returnDate"
          value={form.returnDate}
          onChange={handleChange}
        />

        <label>Number of Travelers</label>
        <input
          type="number"
          name="travelers"
          min="1"
          value={form.travelers}
          onChange={handleChange}
        />

        <label>Budget ($)</label>
        <input
          type="number"
          name="budget"
          value={form.budget}
          onChange={handleChange}
        />

        <label>Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Any special notes..."
        />

        <label>Activities</label>
        <textarea
          name="activities"
          value={form.activities}
          onChange={handleChange}
          placeholder="e.g. Hiking, Museum tour, Beach day"
        />

        <button type="submit">Add Trip</button>
      </form>
    </div>
  );
}

export default TripPlanner;