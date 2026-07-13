import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuth } from "../context/AuthContext";
import { useTrips } from "../context/TripsContext";
import "./Profile.css";
import { useFavorites } from "../context/FavoritesContext";
import TripTicket from "../components/common/TripTicket";

function Profile() {
  const { currentUser, updateUser } = useAuth();
  const { trips } = useTrips();
  const { favorites } = useFavorites();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name  :  currentUser?. name   || "" ,
    email :  currentUser?. email  || "" ,
    profilePicture: currentUser?.profilePicture || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedUser = { ...currentUser, ...form };
    updateUser(updatedUser);
    setEditing(false);
  };

  const startEdit = () => {
    setForm({
      name: currentUser.name,
      email: currentUser.email,
      profilePicture: currentUser.profilePicture || "",
    });
    setEditing(true);
  };

  if (!currentUser) {
    return <h2 style={{ padding: "20px" }}>Loading profile...</h2>;
  }

  return (
    <div className="profile-container">

      {editing ? (
        <form onSubmit={handleSave} className="profile-form">
          <label>Profile Picture URL</label>
          <input
            type="text"
            name="profilePicture"
            value={form.profilePicture}
            onChange={handleChange}
            placeholder="Paste an image URL"
          />

          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} />

          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />

          <div className="profile-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="profile-card">
          <img
            src={currentUser.profilePicture || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
            alt="profile"
            className="profile-picture"
          />
          <h2>{currentUser.name}</h2>
          <p>{currentUser.email}</p>

          <button onClick={startEdit}>Edit Profile</button>
        </div>
      )}

      <div className="profile-stats">
        <div className="stat-card">
          <h3>{favorites.length}</h3>
          <p>Favorite Destinations</p>
        </div>
        <div className="stat-card">
          <h3>{trips.length}</h3>
          <p>Planned Trips</p>
        </div>
      </div>

{favorites.length > 0 && (
  <div className="profile-section">
    <h3>Favorite Destinations</h3>
    <div className="profile-mini-grid">
      {favorites.map((fav) => (
        <div key={fav.id} className="mini-destination-card">
          <img src={fav.image} alt={fav.name} className="mini-destination-image" />
          <div className="mini-destination-overlay">
            <span className="mini-destination-name">{fav.name}</span>
            <span className="mini-destination-country">{fav.country}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
{trips.length > 0 && (
  <div className="profile-section">
    <h3>Planned Trips</h3>
    <div className="tickets-row">
      {trips.map((trip) => (
        <TripTicket key={trip.id} trip={trip} />
      ))}
    </div>
  </div>
)}
    </div>
  );
}
export default Profile;
