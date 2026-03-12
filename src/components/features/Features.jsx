import React from "react";
import "./Features.css"; // Importing the external CSS


const Features = () => {
  return (
    <div className="features-container">
      <h1 className="features-title">Our Key Features</h1>

      <div className="features-grid">
        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/fast-delivery.png"
            alt="Fast Delivery"
            className="feature-icon"
          />
          <h3>Fast Delivery</h3>
          <p>
            Get your groceries delivered within hours. We guarantee quick and reliable delivery to your doorstep.
          </p>
        </div>

        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/natural-food.png"
            alt="Fresh Products"
            className="feature-icon"
          />
          <h3>Fresh Products</h3>
          <p>
            We offer fresh, organic, and high-quality products directly from the farms to your home.
          </p>
        </div>

        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/payment-card.png"
            alt="Secure Payment"
            className="feature-icon"
          />
          <h3>Secure Payment</h3>
          <p>
            Enjoy a seamless and secure payment experience with various payment options including credit cards and mobile wallets.
          </p>
        </div>

        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/customer-support.png"
            alt="24/7 Customer Support"
            className="feature-icon"
          />
          <h3>24/7 Customer Support</h3>
          <p>
            Our support team is available 24/7 to help you with any inquiries or issues. Your satisfaction is our priority.
          </p>
        </div>

        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/return.png"
            alt="Easy Returns"
            className="feature-icon"
          />
          <h3>Easy Returns</h3>
          <p>
            If you're not satisfied with your purchase, we offer easy returns and refunds with no hassle.
          </p>
        </div>

        <div className="feature-box">
          <img
            src="https://img.icons8.com/ios-filled/100/truck.png"
            alt="Worldwide Delivery"
            className="feature-icon"
          />
          <h3>Worldwide Delivery</h3>
          <p>
            We provide delivery services not only locally but also to other regions and international locations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;

