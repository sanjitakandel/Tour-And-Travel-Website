import React from "react";
import "./Service.css";
import { useNavigate } from "react-router-dom";
import ServiceDetails from "./serviceDetails";

function Service() {
   const navigate=useNavigate()
    const handleOnclick=()=>{
      navigate('/booking')
    }
  return (
    <div className="service-container">
  <ul>
    {ServiceDetails.map(list => (
      <li key={list.id} className="service-item">
        <div className="service-hero">
          <div className="service-main">
            <img src={list.Image} alt={list.name} />
            <h1>{list.name}</h1>
          </div>
          <div className="service-info">
            <p>{list.description}</p>
            <button onClick={handleOnclick}>{list.button}</button>
          </div>
        </div>
      </li>
    ))}
  </ul>
</div>

  )
}

export default Service;
