import React, { useState } from "react";
import "./Contact.css"; // Importing the external CSS

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" }); // Clear form after submission
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <div className="contact-content">
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>We’d love to hear from you. Reach out to us and we’ll get back to you as soon as possible.</p>
          <div className="contact-details">
            <div className="contact-item">
              <h4>Email</h4>
              <p>support@myapp.com</p>
            </div>
            <div className="contact-item">
              <h4>Phone</h4>
              <p>(123) 456-7890</p>
            </div>
            <div className="contact-item">
              <h4>Address</h4>
              <p>123, MyApp Street, City, Country</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your Message"
              />
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact; // Exporting the Contact component for use in other files. This component uses CSS styles from the Contact.css file. The CSS styles are defined in the same file to avoid any potential conflicts or duplication. This approach is recommended for larger projects.
