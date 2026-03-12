import React from "react";
import "./About.css"; // External CSS for styling

const About = () => {
  return (
    <div className="about-container">
      <div className="about-banner">
        <h1>About Us</h1>
        <p>We are dedicated to providing the best shopping experience.</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to deliver high-quality grocery products at affordable prices, ensuring convenience and satisfaction for our customers.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Vision</h2>
          <p>
            We aim to be the leading online grocery store, bringing fresh and healthy products right to your doorstep.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>✔ Fresh & Organic Products</li>
            <li>✔ Fast & Reliable Delivery</li>
            <li>✔ 24/7 Customer Support</li>
            <li>✔ Secure Online Payment</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
