import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const TripsContext = createContext();

export function TripsProvider({ children }) {
  const { currentUser } = useAuth();
  const storageKey = currentUser ? `trips_${currentUser.id}` : null;

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    if (!storageKey) {
      setTrips([]);
      return;
    }
    const stored = localStorage.getItem(storageKey);
    setTrips(stored ? JSON.parse(stored) : []);
  }, [storageKey]);

  useEffect(() => {
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(trips));
    }
  }, [trips, storageKey]);

  const addTrip = (trip) => setTrips((prev) => [...prev, trip]);

  const updateTrip = (updatedTrip) =>
    setTrips((prev) =>
      prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t))
    );

  const deleteTrip = (id) =>
    setTrips((prev) => prev.filter((t) => t.id !== id));

  return (
    <TripsContext.Provider value={{ trips, addTrip, updateTrip, deleteTrip }}>
      {children}
    </TripsContext.Provider>
  );
}

export function useTrips() {
  return useContext(TripsContext);
}