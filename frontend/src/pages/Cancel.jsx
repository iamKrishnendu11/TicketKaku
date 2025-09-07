// src/components/Cancel.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css files/Cancel.css'; // Optional: Create if you want custom styling

export default function Cancel() {
  const navigate = useNavigate();

  const handleTryAgain = () => {
    navigate('/'); // Redirect to BookingChatbot or home
  };

  return (
    <div className="cancel-page">
      <div className="cancel-box">
        <h1>❌ Payment Cancelled</h1>
        <p>Your payment was not completed.</p>
        <p>You can return to the chatbot and try again whenever you're ready.</p>
        <button onClick={handleTryAgain} className="try-again-button">
          Go Back to Chatbot
        </button>
      </div>
    </div>
  );
}
