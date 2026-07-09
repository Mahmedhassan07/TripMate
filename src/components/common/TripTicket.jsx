import "./TripTicket.css";

function TripTicket({ trip }) {
  const acronym = trip.destination?.slice(0, 3).toUpperCase();

  return (
    <div className="container-cards-ticket">
      <div className="card-ticket">
        <div className="content-ticket">
          <div className="content-data">
            <div className="data-flex">
              <div className="data">
                <p className="title">Traveler</p>
                <p className="subtitle">{trip.travelers} {trip.travelers == 1 ? "person" : "people"}</p>
              </div>
              <div className="data">
                <p className="title">Budget</p>
                <p className="subtitle">${trip.budget}</p>
              </div>
            </div>

            <div className="destination">
              <div className="dest">
                <span className="country">Departure</span>
                <span className="acronym">{acronym}</span>
                <span className="hour">{trip.departureDate}</span>
              </div>

              <div className="separator">
                <div className="span-lines"></div>
              </div>

              <div className="dest">
                <span className="country">Return</span>
                <span className="acronym">{acronym}</span>
                <span className="hour">{trip.returnDate}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container-icons">
          <svg
            className="icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
          >
            <path d="M22 16v-2l-8.5-5V3.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5V9L2 14v2l8.5-2.5V19L8 20.5V22l4-1 4 1v-1.5L13.5 19v-5.5L22 16z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default TripTicket;