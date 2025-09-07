import React, { useState } from "react";
import "../css files/HelpChat.css";

const HelpChat = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋, I’m TicketKaku Help Bot. Please choose a category:" }
  ]);
  const [showCategories, setShowCategories] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = {
  "Booking": [
    { "q": "How to book a ticket?", "a": "You can book by selecting the place, date, and number of persons, then completing payment." },
    { "q": "Can I cancel my booking?", "a": "Yes, cancellations are possible up to 24 hours before the visit." },
    { "q": "Can I reschedule my booking?", "a": "Yes, rescheduling is allowed once before the visit date." },
    { "q": "Do I need to print the ticket?", "a": "No, you can show the QR code on your mobile for entry." },
    { "q": "Can I book for multiple people?", "a": "Yes, you can select the number of persons while booking." },
    { "q": "How can I check my booking history?", "a": "You can view it in the 'My Bookings' section of your account." },
    { "q": "Can I book tickets for tomorrow?", "a": "Yes, you can book tickets in advance for the next day as well." }
  ],
  "Payment": [
    { "q": "Which payment methods are accepted?", "a": "We accept UPI, cards, and net banking." },
    { "q": "Is there a refund policy?", "a": "Refunds are processed within 5-7 working days." },
    { "q": "Can I pay at the venue?", "a": "Currently, payments are accepted online only." },
    { "q": "Is my payment secure?", "a": "Yes, we use encrypted and secure payment gateways." },
    { "q": "Do you offer discounts or coupons?", "a": "Yes, special offers and promo codes are available during festivals and events." }
  ],
  "Account": [
    { "q": "How do I create an account?", "a": "Click on Sign Up, fill in your details, and verify via email." },
    { "q": "How can I reset my password?", "a": "Click on 'Forgot Password' and follow the steps." },
    { "q": "Can I update my phone number or email?", "a": "Yes, you can update your details from your profile settings." },
    { "q": "Do I need an account to book tickets?", "a": "Yes, an account is required to manage your bookings." },
    { "q": "Can I delete my account?", "a": "Yes, you can request account deletion via customer support." }
  ],
  "Support": [
    { "q": "How to contact support?", "a": "You can reach us through the Contact Us form or via email." },
    { "q": "Do you offer live chat?", "a": "Currently, we offer email and chatbot support only." },
    { "q": "What if I don’t receive my ticket email?", "a": "Please check your spam folder or contact support." },
    { "q": "Do you provide phone support?", "a": "At present, we provide support through email and chat only." },
    { "q": "How can I share feedback?", "a": "You can share feedback via the Feedback section on our website." }
  ],
  "General": [
    { "q": "What is TicketKaku?", "a": "TicketKaku is an AI-powered ticket booking platform for Kolkata attractions." },
    { "q": "Which places are covered?", "a": "Museums, parks, and popular tourist spots across Kolkata." },
    { "q": "Do you provide group booking options?", "a": "Yes, group bookings are available for schools, offices, and large groups." },
    { "q": "Are there free entry places?", "a": "Yes, some attractions have free entry. For those, no ticket booking is required." },
    { "q": "Are guided tours available?", "a": "Yes, guided tour packages are available for selected places." },
    { "q": "Is TicketKaku available outside Kolkata?", "a": "Currently, our services are limited to Kolkata attractions only." }
  ]
};

  const handleCategoryClick = (category) => {
    setMessages((prev) => [...prev, { sender: "user", text: category }]);
    setMessages((prev) => [...prev, { sender: "bot", text: `You chose ${category}. Here are some questions:` }]);
    setSelectedCategory(category);
    setShowCategories(false);
  };

  const handleQuestionClick = (q, a) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: q },
      { sender: "bot", text: a },
      { sender: "bot", text: "Was this helpful? (Yes/No)" }
    ]);
  };

  const handleHelpful = (response) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: response },
      { sender: "bot", text: "Thanks for your feedback 🙏" }
    ]);
  };

  return (
    <div className="helpchat-container">
      <div className="helpchat-header">TicketKaku Help Bot</div>
      <div className="helpchat-body">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text === "Was this helpful? (Yes/No)" ? (
              <div>
                {msg.text}
                <div className="option-btns">
                  <span className="option-btn" onClick={() => handleHelpful("Yes")}>Yes</span>
                  <span className="option-btn" onClick={() => handleHelpful("No")}>No</span>
                </div>
              </div>
            ) : (
              msg.text
            )}
          </div>
        ))}

        {showCategories && (
          <div className="options">
            {Object.keys(categories).map((cat, i) => (
              <span key={i} className="option-btn" onClick={() => handleCategoryClick(cat)}>{cat}</span>
            ))}
          </div>
        )}

        {selectedCategory && (
          <div className="options">
            {categories[selectedCategory].map((qa, i) => (
              <span key={i} className="option-btn" onClick={() => handleQuestionClick(qa.q, qa.a)}>
                {qa.q}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HelpChat;