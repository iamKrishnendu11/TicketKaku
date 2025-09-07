import React, { useEffect, useState } from 'react';
import '../css files/Success.css';

export default function Success() {
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('bookingDetails'));
    if (data) setTicket(data);
  }, []);

  if (!ticket) return <p>Loading your ticket...</p>;

  return (
    <div className="ticket-container">
      <h2>🎟 Booking Confirmed!</h2>
      <div className="ticket">
        <p><strong>Name:</strong> {ticket.name}</p>
        <p><strong>Museum:</strong> {ticket.museum}</p>
        <p><strong>Package:</strong> {ticket.pkg}</p>
        <p><strong>Date:</strong> {new Date(ticket.date).toDateString()}</p>
        <p><strong>Tickets:</strong> {ticket.tickets}</p>
        <p><strong>Total Paid:</strong> ₹{ticket.total}</p>
      </div>
      <button onClick={() => window.print()}>🖨️ Print Ticket</button>
    </div>
  );
}
