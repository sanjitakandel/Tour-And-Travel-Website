import React from "react";
import { useState } from "react";
import "./Booking.css";
function Booking() {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [From, setFrom] = useState("");
  const [To, setTo] = useState("");
  const [departuteTime, setdepartureTime] = useState("");
  const [returnDate, setReturndate] = useState("");
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Name || !Email || !From || !To || !departuteTime || !returnDate) {
      setError("⚠️ Please fill in all required fields.");
      return;
    }
    if (Name.length < 4) {
      setError("Name should contain 4 letter");
      setSubmit(false);
      return;
    }
    //        if (Email[0].toLowerCase() !== "a") {
    //     setError("Email must start with 'a'");
    //     setSubmit(false);
    //     return;
    //   }

    setError("");
    alert("✅ Flight and hotels booked successfully!");
    setSubmit(true);
  };
  return (
    
    <div className="body">
      <div className="container">
      <h2>Flights and Hotels booking</h2>
      {error && <div>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Passenger name"
          value={Name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="email"
          placeholder="passenger email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="From"
          value={From}
          onChange={(e) => setFrom(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="To"
          value={To}
          onChange={(e) => setTo(e.target.value)}
        />

        <br />

        <input
          type="date"
          placeholder="Enter Departure date"
          value={departuteTime}
          onChange={(e) => setdepartureTime(e.target.value)}
        />
        <br />
        <input
          type="date"
          placeholder="Returndate"
          value={returnDate}
          onChange={(e) => setReturndate(e.target.value)}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
      
 
    </div>
          {submit && (
        <div className="message">
          <h3>Booking Confirmed ✅</h3>
          <p>
            {Name} your flight from <b>{From}</b> 
            to {To} has been booked for{" "}
            <b>{departuteTime}</b>
            on the returning date of{returnDate}
          </p>
          <p>We have send confirmation to your email:{Email}</p>
        </div>
      )}
    </div>
  );
}

export default Booking;
