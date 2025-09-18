import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <h2>Get In Touch With Us</h2>
      <p>
        Have a question, suggestion, or want to collaborate? We’d love to hear from you! Follow us on social media or drop a message anytime.
      </p>

      <div className="contact-icons">
        <div className="icon-box">
          <a >
            <i className="fab fa-instagram"></i>
          </a>
          <p>Follow us on Instagram for travel updates & stories.</p>
        </div>

        <div className="icon-box">
          <a>
            <i className="fab fa-whatsapp"></i>
          </a>
          <p>Chat with us on WhatsApp for instant support.</p>
        </div>

        <div className="icon-box">
          <a>
            <i className="fab fa-facebook-f"></i>
          </a>
          <p>Like our Facebook page to stay updated on tours.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
