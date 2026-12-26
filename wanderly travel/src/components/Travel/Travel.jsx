import React from "react";
import "../Travel/Travel.scss";

const openTravelInput = (inputId) => {
  const input = document.getElementById(inputId);

  if (!input) return;

  input.focus();

  if (typeof input.showPicker === "function") {
    input.showPicker();
  } else if (input.tagName === "SELECT") {
    input.click();
  }
};

const Travel = () => {
  return (
    <main>
      <div className="travel-main">
        <div className="upper-travel">
          <div className="flights">
            <i className="ri-flight-takeoff-line" aria-hidden="true"></i>
            <p>Flights</p>
          </div>
          <div className="hotels">
            <i className="ri-hotel-line" aria-hidden="true"></i>
            <p>Hotels</p>
          </div>
          <div className="tours">
            <i className="ri-binoculars-line" aria-hidden="true"></i>
            <p>Tours</p>
          </div>
          <div className="packages">
            <i className="ri-gift-line" aria-hidden="true"></i>
            <p>Packages</p>
          </div>
        </div>

        <form className="bottom-travel" action="#" method="get">
          <label className="travel-field" htmlFor="from-location">
            <span className="field-control">
              <span className="field-label">From</span>
              <span className="field-input">
                <input
                  id="from-location"
                  name="from"
                  type="text"
                  placeholder="Departure city"
                  autoComplete="address-level2"
                  required
                />
                <i
                  className="ri-map-pin-line"
                  aria-hidden="true"
                  onClick={() => openTravelInput("from-location")}
                ></i>
              </span>
            </span>
          </label>

          <label className="travel-field" htmlFor="to-location">
            <span className="field-control">
              <span className="field-label">To</span>
              <span className="field-input">
                <input
                  id="to-location"
                  name="to"
                  type="text"
                  placeholder="Destination city"
                  autoComplete="address-level2"
                  required
                />
                <i
                  className="ri-map-pin-2-line"
                  aria-hidden="true"
                  onClick={() => openTravelInput("to-location")}
                ></i>
              </span>
            </span>
          </label>

          <label className="travel-field" htmlFor="depart-date">
            <span className="field-control">
              <span className="field-label">Depart</span>
              <span className="field-input">
                <input
                  id="depart-date"
                  name="depart"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
                <i
                  className="ri-calendar-line"
                  aria-hidden="true"
                  onClick={() => openTravelInput("depart-date")}
                ></i>
              </span>
            </span>
          </label>

          <label className="travel-field" htmlFor="return-date">
            <span className="field-control">
              <span className="field-label">Return</span>
              <span className="field-input">
                <input
                  id="return-date"
                  name="return"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
                <i
                  className="ri-calendar-check-line"
                  aria-hidden="true"
                  onClick={() => openTravelInput("return-date")}
                ></i>
              </span>
            </span>
          </label>

          <label className="travel-field" htmlFor="travelers">
            <span className="field-control">
              <span className="field-label">Travelers</span>
              <span className="field-input">
                <select id="travelers" name="travelers" defaultValue="2-adults-1-child">
                  <option value="1-adult">1 Adult</option>
                  <option value="2-adults-1-child">2 Adults, 1 Child</option>
                  <option value="2-adults-2-children">2 Adults, 2 Children</option>
                  <option value="3-adults-1-child">3 Adults, 1 Child</option>
                </select>
                <i
                  className="ri-group-line"
                  aria-hidden="true"
                  onClick={() => openTravelInput("travelers")}
                ></i>
              </span>
            </span>
          </label>

          <div className="button-travel">
            <button type="submit">
              <i className="ri-search-line" aria-hidden="true"></i>
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Travel;
