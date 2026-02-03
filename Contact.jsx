import { Link } from "react-router-dom";
import "../components/contact.css";

const Contact = () => {
  return (
    
    <div className="contact-page">
      <h1 className="contact-title">Get in Touch</h1>
      <p className="contact-subtitle">
        We’d love to hear from you. Feel free to contact us anytime!
      </p>

      <div className="contact-container">
        {/* Profile Card */}
        <div className="contact-card profile-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="profile-img"
          />
          <h2>Dheeraj</h2>
          <p className="role">Computer Science Student</p>
        </div>

        {/* Contact Info */}
        <div className="contact-card info-card">
          <h2>Contact Information</h2>

          <div className="info-item">
            <span>📧</span>
            <p>kushal@example.com</p>
          </div>

          <div className="info-item">
            <span>📞</span>
            <p>+91 6305159392</p>
          </div>

          <div className="info-item">
            <span>🆔</span>
            <p>ID: CSE2025</p>
          </div>

          <div className="info-item">
            <span>📍</span>
            <p>Hyderabad, Telangana, India</p>
          </div>
        </div>

        {/* Message Box */}
        <div className="contact-card message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;