import React from "react";
import { useNavigate } from "react-router-dom";
// Correctly import the named exports from your assets file
import { museumsData, packagesData } from "../assets/assets.js";
import "../css files/Museum.css";

const Museum = () => {
  const navigate = useNavigate();

  // Create a quick lookup map for packages to improve performance
  // This converts the array into an object like: { "pkg_vic_1": { ...details }, ... }
  const packagesMap = packagesData.reduce((acc, pkg) => {
    acc[pkg._id] = pkg;
    return acc;
  }, {});

  return (
    <div className="flashcards-container">
      {museumsData.map((museum) => (
        <div
          className="flashcard"
          key={museum._id}
          onClick={() => navigate(`/museum/${museum._id}`)} // navigate to details page
        >
          {/* Corrected the image property from `img` to `images` */}
          <img src={museum.images} alt={museum.name} className="flashcard-img" />
          <div className="flashcard-content">
            <h3>{museum.name}</h3>
            <p>{museum.description}</p>
            
            {/* Section to display the packages */}
            <div className="packages-section">
              <h4>Available Packages:</h4>
              {museum.packages.map((packageId) => {
                // Find the full package details using the ID from the packagesMap
                const packageDetails = packagesMap[packageId];
                
                // If package details are found, display them
                if (packageDetails) {
                  return (
                    <div className="package-item" key={packageId}>
                      <span>{packageDetails.name}</span>
                      {/* Display the price. Handle free entry gracefully. */}
                      <span className="price">
                        {packageDetails.price > 0 ? `₹  ${packageDetails.price}` : 'Free'}
                      </span>
                    </div>
                  );
                }
                return null; // Return null if a package ID is invalid
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Museum;