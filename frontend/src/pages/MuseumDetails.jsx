import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {museumsData} from "../assets/assets.js";
import "../css files/MuseumDetails.css";

const MuseumDetails = () => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const item = museumsData.find((m) => m._id === _id);

  if (!item) return <p>Item not found</p>;

  // Google Maps link using the name of the place
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}`;

  return (
    <div className="details-container">
      <button onClick={() => navigate(-1)}>← Back</button>
      <img src={item.images} alt={item.name} />
      <h1>{item.name}</h1>
      <p>{item.longDescription}</p>

      
      {/* <p><strong>Opening Time:</strong> {item.openingHours.wednesday.open}</p>
      <p><strong>Closing Time:</strong> {item.closingHours.wednesday.open}</p> */}
      <p><strong>Location:</strong> {item.location.address} &nbsp;|&nbsp; 
        <a href={mapsLink} target="_blank" rel="noopener noreferrer">View on Google Maps</a>
      </p>
    </div>
  );
};

export default MuseumDetails;