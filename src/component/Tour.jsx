

import React, { useState } from "react";
import tours from "./TourDetails";
import "./Tour.css";
import { Link } from "react-router-dom";

function Tour() {
  const [filters,setFilters] = useState({
    destination: "",
    maxPrice: 1000000,
    duration: "",
  });

  const [searchText, setSearchText] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const filteredTours = tours.filter((tour) => {
    return (
      (filters.destination === "" || tour.destination === filters.destination) &&
      tour.price <= filters.maxPrice &&
      (filters.duration === "" || tour.duration <= parseInt(filters.duration)) &&
      (searchText === "" || tour.name.toLowerCase().includes(searchText.toLowerCase()))
    );
  });

  return (
    <div className="tour-container">
      <h1
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "#eae599cf",
          fontFamily: '"Outfit", sans-serif',
        }}
      >
        SEE OUR TOUR PACKAGES
      </h1>

  
      <div className="search-bar" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="Search tours by name..."
          value={searchText}
          onChange={handleSearchChange}
          style={{
            padding: "0.6rem 1rem",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "none",
            width: "250px",
            background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
          }}
        />
      </div>

      <ul className="tour-list">
        {filteredTours.length > 0 ? (
          filteredTours.map((tour, index) => (
            <li
              key={tour.id}
              className="tour-card"
              style={{ flexDirection: index % 2 === 0 ? "row" : "row-reverse" }}
            >
              <img src={tour.img} alt={tour.name} />
              <div className="tour-content">
                <h1>{tour.name}</h1>
                <p>Starting Price: Rs.{tour.price}</p>
                <h2>Duration: {tour.duration}</h2>
              </div>
            </li>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#ffcc00" }}>Empty</p>
        )}
      </ul>

      <div className="button-container" style={{ textAlign: "center", marginTop: "2rem" }}>
        <h2>see our services</h2>
        <Link to="/services">
          <button>Click here</button>
        </Link>
      </div>
    </div>
  );
}

export default Tour;
