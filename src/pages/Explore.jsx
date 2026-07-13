import { useState, useMemo } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import DestinationCard from "../components/destination/DestinationCard";
import Loader from "../components/common/Loader";
import "./Explore.css";

function Explore() {
const { data: destinations, loading, error, refetch } = useFetch(
  "https://6a4f9525f45d5352b6119f2d.mockapi.io/destinations"
);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [countryFilter, setCountryFilter] = useState("All");
  const [budgetFilter, setBudgetFilter] = useState("");
  const [seasonFilter, setSeasonFilter] = useState("ALL");
  const [tripTypeFilter, setTripTypeFilter] = useState("ALL");
  const [showFilters, setShowFilters] = useState(false);

  const filteredDestinations = useMemo(() => {
    return destinations.filter((place) => {
      const matchesSearch = place.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const matchesCountry =
        countryFilter === "All" || place.country === countryFilter;

      const matchesBudget =
        budgetFilter === "" || place.budget === Number(budgetFilter);

      const matchesSeason =
        seasonFilter === "ALL" || place.season === seasonFilter;

      const matchesTrip =
        tripTypeFilter === "ALL" || place.tripType === tripTypeFilter;

      return (
        matchesSearch &&
        matchesCountry &&
        matchesBudget &&
        matchesSeason &&
        matchesTrip
      );
    });
  }, [destinations, debouncedSearch, countryFilter, budgetFilter, seasonFilter, tripTypeFilter]);

  const clearFilters = () => {
    setCountryFilter("All");
    setBudgetFilter("");
    setSeasonFilter("ALL");
    setTripTypeFilter("ALL");
  };

  if (loading) {
    return <Loader text="Loading destinations..." />;
  }

  if (error) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Something went wrong while loading destinations.</h2>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  return (
    <div className="explore-container">
      
<div className="search-row">
  <div className="search-input-wrapper">
    <input
      type="text"
      placeholder="Explore by destination"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <img
      src="https://cdn-icons-png.flaticon.com/512/54/54481.png"
      alt="search"
      className="search-icon"
    />
  </div>

  <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
    Filters {showFilters}
  </button>
</div>

      {showFilters && (
        <div className="filters-panel">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
          >
            <option value="All">All Countries</option>
            <option value="France">France</option>
            <option value="Indonesia">Indonesia</option>
            <option value="Pakistan">Pakistan</option>
            <option value="Japan">Japan</option>
            <option value="UAE">UAE</option>
          </select>

          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
          >
            <option value="">All Budgets</option>
            <option value="1800">1800</option>
            <option value="1200">1200</option>
            <option value="600">600</option>
            <option value="2200">2200</option>
            <option value="2500">2500</option>
          </select>

          <select
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
          >
            <option value="ALL">All Seasons</option>
            <option value="Spring">Spring</option>
            <option value="Summer">Summer</option>
            <option value="Autumn">Autumn</option>
            <option value="Winter">Winter</option>
          </select>

          <select
            value={tripTypeFilter}
            onChange={(e) => setTripTypeFilter(e.target.value)}
          >
            <option value="ALL">All Trip Types</option>
            <option value="Historical">Historical</option>
            <option value="Beach">Beach</option>
            <option value="Nature">Nature</option>
            <option value="Adventure">Adventure</option>
            <option value="Family">Family</option>
          </select>

          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}

      <div className="cards-grid">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((place) => (
            <DestinationCard key={place.id} place={place} />
          ))
        ) : (
          <div>No destinations found 😢</div>
        )}
      </div>
    </div>
  );
}

export default Explore;